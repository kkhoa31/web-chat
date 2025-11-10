# Phần 6: State Management & Storage

[← Phần 5: API Reference](./LOGIN_FLOW_PART_5_API_REFERENCE.md) | [Mục lục](./LOGIN_FLOW_DOCUMENTATION.md)

---

## 📋 Mục lục Phần 6

- [Storage Architecture](#storage-architecture)
- [Credentials Hierarchy](#credentials-hierarchy)
- [State Persistence](#state-persistence)
- [Session Management](#session-management)
- [Best Practices](#best-practices)

---

## Storage Architecture

### 🏗️ Storage Layers

```
┌─────────────────────────────────────────────┐
│           localStorage (Persistent)          │
│  • Gateway credentials                       │
│  • Device ID                                 │
│  • Last company ID                           │
│  • User preferences                          │
└─────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────┐
│        sessionStorage (Session-based)        │
│  • Enterprise credentials                    │
│  • Selected company info                     │
│  • Current session data                      │
└─────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────┐
│         Memory (Runtime only)                │
│  • UI state                                  │
│  • Temporary data                            │
│  • Cache                                     │
└─────────────────────────────────────────────┘
```

### 📦 Storage Keys Reference

#### localStorage Keys

```typescript
// Gateway Credentials (Persistent)
'gateway-token'          // Gateway authentication token
'gateway-uid'            // Gateway user ID
'gateway-host'           // Gateway API base URL
'gateway-name'           // Gateway user display name

// Device Info (Persistent)
'device-id'              // Unique device identifier (UUID)

// Company Management (Persistent)
'last-company-id'        // Last selected company ID

// Legacy SID-based Keys (Backward compatibility)
'uid{sid}'               // User ID with SID
'token{sid}'             // Token with SID
'name{sid}'              // Name with SID
'app_id{sid}'            // App ID with SID
'short_no{sid}'          // Short number with SID
```

**Field Explanations:**

- **gateway-token**: Gateway authentication token, persistent qua sessions. Dùng cho:
  - `/login`, `/register` APIs
  - `/member/companies`, `/member/company/*` APIs
  - Không expire khi browser đóng

- **gateway-uid**: Gateway user ID (UID level 1). Unique identifier của user trong gateway system.

- **gateway-host**: Gateway API base URL. Critical để route requests đúng gateway server.

- **gateway-name**: User display name, lưu để hiển thị khi chưa switch company.

- **device-id**: UUID của device, generate 1 lần và persistent. Dùng để track sessions và devices.

- **last-company-id**: Company ID cuối cùng user đã switch. Dùng để auto-switch khi login lại.

- **SID-based keys**: Legacy storage mechanism với SID suffix. Maintain để backward compatible với old sessions.

#### sessionStorage Keys

```typescript
// Enterprise Credentials (Session-based)
'enterprise-token'       // Enterprise authentication token
'enterprise-uid'         // Enterprise user ID (im_uid)
'enterprise-api-host'    // Enterprise API base URL

// Selected Company Info (Session-based)
'selected-enterprise-info'  // Complete enterprise info JSON

// Legacy Company Keys (Deprecated)
'selected-company-code'     // Company code
'selected-api-url'          // API URL
'selected-ws-url'           // WebSocket URL (deprecated)
```

**Field Explanations:**

- **enterprise-token**: Enterprise token (im_token) từ switch API. Dùng cho:
  - Tất cả business APIs
  - IM WebSocket authentication
  - Expire khi session end (browser close)

- **enterprise-uid**: Enterprise user ID (im_uid). Unique ID của user trong enterprise context.

- **enterprise-api-host**: Enterprise API base URL từ company `api_host`. Critical để route business requests.

- **selected-enterprise-info**: Complete enterprise information object (JSON string) bao gồm:
  ```typescript
  {
    company_code: string,
    company_id: number,
    company_name: string,
    api_host: string,
    im_uid: string,
    im_token: string,
    im_api_host: string,
    name: string,
    avatar: string,
    setting: object,
    switch_timestamp: string
  }
  ```

---

## Credentials Hierarchy

### 🔑 Two-Level Token System

```
Level 1: Gateway Token (Persistent)
├── Scope: User account management
├── Storage: localStorage
├── Lifetime: Long-term (until logout)
├── Usage:
│   ├── Login/Register
│   ├── Company management (list, join, switch)
│   └── User profile operations
└── APIs:
    ├── /login
    ├── /register
    ├── /member/companies
    ├── /member/company/join
    └── /member/company/switch

Level 2: Enterprise Token (Session-based)
├── Scope: Business operations within company
├── Storage: sessionStorage
├── Lifetime: Session only (browser close = expire)
├── Usage:
│   ├── Business APIs (messages, contacts, etc.)
│   ├── IM WebSocket connection
│   └── Enterprise-specific features
└── APIs:
    ├── /users/{uid}/im
    ├── /messages/*
    ├── /contacts/*
    └── All other business endpoints
```

### 🔄 Token Transition Flow

```mermaid
graph LR
    A[Login Success] -->|Save| B[Gateway Token<br/>localStorage]
    B --> C[Get Companies]
    C --> D[User Selects Company]
    D -->|Switch API| E[Enterprise Token<br/>sessionStorage]
    E --> F[Business Operations]
    
    G[Browser Refresh] -->|Load| B
    B -->|Valid?| H{Check}
    H -->|Yes| I[Load Enterprise Token<br/>from sessionStorage]
    I -->|Valid?| J{Check}
    J -->|Yes| F
    J -->|No| C
    
    K[Browser Close] -->|Clear| E
    K -->|Preserve| B
    
    L[Logout] -->|Clear| B
    L -->|Clear| E
```

### 📊 Storage Priority Table

| Scenario | Gateway Token | Enterprise Token | Navigation |
|----------|---------------|------------------|------------|
| Fresh Start | ❌ None | ❌ None | → Search Company |
| After Register | ✅ Saved | ❌ None | → Login/Select Enterprise |
| After Login | ✅ Saved | ❌ None | → Select Enterprise |
| After Switch | ✅ Saved | ✅ Saved | → Chat |
| Browser Refresh | ✅ Load | ✅ Load | → Resume Chat |
| Browser Close | ✅ Keep | ❌ Clear | Next: → Select Enterprise |
| Logout | ❌ Clear | ❌ Clear | → Search Company |
| Complete Logout | ❌ Clear All | ❌ Clear All | → Search Company |

---

## State Persistence

### 💾 LoginInfo Interface

```typescript
interface LoginInfo {
  // Gateway Level (Persistent)
  uid?: string;              // Gateway user ID
  token?: string;            // Gateway token
  name?: string;             // User display name
  shortNo: string;           // Short number
  appID: string;             // App ID
  role: string;              // User role
  isWork: boolean;           // Work status flag
  sex: number;               // Gender
  
  // Methods
  save(): void;                           // Save to localStorage
  load(): void;                           // Load from localStorage
  logout(): void;                         // Partial logout (keep gateway)
  logoutCompletely(): void;               // Complete logout (clear all)
  
  // Gateway Credentials
  setGatewayCredentials(token, uid, host, name?): void;
  getGatewayToken(): string | null;
  getGatewayUid(): string | null;
  getGatewayHost(): string | null;
  getGatewayName(): string | null;
  
  // Enterprise Credentials
  getEnterpriseToken(): string | null;
  getEnterpriseUid(): string | null;
  getEnterpriseApiHost(): string | null;
  
  // Company Management
  setLastCompanyId(id: string): void;
  getLastCompanyId(): string | null;
  
  // Auth Status
  isLogined(): boolean;                   // Has gateway token?
  hasValidAuth(): boolean;                // Has gateway OR enterprise?
  isEnterpriseScope(): boolean;           // Has enterprise credentials?
  
  // Enterprise Info
  getSelectedEnterpriseInfo(): EnterpriseInfo | null;
  clearSelectedEnterpriseInfo(): void;
  
  // Restore
  restoreFromGatewayCredentials(): boolean;
  restoreEnterpriseInfo(): boolean;
  checkAuthAndRedirect(): void;
}
```

### 🔄 State Restoration Flow

```typescript
// Application Bootstrap
async function initializeApp() {
  // 1. Load LoginInfo from storage
  WKApp.loginInfo.load();
  
  // 2. Check auth status
  const hasGateway = WKApp.loginInfo.hasValidAuth();
  const hasEnterprise = WKApp.loginInfo.isEnterpriseScope();
  
  if (!hasGateway) {
    // No auth - redirect to search company
    return navigateToSearchCompany();
  }
  
  if (hasGateway && !hasEnterprise) {
    // Has gateway but no enterprise - redirect to select enterprise
    return navigateToSelectEnterprise();
  }
  
  if (hasGateway && hasEnterprise) {
    // Fully authenticated - restore IM connection
    const enterpriseInfo = WKApp.loginInfo.getSelectedEnterpriseInfo();
    
    if (enterpriseInfo) {
      // Get fresh IM addresses
      const addresses = await getImAddresses(enterpriseInfo.im_uid);
      
      // Connect WKSDK
      WKSDK.shared().config.uid = enterpriseInfo.im_uid;
      WKSDK.shared().config.token = enterpriseInfo.im_token;
      WKSDK.shared().config.addr = addresses.wss_addr;
      WKSDK.shared().connect();
      
      // Navigate to chat
      return navigateToChat();
    }
  }
}
```

---

## Session Management

### 🔐 Session Lifecycle

#### 1. Session Creation (After Login)

```typescript
async loginSuccess(data: any) {
  // Save gateway credentials to localStorage (persistent)
  const loginInfo = WKApp.loginInfo;
  loginInfo.uid = data.uid;
  loginInfo.token = data.token;
  loginInfo.name = data.name;
  loginInfo.save();
  
  // Also save to gateway storage
  StorageService.shared.setGatewayToken(data.token);
  StorageService.shared.setGatewayUid(data.uid);
  StorageService.shared.setGatewayHost(WKApp.apiClient.config.apiURL);
  StorageService.shared.setGatewayName(data.name);
  
  // Proceed to company orchestration
  await orchestrateCompanyFlow();
}
```

#### 2. Session Active (After Company Switch)

```typescript
async switchToCompany(company, inviteCode) {
  // Get enterprise credentials from switch API
  const switchResult = await switchCompanyAPI(inviteCode);
  
  // Save to sessionStorage (session-based)
  const enterpriseInfo = {
    company_code: company.code,
    company_name: company.company_name,
    api_host: company.api_host,
    im_uid: switchResult.im_uid,
    im_token: switchResult.im_token,
    im_api_host: switchResult.im_api_host,
    name: switchResult.name,
    avatar: switchResult.avatar,
    setting: switchResult.setting,
    switch_timestamp: new Date().toISOString(),
  };
  
  sessionStorage.setItem('selected-enterprise-info', JSON.stringify(enterpriseInfo));
  sessionStorage.setItem('enterprise-token', switchResult.im_token);
  sessionStorage.setItem('enterprise-uid', switchResult.im_uid);
  sessionStorage.setItem('enterprise-api-host', company.api_host);
  
  // Save last company to localStorage
  localStorage.setItem('last-company-id', switchResult.im_uid);
  
  // Update API client
  WKApp.apiClient.config.apiURL = company.api_host;
}
```

#### 3. Session Refresh (Browser Refresh)

```typescript
async handleBrowserRefresh() {
  // Gateway credentials survive (from localStorage)
  const gatewayToken = localStorage.getItem('gateway-token');
  const gatewayUid = localStorage.getItem('gateway-uid');
  
  // Enterprise credentials may survive if browser not closed (from sessionStorage)
  const enterpriseToken = sessionStorage.getItem('enterprise-token');
  const enterpriseUid = sessionStorage.getItem('enterprise-uid');
  
  if (gatewayToken && enterpriseToken) {
    // Full session survives - resume
    const enterpriseInfo = JSON.parse(
      sessionStorage.getItem('selected-enterprise-info') || '{}'
    );
    
    // Reconnect IM
    await connectIM(enterpriseUid, enterpriseToken);
    
    // Navigate to chat
    navigateToChat();
  } else if (gatewayToken) {
    // Only gateway survives - need to select enterprise again
    navigateToSelectEnterprise();
  } else {
    // No auth - start from beginning
    navigateToSearchCompany();
  }
}
```

#### 4. Session End (Browser Close)

```typescript
// Automatic behavior:
// - localStorage persists: gateway-token, gateway-uid, gateway-host, last-company-id
// - sessionStorage clears: enterprise-token, enterprise-uid, selected-enterprise-info

// Next open:
async handleNextOpen() {
  // Gateway credentials restored from localStorage
  const gatewayToken = localStorage.getItem('gateway-token');
  const lastCompanyId = localStorage.getItem('last-company-id');
  
  if (gatewayToken && lastCompanyId) {
    // Auto-select last company
    const companies = await getCompanies();
    const lastCompany = companies.find(c => c.company_id === lastCompanyId);
    
    if (lastCompany) {
      await switchToCompany(lastCompany, lastCompany.code);
      navigateToChat();
    } else {
      navigateToSelectEnterprise();
    }
  } else {
    navigateToSearchCompany();
  }
}
```

#### 5. Logout (User Action)

```typescript
// Partial Logout - Keep gateway credentials
async logout() {
  // Clear enterprise credentials (sessionStorage)
  sessionStorage.removeItem('enterprise-token');
  sessionStorage.removeItem('enterprise-uid');
  sessionStorage.removeItem('enterprise-api-host');
  sessionStorage.removeItem('selected-enterprise-info');
  
  // Clear legacy company data
  sessionStorage.removeItem('selected-company-code');
  sessionStorage.removeItem('selected-api-url');
  sessionStorage.removeItem('selected-ws-url');
  
  // Keep gateway credentials (localStorage)
  // User can re-select company without logging in again
  
  // Navigate to select enterprise
  navigateToSelectEnterprise();
}

// Complete Logout - Clear everything
async logoutCompletely() {
  // Clear all sessionStorage
  sessionStorage.clear();
  
  // Clear all localStorage auth data
  localStorage.removeItem('gateway-token');
  localStorage.removeItem('gateway-uid');
  localStorage.removeItem('gateway-host');
  localStorage.removeItem('gateway-name');
  localStorage.removeItem('last-company-id');
  
  // Clear SID-based keys
  const sid = getSID();
  localStorage.removeItem('uid' + sid);
  localStorage.removeItem('token' + sid);
  localStorage.removeItem('name' + sid);
  // ... clear other SID keys
  
  // Disconnect IM
  WKSDK.shared().disconnect();
  
  // Navigate to search company
  navigateToSearchCompany();
}
```

---

## Best Practices

### ✅ Storage Best Practices

#### 1. Token Security

```typescript
// ❌ BAD - Store token in plain text without security
localStorage.setItem('token', token);

// ✅ GOOD - Use dedicated storage service with namespace
StorageService.shared.setGatewayToken(token);

// ✅ GOOD - Verify token before storage
if (token && token.trim() !== '') {
  StorageService.shared.setGatewayToken(token);
}

// ✅ GOOD - Clear sensitive data on logout
function logout() {
  sessionStorage.clear();
  // Clear only auth-related localStorage keys
  clearAuthKeys();
}
```

#### 2. Credential Validation

```typescript
// ❌ BAD - Trust storage without validation
const token = localStorage.getItem('gateway-token');
apiClient.setToken(token); // May be null or expired

// ✅ GOOD - Validate before use
function getValidGatewayToken(): string | null {
  const token = localStorage.getItem('gateway-token');
  if (!token || token === 'undefined' || token === 'null') {
    return null;
  }
  return token;
}

// ✅ GOOD - Handle expired tokens
try {
  const response = await apiCall();
} catch (error) {
  if (error.status === 401) {
    clearAuth();
    redirectToLogin();
  }
}
```

#### 3. Storage Synchronization

```typescript
// ✅ GOOD - Keep localStorage and sessionStorage in sync
function saveGatewayCredentials(token: string, uid: string, host: string) {
  // Save to localStorage (persistent)
  localStorage.setItem('gateway-token', token);
  localStorage.setItem('gateway-uid', uid);
  localStorage.setItem('gateway-host', host);
  
  // Also save to LoginInfo (in-memory)
  WKApp.loginInfo.token = token;
  WKApp.loginInfo.uid = uid;
}

// ✅ GOOD - Verify sync after save
function verifySaveSuccess(): boolean {
  const savedToken = localStorage.getItem('gateway-token');
  const inMemoryToken = WKApp.loginInfo.token;
  return savedToken === inMemoryToken;
}
```

#### 4. Enterprise Context Management

```typescript
// ❌ BAD - Mix gateway and enterprise tokens
localStorage.setItem('token', enterpriseToken); // Wrong level!

// ✅ GOOD - Separate gateway and enterprise storage
function switchCompanySuccess(switchResult) {
  // Enterprise credentials - sessionStorage
  sessionStorage.setItem('enterprise-token', switchResult.im_token);
  sessionStorage.setItem('enterprise-uid', switchResult.im_uid);
  
  // Gateway credentials - remain in localStorage
  // No need to touch gateway storage
}

// ✅ GOOD - Clear enterprise on company switch
function beforeSwitchCompany() {
  // Clear old enterprise context
  sessionStorage.removeItem('enterprise-token');
  sessionStorage.removeItem('enterprise-uid');
  sessionStorage.removeItem('selected-enterprise-info');
  
  // Disconnect old IM connection
  WKSDK.shared().disconnect();
}
```

### ✅ State Management Best Practices

#### 1. Initialization Order

```typescript
// ✅ CORRECT ORDER
async function initApp() {
  // 1. Load storage first
  WKApp.loginInfo.load();
  
  // 2. Check auth status
  const hasAuth = WKApp.loginInfo.hasValidAuth();
  
  // 3. Route based on auth
  if (!hasAuth) {
    navigateToSearchCompany();
  } else if (!WKApp.loginInfo.isEnterpriseScope()) {
    navigateToSelectEnterprise();
  } else {
    // 4. Restore IM connection last
    await connectIM();
    navigateToChat();
  }
}
```

#### 2. Error Recovery

```typescript
// ✅ GOOD - Graceful degradation
async function restoreSession() {
  try {
    // Try to restore full session
    const enterpriseInfo = getEnterpriseInfo();
    await connectIM(enterpriseInfo);
    return true;
  } catch (error) {
    console.error('Failed to restore session:', error);
    
    // Fall back to gateway level
    const hasGateway = checkGatewayAuth();
    if (hasGateway) {
      navigateToSelectEnterprise();
      return false;
    }
    
    // Complete failure - start over
    clearAllAuth();
    navigateToSearchCompany();
    return false;
  }
}
```

#### 3. Race Condition Prevention

```typescript
// ❌ BAD - Race condition possible
async function login() {
  const result1 = loginAPI();
  const result2 = getCompanies();
  await Promise.all([result1, result2]); // result2 may fail without token
}

// ✅ GOOD - Sequential with dependency
async function login() {
  // 1. Login first
  const loginResult = await loginAPI();
  saveGatewayCredentials(loginResult);
  
  // 2. Then get companies (needs gateway token)
  const companies = await getCompanies();
  
  // 3. Then proceed
  return { loginResult, companies };
}
```

### ✅ API Integration Best Practices

#### 1. Token Injection

```typescript
// ✅ GOOD - Automatic token injection via interceptor
axios.interceptors.request.use(function (config) {
  const url = config.url || '';
  
  const isGatewayEndpoint = 
    url.includes('/login') ||
    url.includes('/member/companies') ||
    url.includes('/member/company/');
  
  let token: string | undefined;
  
  if (isGatewayEndpoint) {
    // Use gateway token
    token = localStorage.getItem('gateway-token') || '';
    config.baseURL = getGatewayHost() + '/v1/';
  } else {
    // Use enterprise token
    token = sessionStorage.getItem('enterprise-token') || '';
    config.baseURL = getEnterpriseHost() + '/v1/';
  }
  
  if (token) {
    config.headers['token'] = token;
  }
  
  return config;
});
```

#### 2. Base URL Management

```typescript
// ✅ GOOD - Dynamic base URL based on context
function getApiBaseUrl(endpoint: string): string {
  const isGatewayAPI = 
    endpoint.startsWith('/login') ||
    endpoint.startsWith('/register') ||
    endpoint.startsWith('/member/');
  
  if (isGatewayAPI) {
    return localStorage.getItem('gateway-host') + '/v1/';
  } else {
    return sessionStorage.getItem('enterprise-api-host') + '/v1/';
  }
}
```

#### 3. Error Response Handling

```typescript
// ✅ GOOD - Centralized error handling
axios.interceptors.response.use(
  function (response) {
    // Success response
    return response;
  },
  function (error) {
    // Error response
    if (error.response?.status === 401) {
      // Token expired
      const isEnterpriseAPI = !isGatewayEndpoint(error.config.url);
      
      if (isEnterpriseAPI) {
        // Enterprise token expired - back to select enterprise
        clearEnterpriseAuth();
        navigateToSelectEnterprise();
      } else {
        // Gateway token expired - back to login
        clearAllAuth();
        navigateToSearchCompany();
      }
    }
    
    return Promise.reject(error);
  }
);
```

---

## Summary Checklist

### ✅ Implementation Checklist

#### Gateway Level
- [ ] Implement gateway token storage (localStorage)
- [ ] Implement device ID generation and persistence
- [ ] Handle login (QR + phone/password)
- [ ] Handle registration with SMS verification
- [ ] Implement captcha verification
- [ ] Store gateway credentials on login success

#### Enterprise Level
- [ ] Implement company list loading
- [ ] Handle company selection/joining
- [ ] Implement company switching
- [ ] Store enterprise credentials (sessionStorage)
- [ ] Get IM addresses after switch
- [ ] Connect WKSDK with enterprise token

#### State Management
- [ ] Load credentials on app start
- [ ] Validate auth status before routing
- [ ] Restore session after browser refresh
- [ ] Clear sessionStorage on browser close (automatic)
- [ ] Clear all on complete logout

#### Error Handling
- [ ] Handle 401 token expiration
- [ ] Handle network errors with retry
- [ ] Handle captcha verification failures
- [ ] Provide user-friendly error messages

#### Security
- [ ] Never log tokens to console
- [ ] Clear sensitive data on logout
- [ ] Validate tokens before API calls
- [ ] Use HTTPS for all API requests
- [ ] Implement request/response encryption

---

## Conclusion

Bạn đã hoàn thành toàn bộ 6 phần tài liệu Login Flow! 🎉

### 📚 Tài liệu bao gồm:

1. **Part 1** - Tổng quan & Kiến trúc
2. **Part 2** - Search Company & Registration
3. **Part 3** - Login Methods (QR + Phone)
4. **Part 4** - Company Management & Switching
5. **Part 5** - API Reference (Interfaces & Fields)
6. **Part 6** - State Management & Storage (Phần này)

### 🎯 Để tích hợp vào codebase mới:

1. **Bắt đầu từ Part 5** - Implement tất cả API interfaces
2. **Tham khảo Part 1** - Hiểu kiến trúc dual-token
3. **Follow Part 2-4** - Implement từng flow tuần tự
4. **Apply Part 6** - Setup storage và state management
5. **Test với flow** - Search → Register → Login → Select → Chat

### 📞 Liên hệ

Nếu cần clarification về bất kỳ phần nào, vui lòng tham khảo lại:
- API interfaces trong Part 5
- Flow diagrams trong các phần tương ứng
- Field explanations cho mỗi interface

---

**Chúc bạn tích hợp thành công!** 🚀

[← Phần 5: API Reference](./LOGIN_FLOW_PART_5_API_REFERENCE.md) | [Quay lại Mục lục](./LOGIN_FLOW_DOCUMENTATION.md)
