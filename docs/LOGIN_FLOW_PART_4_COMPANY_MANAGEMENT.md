# Phần 4: Company Management & Switching

[← Phần 3: Login Methods](./LOGIN_FLOW_PART_3_LOGIN_METHODS.md) | [Mục lục](./LOGIN_FLOW_DOCUMENTATION.md) | [Phần 5: API Reference →](./LOGIN_FLOW_PART_5_API_REFERENCE.md)

---

## 📋 Mục lục Phần 4

- [Company Orchestration Flow](#company-orchestration-flow)
- [Company Selection](#company-selection)
- [Company Switching](#company-switching)
- [IM Connection Setup](#im-connection-setup)

---

## Company Orchestration Flow

### 🎯 Mục đích

Sau khi đăng nhập thành công với **Gateway Token**, hệ thống cần:
1. Load danh sách companies user đã tham gia
2. Tự động chọn company (nếu có 1) hoặc hiển thị selector
3. Switch sang company đã chọn để lấy **Enterprise Token**
4. Setup IM connection với enterprise credentials

### 📊 Orchestration Sequence

```mermaid
sequenceDiagram
    participant Login as LoginVM
    participant Gateway as Gateway API
    participant Select as SelectEnterprise
    participant Enterprise as Enterprise API
    participant IM as IM Server
    
    Note over Login: After loginSuccess()
    
    Login->>Gateway: GET /member/companies
    Note over Gateway: Uses Gateway Token
    Gateway-->>Login: Company list
    
    alt 0 Companies
        Login->>Select: Navigate to select-enterprise
        Note over Select: Show "Join Company" UI
    else 1 Company
        Login->>Gateway: POST /member/company/switch
        Gateway-->>Login: Enterprise token + config
        Login->>Enterprise: GET /users/{uid}/im
        Enterprise-->>Login: WebSocket addresses
        Login->>IM: Connect WebSocket
        Login-->>Login: Navigate to chat
    else Multiple Companies
        alt Has last company
            Login->>Gateway: POST /member/company/switch (last)
            Gateway-->>Login: Enterprise token
            Login-->>Login: Navigate to chat
        else No last company
            Login->>Select: Navigate to select-enterprise
            Note over Select: Show company selector
        end
    end
```

### 🔄 Orchestration Logic

```typescript
// Được gọi sau khi loginSuccess()
async orchestrateCompanyFlow() {
  try {
    // 1. Get invite code from URL (optional)
    const inviteCode = this._getInviteCodeFromURL();

    // 2. Load companies list
    const companies = await WKApp.dataSource.commonDataSource.imConnectAddrs();

    // CASE 1: Exactly 1 company - auto switch
    if (companies && companies.length === 1) {
      const company = companies[0];
      const switchCode = inviteCode || company.code;
      const switchResult = await this._switchToCompanyCore(company, switchCode);

      if (switchResult.success) {
        this.gotoChat();
        return;
      }
    }

    // CASE 2: Multiple companies - check last company
    if (companies && companies.length > 1) {
      const lastCompanyId = WKApp.loginInfo.getLastCompanyId();
      
      if (lastCompanyId) {
        const lastCompany = companies.find(
          (c) => String(c.company_id) === lastCompanyId || c.code === lastCompanyId
        );
        
        if (lastCompany) {
          const switchCode = inviteCode || lastCompany.code;
          const switchResult = await this._switchToCompanyCore(lastCompany, switchCode);

          if (switchResult.success) {
            this.gotoChat();
            return;
          }
        }
      }
      
      // Show company selector
      WKApp.route.push('/select-enterprise');
      return;
    }

    // CASE 3: 0 companies - try join with invite code or show selector
    if (inviteCode) {
      const searchResults = await WKApp.dataSource.commonDataSource
        .searchCompanyByCode(inviteCode);
      
      if (searchResults?.code === 200 && searchResults.data?.length > 0) {
        const company = searchResults.data[0];
        const joinResult = await this._joinCompanyCore(company.code);

        if (joinResult.success && joinResult.updatedCompanies?.length > 0) {
          const switchResult = await this._switchToCompanyCore(
            joinResult.updatedCompanies[0],
            inviteCode
          );

          if (switchResult.success) {
            this.gotoChat();
            return;
          }
        }
      }
    }

    // Fallback: show selector
    WKApp.route.push('/select-enterprise');
  } catch (error) {
    console.error('Orchestrator flow error:', error);
    WKApp.route.push('/select-enterprise');
  }
}
```

---

## Company Selection

### 📊 Select Enterprise UI Flow

```mermaid
sequenceDiagram
    actor User
    participant UI as SelectEnterprise
    participant Gateway as Gateway API
    
    UI->>Gateway: GET /member/companies
    Gateway-->>UI: Company list with join_status
    
    Note over UI: Display companies:<br/>- join_status=1: Joined (show "连接")<br/>- join_status=0: Not joined (show "加入")
    
    alt User clicks "加入" (not joined)
        User->>UI: Click "加入"
        UI->>Gateway: POST /member/company/join
        Gateway-->>UI: Success
        UI->>Gateway: GET /member/companies (refresh)
        Gateway-->>UI: Updated list
    end
    
    User->>UI: Click "连接" or joined company
    UI->>Gateway: POST /member/company/switch
    Gateway-->>UI: Enterprise token + config
    
    UI->>UI: Store enterprise credentials
    UI-->>User: Navigate to chat
```

### 🔧 Company Selection Logic

```typescript
// Handle company action (join or connect)
async handleCompanyAction(company: Company) {
  try {
    const isAlreadyJoined = company.join_status === 1;

    if (isAlreadyJoined) {
      // Company already joined - switch to it
      const inviteCode = this._getInviteCodeFromURL() || company.code;
      const switchResult = await this._switchToCompanyCore(company, inviteCode);

      if (switchResult.success) {
        // Verify enterprise credentials
        if (!WKApp.loginInfo.isEnterpriseScope()) {
          throw new Error('企业凭证设置失败，请重试');
        }

        // Connect IM with enterprise credentials
        await this.connectIMWithEnterpriseCredentials();
        
        // Navigate to chat
        this._navigateToChat();
        return { success: true };
      }
    } else {
      // Company not joined yet - join first
      const joinResult = await this._joinCompanyCore(company.code);

      if (joinResult.success) {
        // After joining, orchestrate company flow
        await this.orchestrateCompanyFlow();
        return { success: true };
      }
    }
  } catch (error: any) {
    throw new Error(`连接失败: ${error.message}`);
  }
}
```

---

## Company Switching

### 🔑 Switch Company API

**Endpoint:** `POST /member/company/switch`  
**Auth:** Gateway Token  
**Purpose:** Switch to a company and get enterprise credentials

#### Request Interface

```typescript
interface SwitchCompanyRequest {
  invite_code: string;    // Company code or invite code
}
```

#### Response Interface

```typescript
interface SwitchCompanyRoot {
  // Enterprise IM credentials (REQUIRED)
  im_uid: string;              // Enterprise user ID for IM
  im_token: string;            // Enterprise token for IM
  im_api_host: string;         // Enterprise API host
  im_company_name: string;     // Company name for display
  
  // User info in enterprise context
  uid: string;                 // User ID in enterprise
  username: string;            // Username
  name: string;                // Display name
  phone: string;               // Phone number
  short_no: string;            // Short number
  avatar: string;              // Avatar URL
  sex: number;                 // Gender: 0=female, 1=male
  
  // Enterprise configuration
  token: string;               // Enterprise token (same as im_token)
  app_id: string;              // App ID
  category: string;            // User category
  invite_code: string;         // Invite code used
  
  // Security settings
  chat_pwd: string;            // Chat password
  lock_screen_pwd: string;     // Lock screen password
  lock_after_minute: number;   // Auto-lock time (minutes)
  rsa_public_key: string;      // RSA public key for encryption
  
  // Permissions
  internal_user: number;       // 0=external, 1=internal
  is_create_group: number;     // 0=cannot create, 1=can create groups
  
  // Message settings
  msg_expire_second: number;   // Message expiration time (seconds)
  
  // TURN server (for WebRTC)
  turn_url_address: string;    // TURN server URL
  turn_user_name: string;      // TURN username
  turn_password: string;       // TURN password
  
  // User settings
  setting: SwitchCompanySetting;
  
  // Status
  short_status: number;        // Short number status
  zone: string;                // Phone zone code
}

interface SwitchCompanySetting {
  device_lock: number;         // 0=off, 1=on - Device lock
  msg_show_detail: number;     // 0=off, 1=on - Show message detail in notification
  mute_of_app: number;         // 0=off, 1=on - Mute app
  new_msg_notice: number;      // 0=off, 1=on - New message notification
  offline_protection: number;  // 0=off, 1=on - Offline protection
  search_by_phone: number;     // 0=off, 1=on - Allow search by phone
  search_by_short: number;     // 0=off, 1=on - Allow search by short number
  shock_on: number;            // 0=off, 1=on - Vibration
  voice_on: number;            // 0=off, 1=on - Sound notification
}
```

#### Field Explanations

**Critical Fields (MUST SAVE):**
- `im_uid` - Enterprise user ID, dùng để kết nối IM WebSocket
- `im_token` - Enterprise token, dùng cho tất cả business APIs và IM connection
- `im_api_host` - Enterprise API base URL, thay thế gateway URL cho business requests
- `im_company_name` - Tên công ty hiển thị

**User Context Fields:**
- `uid` - User ID trong context của enterprise này
- `name` - Tên hiển thị user
- `avatar` - URL avatar (cần concat với api_host nếu là relative path)
- `phone` / `zone` - Số điện thoại với mã vùng

**Security Fields:**
- `rsa_public_key` - Public key để encrypt sensitive data trước khi gửi
- `chat_pwd` - Password để mở khóa chat nếu được bật
- `lock_screen_pwd` - Password để unlock screen
- `lock_after_minute` - Số phút không hoạt động trước khi auto-lock

**Permission Fields:**
- `internal_user`: 1 = nhân viên nội bộ, 0 = external user
- `is_create_group`: 1 = được phép tạo group, 0 = không được phép

**Message Settings:**
- `msg_expire_second` - Thời gian tự hủy message (0 = không tự hủy)

**TURN Server (WebRTC):**
- `turn_url_address` - TURN server cho voice/video call
- `turn_user_name` / `turn_password` - Credentials cho TURN

**User Settings Object:**
- Các setting này control notification, privacy, và UX preferences
- Tất cả đều là binary flags (0/1)

### 💾 Storage After Switch

```typescript
async _switchToCompanyCore(company: Company, inviteCode: string) {
  const switchResult = await WKApp.dataSource.commonDataSource.switchCompany(
    company.code || inviteCode
  );

  if (switchResult && switchResult.im_uid && switchResult.im_token && company.api_host) {
    // Create comprehensive enterprise info
    const enterpriseInfo = {
      // Company basic info (from company list)
      company_code: company.code,
      company_id: company.company_id,
      company_name: company.company_name,
      api_host: company.api_host,
      logo: company.logo,
      
      // Enterprise credentials (from switch API)
      im_uid: switchResult.im_uid,
      im_token: switchResult.im_token,
      im_api_host: switchResult.im_api_host,
      
      // User info (from switch API)
      name: switchResult.name,
      avatar: switchResult.avatar,
      phone: switchResult.phone,
      
      // Settings
      setting: switchResult.setting,
      
      // Metadata
      switch_timestamp: new Date().toISOString(),
      invite_code_used: inviteCode,
    };

    // Save to sessionStorage
    StorageService.shared.setItem(
      'selected-enterprise-info',
      JSON.stringify(enterpriseInfo)
    );

    // Set enterprise credentials for API routing
    StorageService.shared.setEnterpriseToken(switchResult.im_token);
    StorageService.shared.setEnterpriseUid(switchResult.im_uid);
    StorageService.shared.setEnterpriseApiHost(company.api_host);

    // Set last company ID
    WKApp.loginInfo.setLastCompanyId(switchResult.im_uid);

    // Update API client base URL
    WKApp.apiClient.config.apiURL = company.api_host;

    return { success: true, switchResult };
  }

  return { success: false, error: 'Missing required enterprise credentials' };
}
```

---

## IM Connection Setup

### 📊 IM Setup Flow

```mermaid
sequenceDiagram
    participant App
    participant Enterprise as Enterprise API
    participant IM as IM Server
    participant WKSDK
    
    Note over App: After company switch
    
    App->>Enterprise: GET /users/{im_uid}/im
    Note over Enterprise: Uses Enterprise Token<br/>on Enterprise API Host
    
    Enterprise-->>App: {tcp_addr, ws_addr, wss_addr}
    
    Note over App: Store WebSocket addresses
    
    App->>WKSDK: Set config
    Note over WKSDK: config.uid = im_uid<br/>config.token = im_token<br/>config.addr = wss_addr
    
    App->>WKSDK: connect()
    WKSDK->>IM: WebSocket connection
    IM-->>WKSDK: Connected
    
    WKSDK-->>App: ConnectStatus.Connected
    Note over App: Ready for chat
```

### 🔧 Get IM Addresses API

**Endpoint:** `GET /users/{uid}/im`  
**Auth:** Enterprise Token  
**Purpose:** Get WebSocket addresses for IM connection

#### Request

```typescript
// URL parameter
GET /users/{im_uid}/im

// No request body
// Must use enterprise token in header
// Must call on enterprise API host
```

#### Response Interface

```typescript
interface IMAddressResponse {
  tcp_addr: string;      // TCP address (legacy, rarely used)
  ws_addr: string;       // WebSocket address (ws://)
  wss_addr: string;      // Secure WebSocket address (wss://) - RECOMMENDED
}
```

#### Field Explanations

- `tcp_addr` - TCP connection address (format: `host:port`). Legacy protocol, hiếm khi dùng.
- `ws_addr` - WebSocket connection URL (format: `ws://host:port/path`). Dùng cho local dev.
- `wss_addr` - Secure WebSocket URL (format: `wss://host:port/path`). **RECOMMENDED** cho production, có SSL/TLS encryption.

**Best Practice:** Ưu tiên `wss_addr` > `ws_addr` > `tcp_addr`

### 🔌 WKSDK Connection

```typescript
async connectIMWithEnterpriseCredentials() {
  try {
    // Get enterprise credentials
    const enterpriseUid = WKApp.loginInfo.getEnterpriseUid();
    const enterpriseToken = WKApp.loginInfo.getEnterpriseToken();

    if (!enterpriseUid || !enterpriseToken) {
      return false;
    }

    // Disconnect old session if exists
    if (WKSDK.shared().connectManager.status === ConnectStatus.Connected) {
      WKSDK.shared().disconnect();
    }

    // Get WebSocket addresses
    const addresses = await WKApp.dataSource.commonDataSource.getImAddresses(enterpriseUid);
    
    // Configure WKSDK
    WKSDK.shared().config.uid = enterpriseUid;
    WKSDK.shared().config.token = enterpriseToken;
    WKSDK.shared().config.addr = addresses.wss_addr || addresses.ws_addr;

    // Connect
    WKSDK.shared().connect();

    return true;
  } catch (error) {
    console.error('Failed to connect IM:', error);
    return false;
  }
}
```

---

## Additional APIs

### 1. Get Companies List

**Endpoint:** `GET /member/companies`  
**Auth:** Gateway Token  
**Purpose:** Get list of companies user has joined or can join

#### Response Interface

```typescript
interface CompaniesResponse {
  data: CompanySubscribe[];
}

interface CompanySubscribe {
  // Company identification
  company_id: number;          // Unique company ID
  code: string;                // Company code (invite code)
  company_name: string;        // Company display name
  
  // Company info
  logo: string;                // Logo URL (relative or absolute)
  industry_type: string;       // Industry category
  scale: string;               // Company scale (员工规模)
  registration_time: string;   // Registration date (ISO format)
  
  // Network endpoints
  api_host: string;            // Enterprise API base URL
  websocket_host: string;      // WebSocket host (deprecated, use /im API instead)
  
  // Join status
  join_status: number;         // 0=not joined, 1=joined
  
  // Authentication
  auth_level: string;          // Authentication level
  auth_name: string;           // Authentication name
  
  // Features
  media_switch: number;        // 0=off, 1=on - Media features enabled
}
```

#### Field Explanations

**Identification Fields:**
- `company_id` - Unique ID của company trong database
- `code` - Company code, dùng để join hoặc switch (cũng là invite code)
- `company_name` - Tên company hiển thị cho user

**Company Profile:**
- `logo` - URL logo. Nếu là relative path, cần concat với gateway host
- `industry_type` - Loại ngành nghề (VD: "Technology", "Finance")
- `scale` - Quy mô công ty (VD: "50-200人", "200-500人")
- `registration_time` - Ngày đăng ký, format ISO 8601

**Network Configuration:**
- `api_host` - **CRITICAL**: Base URL cho enterprise APIs sau khi switch
- `websocket_host` - Deprecated, không sử dụng trực tiếp. Thay vào đó call `/users/{uid}/im` để lấy WebSocket address

**Status:**
- `join_status`:
  - `0` = User chưa join company này, cần call `/member/company/join` trước
  - `1` = User đã join, có thể call `/member/company/switch` trực tiếp

**Security:**
- `auth_level` - Level xác thực được yêu cầu (VD: "basic", "verified")
- `auth_name` - Tên xác thực (VD: "实名认证", "企业认证")

**Features:**
- `media_switch`:
  - `0` = Voice/video call disabled
  - `1` = Voice/video call enabled

### 2. Join Company

**Endpoint:** `POST /member/company/join`  
**Auth:** Gateway Token  
**Purpose:** Join a company before switching to it

#### Request Interface

```typescript
interface JoinCompanyRequest {
  invite_code: string;    // Company code or invite code
}
```

#### Response

```typescript
interface JoinCompanyResponse {
  code: number;          // 200 = success
  msg?: string;          // Error message if failed
}
```

**Field Explanations:**
- `invite_code` - Company code để join. Lấy từ company list (`code` field) hoặc từ user input

**Success Response:**
- `code: 200` - Join thành công
- Sau khi join, cần call lại `GET /member/companies` để refresh danh sách với updated `join_status`

**Error Cases:**
- `code: 400` - Invalid invite code
- `code: 403` - Not authorized to join (company có thể require approval)
- `msg` - Error message chi tiết

### 3. Search Company By Code

**Endpoint:** `POST /member/company/search/code`  
**Auth:** Gateway Token  
**Purpose:** Search company by invite code

#### Request Interface

```typescript
interface SearchCompanyRequest {
  code: string;          // Invite code to search
}
```

#### Response Interface

```typescript
interface CompanySearchByCodeRoot {
  code: number;               // 200 = success
  data: CompanySearchItem[];  // Array of matching companies
  msg: string;                // Message or error
}

interface CompanySearchItem {
  // Same fields as CompanySubscribe
  company_id: number;
  code: string;
  company_name: string;
  logo: string;
  industry_type: string;
  scale: string;
  api_host: string;
  websocket_host: string;
  join_status: number;       // 0=not joined, 1=joined
  auth_level: string;
  auth_name: string;
  media_switch: number;
  registration_time: string;
}
```

**Usage:**
- Dùng để tìm company trước khi join
- `join_status` cho biết user đã join hay chưa
- Nếu `join_status = 0`, cần call `/member/company/join` trước
- Nếu `join_status = 1`, có thể call `/member/company/switch` luôn

---

## Navigation After Switch

```typescript
private _navigateToChat() {
  setTimeout(async () => {
    // Ensure main app is started
    await WKApp.shared.startMainWithAsyncInit();

    // Navigate to chat page
    if ((window as any).__POWERED_ELECTRON__) {
      WKApp.route.push('/');
    } else {
      window.location.replace('/');
    }
  }, 1000);
}
```

---

## Next Steps

Trong phần tiếp theo, chúng ta sẽ tổng hợp:
- Tất cả API endpoints với đầy đủ interfaces
- Data models và type definitions
- Error codes và handling

[Phần 5: API Reference →](./LOGIN_FLOW_PART_5_API_REFERENCE.md)

---

[← Phần 3: Login Methods](./LOGIN_FLOW_PART_3_LOGIN_METHODS.md) | [Mục lục](./LOGIN_FLOW_DOCUMENTATION.md) | [Phần 5: API Reference →](./LOGIN_FLOW_PART_5_API_REFERENCE.md)
