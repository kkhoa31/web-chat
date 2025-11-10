# QGIM Client PC Web - API & Architecture Documentation

## 📋 Mục lục

1. [Tổng quan hệ thống](#1-tổng-quan-hệ-thống)
2. [Kiến trúc ứng dụng](#2-kiến-trúc-ứng-dụng)
3. [Cấu hình API](#3-cấu-hình-api)
4. [Socket/WebSocket Connection](#4-socketwebsocket-connection)
5. [Chi tiết API Endpoints](#5-chi-tiết-api-endpoints)
6. [Data Source Interfaces](#6-data-source-interfaces)
7. [Authentication & Security](#7-authentication--security)
8. [Module System](#8-module-system)
9. [Error Handling](#9-error-handling)
10. [Best Practices](#10-best-practices)

---

## 1. Tổng quan hệ thống

### 1.1 Mô tả

QGIM (Qua Gọi Instant Messaging) là một nền tảng nhắn tin doanh nghiệp với kiến trúc **multi-tenant** hỗ trợ:
- Web Application
- Electron Desktop Application  
- Tauri Desktop Application

### 1.2 Tech Stack

- **Frontend**: React + TypeScript
- **State Management**: Provider Pattern (Custom implementation)
- **HTTP Client**: Axios
- **WebSocket**: WuKongIM SDK (wukongimjssdk)
- **UI Framework**: Semi Design (@douyinfe/semi-ui)
- **Build Tool**: Turbo (Monorepo)

### 1.3 Monorepo Structure

```
qgim_client_pc_web/
├── apps/
│   └── web/                    # Main web application
├── packages/
│   ├── tsdaodaobase/          # Core base module
│   ├── tsdaodaologin/         # Authentication module
│   ├── tsdaodaodatasource/    # Data source implementations
│   ├── tsdaodaocontacts/      # Contacts management
│   ├── tsdaodaoadvanced/      # Advanced features
│   ├── tsdaodaofile/          # File handling
│   ├── tsdaodaogroupmanager/  # Group management
│   ├── tsdaodaortc/           # RTC (Real-Time Communication)
│   └── tsdaodaocustomerservice/ # Customer service
```

---

## 2. Kiến trúc ứng dụng

### 2.1 Core Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         WKApp (Core)                        │
│  - Configuration Management                                 │
│  - Module Registration                                      │
│  - Route Management                                         │
│  - SDK Management (WKSDKManager)                           │
└─────────────────────────────────────────────────────────────┘
                              │
                              ├──────────────────┬──────────────────┐
                              ▼                  ▼                  ▼
                    ┌──────────────────┐  ┌──────────────┐  ┌──────────────┐
                    │   APIClient      │  │ WKSDKManager │  │ DataSource   │
                    │   (HTTP)         │  │ (WebSocket)  │  │ (Providers)  │
                    └──────────────────┘  └──────────────┘  └──────────────┘
                              │                  │                  │
                              ▼                  ▼                  ▼
                    ┌──────────────────────────────────────────────────┐
                    │           Backend Services Layer                 │
                    │  - Gateway API (Auth, Companies)                │
                    │  - Enterprise API (Business logic)              │
                    │  - IM WebSocket (Real-time messaging)           │
                    └──────────────────────────────────────────────────┘
```

### 2.2 Multi-Tenant Architecture

Hệ thống sử dụng kiến trúc **Gateway + Enterprise API**:

- **Gateway API**: Xử lý đăng nhập, đăng ký, quản lý công ty (multi-tenant)
- **Enterprise API**: API riêng cho từng tenant/doanh nghiệp
- **IM WebSocket**: Kết nối real-time cho messaging

```typescript
// Token Management
┌────────────────┐
│ Gateway Token  │ → Used for: /login, /register, /member/companies
├────────────────┤
│Enterprise Token│ → Used for: Business endpoints (groups, messages, etc.)
└────────────────┘
```

### 2.3 Module System

Hệ thống sử dụng **Plugin Architecture** với `EndpointManager`:

```typescript
interface IModule {
  moduleID(): string;
  init(): void;
}

// Các module được đăng ký động:
- BaseModule
- LoginModule  
- DataSourceModule
- ContactsModule
- GroupManagerModule
- RTCModule
```

---

## 3. Cấu hình API

### 3.1 API Client Configuration

**File**: `packages/tsdaodaobase/src/Service/APIClient.ts`

```typescript
export class APIClientConfig {
  private _apiURL: string = '';
  tokenCallback?: () => string | undefined;

  set apiURL(apiURL: string) {
    this._apiURL = apiURL;
    axios.defaults.baseURL = apiURL;
  }
  
  get apiURL(): string {
    return this._apiURL;
  }
}

export default class APIClient {
  public static shared = new APIClient();
  public config = new APIClientConfig();
  public logoutCallback?: () => void;

  // HTTP Methods
  get<T>(path: string, config?: RequestConfig): Promise<T>
  post(path: string, data?: any, config?: RequestConfig): Promise<any>
  put(path: string, data?: any, config?: RequestConfig): Promise<any>
  delete(path: string, config?: RequestConfig): Promise<any>
}
```

### 3.2 API URL Configuration Priority

**Thứ tự ưu tiên cấu hình**:

1. **Electron Environment Config** (`window.__ENV_CONFIG__.apiUrl`)
2. **Runtime Config** (`window.__RUNTIME_CONFIG__.API_URL`)
3. **Environment Variables** (`process.env.REACT_APP_API_URL`)
4. **Default Fallback** (`https://api.myim.dev/v1/`)

```typescript
// apps/web/src/index.tsx
const getDefaultApiClient = () => {
  let apiURL = defaultApiURL;

  // Electron environment
  if ((window as any)?.__POWERED_ELECTRON__) {
    const envConfig = (window as any).__ENV_CONFIG__;
    if (envConfig && envConfig.apiUrl) {
      apiURL = envConfig.apiUrl;
    }
  }
  // Browser environment  
  else {
    const runtimeApiUrl = (window as any).__RUNTIME_CONFIG__?.API_URL;
    if (runtimeApiUrl) {
      apiURL = runtimeApiUrl;
    } else {
      apiURL = process.env.REACT_APP_API_URL || defaultApiURL;
    }
  }

  return apiURL;
};
```

### 3.3 Request/Response Flow

```
Client Request
     ↓
[Axios Interceptor - Request]
     ↓
 Token Injection (Gateway/Enterprise)
     ↓
 Encryption (if enabled)
     ↓
  HTTP Request
     ↓
[Axios Interceptor - Response]
     ↓
 Decryption (if enabled)
     ↓
 Error Handling (401, 400, 404)
     ↓
Return Data to Caller
```

### 3.4 Token Management

**Hai loại token**:

```typescript
// Gateway Token (sessionStorage)
sessionStorage.getItem('gateway-token');
sessionStorage.getItem('gateway-uid');

// Enterprise Token (StorageService)
StorageService.shared.getEnterpriseToken();
StorageService.shared.getEnterpriseApiHost();
```

**Endpoint Detection**:

```typescript
const isGatewayEndpoint =
  url.includes('/login') ||
  url.includes('/register') ||
  url.includes('/member/companies') ||
  url.includes('/member/company/search') ||
  url.includes('/member/company/join') ||
  url.includes('/member/company/switch') ||
  url.includes('/user/loginuuid') ||
  url.includes('/user/loginstatus') ||
  url.includes('/user/login_authcode') ||
  url.includes('/searchByCode');
```

---

## 4. Socket/WebSocket Connection

### 4.1 WKSDKManager

**File**: `packages/tsdaodaobase/src/Service/WKSDKManager.ts`

Quản lý multi-account WebSocket connections:

```typescript
export class WKSDKManager {
  private sdkInstances: Map<string, WKSDK>;
  private currentAccountId: string | null;

  /**
   * Initialize WKSDK for an account
   */
  public initializeForAccount(
    accountId: string,
    config: {
      uid: string;
      token: string;
      addr: string;  // WebSocket URL
      deviceID?: string;
      deviceFlag?: number;
    }
  ): WKSDK;

  /**
   * Get current active SDK instance
   */
  public getCurrentSDK(): WKSDK;

  /**
   * Connect specific account
   */
  public async connectAccount(accountId: string): Promise<boolean>;

  /**
   * Disconnect specific account
   */
  public disconnectAccount(accountId: string): void;
}
```

### 4.2 WebSocket URL Formatting

**File**: `packages/tsdaodaobase/src/Utils/websocketHelper.ts`

```typescript
/**
 * Format WebSocket URL
 * Tự động chuyển đổi:
 * - http:// → ws://
 * - https:// → wss://
 * - Bare IP/domain → ws:// hoặc wss://
 */
export function formatWebSocketUrl(url: string): string {
  const trimmedUrl = url.trim();
  
  // Already has ws:// or wss://
  if (trimmedUrl.startsWith('ws://') || trimmedUrl.startsWith('wss://')) {
    return trimmedUrl;
  }
  
  // Convert http:// to ws://
  if (trimmedUrl.startsWith('http://')) {
    return trimmedUrl.replace('http://', 'ws://');
  }
  
  // Convert https:// to wss://
  if (trimmedUrl.startsWith('https://')) {
    return trimmedUrl.replace('https://', 'wss://');
  }
  
  // For localhost/IP: use ws://, otherwise wss://
  if (isLocalOrIpAddress(trimmedUrl)) {
    return `ws://${trimmedUrl}`;
  }
  
  return `wss://${trimmedUrl}`;
}
```

### 4.3 Connection Flow

```typescript
// 1. Fetch WebSocket addresses from API
const companies = await WKApp.dataSource.commonDataSource.imConnectAddrs();

// 2. Extract WebSocket URLs
this.wsaddrs = companies.map(c => c.websocket_host);

// 3. Initialize SDK with first address
const wkConfig = new WKConfig();
wkConfig.uid = loginInfo.uid;
wkConfig.token = loginInfo.token;
wkConfig.addr = formatWebSocketUrl(this.wsaddrs[0]);

WKSDK.shared().config = wkConfig;

// 4. Connect
WKSDK.shared().connect();
```

### 4.4 Connection Status

```typescript
enum ConnectStatus {
  Connecting = 0,
  Connected = 1,
  Disconnect = 2,
  ConnectFail = 3,
  Kicked = 4,
  NoNetwork = 5,
  SyncMsg = 6,
}

// Check status
WKSDK.shared().connectManager.status === ConnectStatus.Connected
```

### 4.5 Failover Support

Hệ thống hỗ trợ multiple WebSocket addresses cho failover:

```typescript
// Store multiple addresses
this.wsaddrs = [
  'wss://im.company1.com',
  'wss://im-backup.company1.com'
];

// WuKongIM SDK tự động failover nếu connection đầu tiên fails
```

---

## 5. Chi tiết API Endpoints

### 5.1 Authentication APIs (Gateway)

#### POST `/login`
**Đăng nhập bằng số điện thoại + mật khẩu**

```typescript
// Request
{
  phone: string;
  password: string;
  zone: string;  // Country code, e.g., "0086"
}

// Response
{
  token: string;          // Gateway token
  uid: string;           
  name: string;
  avatar: string;
  // ... other user info
}

// Usage
WKApp.apiClient.post('/login', {
  phone: this.username,
  password: this.password,
  zone: this.zone
});
```

#### GET `/user/loginuuid`
**Tạo UUID cho QR code login**

```typescript
// Response
{
  uuid: string;  // UUID for QR code
}

// Usage
const resp = await WKApp.apiClient.get('user/loginuuid');
```

#### POST `/user/loginstatus`
**Polling trạng thái đăng nhập QR code**

```typescript
// Request
{
  uuid: string;
}

// Response
{
  status: number;  // 0: waiting, 1: scanned, 2: authorized, 3: expired
  uid?: string;    // User ID if authorized
}
```

#### POST `/register`
**Đăng ký tài khoản mới**

```typescript
// Request
{
  phone: string;
  password: string;
  zone: string;
  code: string;        // SMS verification code
  invite_code: string; // Company invite code
}

// Response
{
  token: string;
  uid: string;
  // ... user info
}
```

---

### 5.2 Company/Enterprise APIs (Gateway)

#### GET `/member/companies`
**Lấy danh sách companies user đã join**

```typescript
// Response
CompanySubscribe[] {
  api_host: string;           // Enterprise API host
  websocket_host: string;     // WebSocket IM host
  code: string;               // Company invite code
  company_id: number;
  company_name: string;
  logo: string;
  join_status: number;
  auth_level: string;
  auth_name: string;
  industry_type: string;
  media_switch: number;
  registration_time: string;
  scale: string;
}

// Usage
const companies = await WKApp.apiClient.get('/member/companies');
```

#### GET `/member/company/search/code`
**Tìm kiếm company bằng invite code**

```typescript
// Request
{
  param: {
    code: string;  // Invite code
  }
}

// Response
{
  code: number;  // 200 = success
  data: CompanySearchItem[];
  msg: string;
}

// Usage
const result = await WKApp.apiClient.get('/member/company/search/code', {
  param: { code: 'ABC123' }
});
```

#### POST `/searchByCode`
**Kiểm tra SMS verification requirement**

```typescript
// Request
{
  invite_code: string;
}

// Response
{
  status: number;  // 200 = success
  data: string;    // "0" = SMS off, "1" = SMS on
}
```

#### POST `/member/company/join`
**Join một company**

```typescript
// Request
{
  invite_code: string;
}

// Response
{
  // Success response
}
```

#### POST `/member/company/switch`
**Chuyển đổi sang company khác**

```typescript
// Request
{
  invite_code: string;
}

// Response (SwitchCompanyRoot)
{
  app_id: string;
  avatar: string;
  category: string;
  chat_pwd: string;
  im_api_host: string;        // Enterprise API host ⚠️
  im_company_name: string;
  im_token: string;           // Enterprise token ⚠️
  im_uid: string;
  internal_user: number;
  invite_code: string;
  is_create_group: number;
  lock_after_minute: number;
  lock_screen_pwd: string;
  msg_expire_second: number;
  name: string;
  phone: string;
  rsa_public_key: string;
  setting: {
    device_lock: number;
    msg_show_detail: number;
    mute_of_app: number;
    new_msg_notice: number;
    offline_protection: number;
    search_by_phone: number;
    search_by_short: number;
    shock_on: number;
    voice_on: number;
  };
  sex: number;
  short_no: string;
  short_status: number;
  token: string;              // Gateway token (stays same)
  turn_password: string;
  turn_url_address: string;
  turn_user_name: string;
  uid: string;
  username: string;
  zone: string;
}

// Usage
const switchResult = await WKApp.apiClient.post('/member/company/switch', {
  invite_code: companyCode
});

// Update tokens after switch
StorageService.shared.setEnterpriseToken(switchResult.im_token);
StorageService.shared.setEnterpriseApiHost(switchResult.im_api_host);
```

---

### 5.3 User APIs (Enterprise)

#### GET `/users/{uid}/im`
**Lấy thông tin IM của user**

```typescript
// Response
{
  tcp_addr: string;   // TCP address
  ws_addr: string;    // WebSocket address
  wss_addr: string;   // Secure WebSocket address
}

// Usage
const imInfo = await WKApp.apiClient.get(`users/${uid}/im`);
```

#### GET `/user/search`
**Tìm kiếm user**

```typescript
// Request
{
  param: {
    keyword: string;
  }
}

// Response
// Array of user objects
```

#### GET `/user/qrcode`
**Lấy QR code của user hiện tại**

```typescript
// Response
{
  qrcode: string;  // Base64 or URL
}
```

#### PUT `/users/{uid}/setting`
**Cập nhật cài đặt user**

```typescript
// Request
{
  mute: number;     // 0 or 1
  top: number;      // 0 or 1
  // ... other settings
}
```

---

### 5.4 Group APIs (Enterprise)

#### POST `/group/create`
**Tạo group mới**

```typescript
// Request
{
  members: string[];  // Array of UIDs
}

// Response
{
  group_no: string;   // Group ID
  // ... group info
}
```

#### GET `/group/my`
**Lấy danh sách groups của user**

```typescript
// Request
{
  param: {
    limit: number;  // e.g., 100000
  }
}

// Response
ChannelInfo[] {
  group_no: string;
  name: string;
  logo: string;
  mute: number;
  top: number;
  // ... other fields
}
```

#### GET `/groups/{groupID}/members`
**Lấy danh sách members của group**

```typescript
// Request
{
  param: {
    keyword?: string;  // Search keyword
    limit?: number;
    page?: number;
  }
}

// Response
Subscriber[] {
  uid: string;
  name: string;
  remark: string;
  role: number;      // GroupRole
  version: string;
  is_deleted: number;
  status: number;
  // ... orgData
}
```

#### POST `/groups/{groupID}/members`
**Thêm members vào group**

```typescript
// Request
{
  members: string[];  // UIDs to add
}
```

#### DELETE `/groups/{groupID}/members`
**Xóa members khỏi group**

```typescript
// Request (data)
{
  members: string[];  // UIDs to remove
}
```

#### POST `/groups/{groupID}/exit`
**Rời khỏi group**

```typescript
// No request body needed
```

#### POST `/groups/{groupID}/transfer/{toUID}`
**Chuyển quyền owner group**

```typescript
// No request body needed
```

#### PUT `/groups/{groupID}`
**Cập nhật thông tin group**

```typescript
// Request
{
  name?: string;
  notice?: string;
  // ... other fields
}
```

#### PUT `/groups/{groupID}/setting`
**Cập nhật setting của group**

```typescript
// Request
{
  mute: number;
  top: number;
  // ... other settings
}
```

#### GET `/groups/{groupID}/qrcode`
**Lấy QR code của group**

```typescript
// Response (ChannelQrcodeResp)
{
  qrcode: string;
}
```

#### POST `/groups/{groupID}/managers`
**Thêm managers vào group**

```typescript
// Request
string[]  // Array of UIDs
```

#### DELETE `/groups/{groupID}/managers`
**Xóa managers khỏi group**

```typescript
// Request (data)
string[]  // Array of UIDs
```

#### POST `/groups/{groupID}/blacklist/add`
**Thêm users vào blacklist**

```typescript
// Request
{
  uids: string[];
}
```

#### POST `/groups/{groupID}/blacklist/remove`
**Xóa users khỏi blacklist**

```typescript
// Request
{
  uids: string[];
}
```

---

### 5.5 Friend APIs (Enterprise)

#### GET `/friend/sync`
**Đồng bộ danh sách bạn bè**

```typescript
// Request
{
  param: {
    version: string;  // Last sync version
  }
}

// Response
Contacts[] {
  uid: string;
  name: string;
  mute: boolean;
  top: boolean;
  sex: number;
  online: boolean;
  receipt: boolean;
  robot: boolean;
  lastOffline: number;
  category: string;
  follow: number;
  remark: string;
  chatPwdOn: boolean;
  status: ContactsStatus;
  shortNo: string;
  sourceDesc: string;
  vercode: string;
  screenshot: boolean;
  revokeRemind: boolean;
  beBlacklist: boolean;
  beDeleted: boolean;
  version: string;
  avatar: string;
}
```

#### POST `/friend/apply`
**Gửi lời mời kết bạn**

```typescript
// Request
{
  to_uid: string;
  remark: string;
  vercode: string;  // Verification code
}
```

#### POST `/friend/sure`
**Chấp nhận lời mời kết bạn**

```typescript
// Request
{
  token: string;  // Friend request token
}
```

#### DELETE `/friends/{uid}`
**Xóa bạn bè**

```typescript
// No request body
```

#### PUT `/friend/remark`
**Cập nhật ghi chú của bạn**

```typescript
// Request
{
  uid: string;
  remark: string;
}
```

---

### 5.6 Message APIs (Enterprise)

#### POST `/message/channel/sync`
**Đồng bộ messages của channel**

```typescript
// Request
{
  channel_id: string;
  channel_type: number;
  start_message_seq: number;
  end_message_seq: number;
  limit: number;
  pull_mode: number;  // 0: down, 1: up
}

// Response
Message[] {
  // Message objects
}
```

#### POST `/message/extra/sync`
**Đồng bộ message extras (reactions, edits, etc.)**

```typescript
// Request
{
  channel_id: string;
  channel_type: number;
  version: number;
  limit: number;
}

// Response
MessageExtra[]
```

#### POST `/message/readed`
**Đánh dấu messages đã đọc**

```typescript
// Request
{
  channel_id: string;
  channel_type: number;
  message_seq: number;
}
```

#### POST `/message/offset`
**Gửi offset position (for sync)**

```typescript
// Request
{
  channel_id: string;
  channel_type: number;
  message_seq: number;
}
```

#### DELETE `/message`
**Xóa messages**

```typescript
// Request (data)
{
  channel_id: string;
  channel_type: number;
  message_ids: string[];
}
```

#### POST `/message/revoke`
**Thu hồi message**

```typescript
// Request
{
  channel_id: string;
  channel_type: number;
  message_id: string;
  message_seq: number;
}
```

#### POST `/message/edit`
**Chỉnh sửa message**

```typescript
// Request
{
  message_id: string;
  message_seq: number;
  channel_id: string;
  channel_type: number;
  content: string;  // New content (JSON string)
}
```

---

### 5.7 Conversation APIs (Enterprise)

#### POST `/conversation/sync`
**Đồng bộ danh sách conversations**

```typescript
// Request
{
  version: number;
  limit: number;
}

// Response
Conversation[] {
  channel_id: string;
  channel_type: number;
  unread: number;
  timestamp: number;
  last_message: Message;
  // ...
}
```

#### POST `/conversation/extra/sync`
**Đồng bộ conversation extras**

```typescript
// Request
{
  version: number;
  limit: number;
}

// Response
ConversationExtra[]
```

#### POST `/conversations/{channelID}/{channelType}/extra`
**Cập nhật conversation extra**

```typescript
// Request
{
  browse_to: number;
  keep_message_seq: number;
  keep_offset_y: number;
  draft: string;
}
```

#### DELETE `/conversation`
**Xóa conversation**

```typescript
// Request
{
  param: {
    channel_id: string;
    channel_type: number;
  }
}
```

#### PUT `/coversation/clearUnread`
**Xóa unread count**

```typescript
// Request
{
  channel_id: string;
  channel_type: number;
}
```

---

### 5.8 File APIs (Enterprise)

#### GET `/file/upload`
**Lấy URL để upload file**

```typescript
// Request
{
  param: {
    path: string;  // e.g., "/{uid}/filename.jpg"
    type: string;  // e.g., "chat"
  }
}

// Response
{
  url: string;  // Upload URL
}

// Usage Flow:
// 1. Get upload URL
const uploadURL = await WKApp.apiClient.get(
  `file/upload?path=${path}&type=chat`
);

// 2. Upload file to URL (multipart/form-data)
const formData = new FormData();
formData.append('file', file);
await axios.post(uploadURL.url, formData, {
  headers: { 'Content-Type': 'multipart/form-data' }
});
```

---

### 5.9 Favorite APIs (Enterprise)

#### GET `/favorite/my`
**Lấy danh sách favorites**

```typescript
// Request
{
  param: {
    page_index: number;
    page_size: number;
  }
}

// Response
// Array of favorite items
```

#### POST `/favorites`
**Thêm vào favorites**

```typescript
// Request
{
  type: number;          // MessageContentType
  unique_key: string;    // Message ID
  author_name: string;
  author_uid: string;
  payload: {
    content: string;
  };
}
```

#### DELETE `/favorites/{id}`
**Xóa khỏi favorites**

```typescript
// No request body
```

---

### 5.10 Sticker/Emoji APIs (Enterprise)

#### GET `/sticker/user/category`
**Lấy danh mục sticker của user**

```typescript
// Response
// Array of sticker categories
```

#### GET `/sticker/user/sticker`
**Lấy stickers theo category**

```typescript
// Request
{
  param: {
    category: string;
  }
}

// Response
// Array of stickers
```

---

### 5.11 Blacklist APIs (Enterprise)

#### POST `/user/blacklist/{uid}`
**Thêm user vào blacklist**

```typescript
// No request body
```

#### DELETE `/user/blacklist/{uid}`
**Xóa user khỏi blacklist**

```typescript
// No request body
```

---

### 5.12 Captcha APIs

#### GET `/captcha/generate`
**Tạo captcha mới**

```typescript
// Response (CaptchaEntity)
{
  captcha_id: string;
  captcha_image: string;  // Base64 image
  bg_image: string;       // Base64 background
  thumb_image: string;    // Base64 thumb
  thumb_x: number;
  thumb_y: number;
  thumb_width: number;
  thumb_height: number;
}

// Usage
const captcha = await CaptchaService.shared().generate();
```

#### POST `/captcha/verify`
**Xác minh captcha**

```typescript
// Request (CaptchaRequestEntity)
{
  captcha_id: string;
  x: number;  // Slider position
  y: number;
}

// Response
{
  success: boolean;
}
```

---

### 5.13 Common Config APIs (Enterprise)

#### GET `/common/appconfig`
**Lấy cấu hình app**

```typescript
// Response
{
  revoke_second: number;  // Time limit for message revocation
  // ... other configs
}

// Usage
await WKApp.remoteConfig.requestConfig();
```

---

### 5.14 Reminder APIs (Enterprise)

#### POST `/message/reminder/sync`
**Đồng bộ reminders**

```typescript
// Request
{
  version: number;
  limit: number;
}

// Response
// Array of reminder objects
```

#### POST `/message/reminder/done`
**Đánh dấu reminders hoàn thành**

```typescript
// Request
string[]  // Array of reminder IDs
```

---

## 6. Data Source Interfaces

### 6.1 ICommonDataSource

**File**: `packages/tsdaodaobase/src/Service/DataSource/DataSource.ts`

```typescript
export interface ICommonDataSource {
  // IM Connection
  imConnectAddr(): Promise<string>;
  imConnectAddrs(): Promise<CompanySubscribe[]>;
  getImAddresses(uid: string): Promise<{
    tcp_addr: string;
    ws_addr: string;
    wss_addr: string;
  }>;

  // Contacts
  contactsSync(version: string): Promise<Contacts[]>;
  searchFriends(keyword?: string): Promise<ChannelInfo[]>;
  deleteFriend(uid: string): Promise<void>;
  userRemark(uid: string, remark: string): Promise<void>;
  blacklistAdd(uid: string): Promise<void>;
  blacklistRemove(uid: string): Promise<void>;

  // Friends
  friendSure(token: string): Promise<void>;
  friendApply(req: {
    uid: string;
    remark: string;
    vercode: string;
  }): Promise<void>;

  // Search
  searchUser(keyword: string): Promise<any>;
  searchCompany(keyword: string): Promise<CompanySubscribe[]>;
  searchCompanyByCode(code: string): Promise<CompanySearchByCodeRoot>;
  searchByCode(inviteCode: string): Promise<SearchByCodeRoot>;

  // Company
  connectToCompany(companyCode: string): Promise<any>;
  switchCompany(inviteCode: string): Promise<SwitchCompanyRoot>;

  // Misc
  qrcodeMy(): Promise<any>;
  getImageURL(path: string, opts?: { width: number; height: number }): string;
  getFileURL(path: string): string;

  // Stickers
  userStickerCategory(): Promise<any>;
  getStickers(category: string): Promise<any>;

  // Favorites
  getFavoritesAll(): Promise<any>;
  favorities(message: Message): Promise<void>;
  favoritiesDelete(id: string): Promise<void>;
}
```

### 6.2 IChannelDataSource

```typescript
export interface IChannelDataSource {
  // Channel Management
  updateField(channel: Channel, field: string, value: string): Promise<void>;
  qrcode(channel: Channel): Promise<ChannelQrcodeResp>;
  exitChannel(channel: Channel): Promise<void>;
  channelTransferOwner(channel: Channel, toUID: string): Promise<void>;
  createChannel(uids: string[]): Promise<any>;
  groupSaveList(): Promise<ChannelInfo[]>;

  // Subscribers
  subscribers(channel: Channel, req: {
    keyword?: string;
    limit?: number;
    page?: number;
  }): Promise<Subscriber[]>;
  removeSubscribers(channel: Channel, uids: string[]): Promise<void>;
  addSubscribers(channel: Channel, uids: string[]): Promise<void>;
  subscriberAttrUpdate(
    channel: Channel,
    subscriberUID: string,
    attr: any
  ): Promise<any>;

  // Managers
  managerAdd(channel: Channel, uids: string[]): Promise<void>;
  managerRemove(channel: Channel, uids: string[]): Promise<void>;

  // Blacklist
  blacklistAdd(channel: Channel, uids: string[]): Promise<void>;
  blacklistRemove(channel: Channel, uids: string[]): Promise<void>;

  // Settings
  updateSetting(setting: any, channel: Channel): Promise<void>;

  // File Upload
  uploadImage(file: File): Promise<string>;

  // Conversation Extra
  conversationExtraUpdate(conversationExtra: ConversationExtra): Promise<void>;
}
```

### 6.3 IConversationProvider

```typescript
export interface IConversationProvider {
  // Message Sync
  syncMessages(
    channel: Channel,
    opts?: SyncMessageOptions
  ): Promise<Array<Message>>;
  
  syncMessageExtras(
    channel: Channel,
    version: number,
    limit: number
  ): Promise<MessageExtra[]>;

  // Message Operations
  revokeMessage(message: Message): Promise<void>;
  editMessage(
    messageID: String,
    messageSeq: number,
    channelID: String,
    channelType: number,
    content: String
  ): Promise<void>;
  deleteMessages(messages: Message[]): Promise<void>;

  // Conversation Operations
  markConversationUnread(channel: Channel, unread: number): Promise<void>;
  deleteConversation(channel: Channel): Promise<void>;
  clearConversationMessages(conversation: Conversation): Promise<void>;
}
```

---

## 7. Authentication & Security

### 7.1 Encryption System

**File**: `packages/tsdaodaobase/src/Utils/crypto.ts`

Hệ thống hỗ trợ **mã hóa request/response**:

```typescript
// Enable/disable encryption
export const ENCRYPTION_ENABLED = true;

// Functions
export function encryptString(plainText: string): string;
export function decryptToString(encryptedText: string): string;
export function toQueryString(obj: any): string;
export function encodeForUrl(data: string): string;
```

**Request Encryption Flow**:

```
1. GET requests: Encrypt params → URL query string
2. POST/PUT/DELETE:
   - multipart/form-data: Encrypt text fields, keep files
   - application/x-www-form-urlencoded: Encrypt entire body
   - application/json: Encrypt entire JSON
```

**Response Decryption**:

```
If response.data.data is encrypted string:
  → Decrypt → Parse JSON → Return
```

### 7.2 Token Lifecycle

```typescript
// 1. Login → Receive Gateway Token
const loginResp = await WKApp.apiClient.post('/login', {...});
sessionStorage.setItem('gateway-token', loginResp.token);

// 2. Switch Company → Receive Enterprise Token
const switchResp = await WKApp.apiClient.post('/member/company/switch', {...});
StorageService.shared.setEnterpriseToken(switchResp.im_token);
StorageService.shared.setEnterpriseApiHost(switchResp.im_api_host);

// 3. API calls automatically use appropriate token
// (Handled by axios interceptor)

// 4. Logout → Clear tokens
sessionStorage.removeItem('gateway-token');
sessionStorage.removeItem('gateway-uid');
StorageService.shared.removeItem('enterprise-token');
```

### 7.3 401 Handling

```typescript
// Axios response interceptor
axios.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      // Clear enterprise info
      sessionStorage.removeItem('selected-enterprise-info');
      
      // Trigger logout callback
      if (apiClient.logoutCallback) {
        apiClient.logoutCallback();
      }
    }
    return Promise.reject(error);
  }
);
```

---

## 8. Module System

### 8.1 Module Registration

**File**: `packages/tsdaodaobase/src/Service/Module.ts`

```typescript
export interface IModule {
  moduleID(): string;
  init(): void;
}

export class ModuleManager {
  private modules: IModule[] = [];

  register(module: IModule) {
    this.modules.push(module);
  }

  init() {
    this.modules.forEach(m => m.init());
  }
}
```

### 8.2 Endpoint System

```typescript
export class Endpoint {
  constructor(
    public id: string,
    public handler?: (param: any) => any,
    public config?: {
      category?: string;
      sort?: number;
    }
  ) {}
}

export class EndpointManager {
  public static shared = new EndpointManager();
  
  register(endpoint: Endpoint): void;
  get(sid: string): Endpoint | undefined;
  getWithCategory(category: string): Endpoint[] | undefined;
  invoke(sid: string, param?: any): any;
  invokes<T>(category: string, param?: any): T[];
  
  setMethod(
    sid: string,
    handler: (param: any) => any,
    config?: { category?: string; sort?: number }
  ): void;
  
  removeMethod(sid: string): void;
}
```

### 8.3 Common Endpoint IDs

**File**: `packages/tsdaodaobase/src/Service/Const.ts`

```typescript
export class EndpointID {
  static showConversation = 'showConversation';
  static avatarChannel = 'avatarChannel';
  static avatarUser = 'avatarUser';
  static settingMore = 'settingMore';
  static channelSettingMore = 'channelSettingMore';
  // ... more endpoints
}

export class EndpointCategory {
  static contactsHeader = 'contactsHeader';
  static messageContent = 'messageContent';
  static setting = 'setting';
  // ... more categories
}
```

---

## 9. Error Handling

### 9.1 HTTP Error Codes

```typescript
switch (error.response?.status) {
  case 400:
    msg = error.response.data.msg;
    break;
  case 401:
    msg = 'Token expired or invalid, please login again';
    // Clear credentials and logout
    break;
  case 404:
    msg = '请求地址没有找到（404）';
    break;
  default:
    msg = '未知错误';
}
```

### 9.2 Network Error Handling

```typescript
// Check network connectivity
if (!navigator.onLine) {
  Toast.error('网络连接失败，请检查网络设置');
  return;
}

// Axios timeout
axios.defaults.timeout = 30000;  // 30 seconds
```

### 9.3 WebSocket Error Handling

```typescript
// Connection failed
WKSDK.shared().connectManager.addConnectStatusListener((status) => {
  switch (status) {
    case ConnectStatus.ConnectFail:
      Toast.error('连接失败，请检查网络');
      break;
    case ConnectStatus.Kicked:
      Toast.error('您的账号在其他设备登录');
      // Force logout
      break;
    case ConnectStatus.NoNetwork:
      Toast.warning('网络连接已断开');
      break;
  }
});
```

---

## 10. Best Practices

### 10.1 API Call Patterns

✅ **DO**:

```typescript
// Use try-catch for error handling
try {
  const result = await WKApp.apiClient.get('user/info');
  // Handle success
} catch (error) {
  // Handle error
  Toast.error('Failed to load user info');
}

// Use RequestConfig for typed responses
const groups = await WKApp.apiClient.get<ChannelInfo[]>('group/my', {
  param: { limit: 100 },
  resp: () => new ChannelInfoResp()
});
```

❌ **DON'T**:

```typescript
// Don't ignore errors
WKApp.apiClient.get('user/info');  // No error handling

// Don't hardcode tokens
axios.defaults.headers.common['token'] = 'hardcoded-token';
```

### 10.2 WebSocket Connection

✅ **DO**:

```typescript
// Check connection status before sending
if (WKSDK.shared().connectManager.status === ConnectStatus.Connected) {
  WKSDK.shared().channelManager.sendMessage(message);
} else {
  Toast.warning('Connection lost, reconnecting...');
}

// Use WKSDKManager for multi-account
const sdk = WKApp.wksdkManager.getCurrentSDK();
sdk.channelManager.sendMessage(message);
```

❌ **DON'T**:

```typescript
// Don't assume connection is always ready
WKSDK.shared().channelManager.sendMessage(message);  // May fail

// Don't create multiple WKSDK instances manually
const sdk1 = new WKSDK();
const sdk2 = new WKSDK();  // Wrong!
```

### 10.3 Token Management

✅ **DO**:

```typescript
// Use StorageService for persistence
StorageService.shared.setEnterpriseToken(token);
const token = StorageService.shared.getEnterpriseToken();

// Check token existence before API calls
if (!StorageService.shared.getEnterpriseToken()) {
  // Redirect to login
}
```

❌ **DON'T**:

```typescript
// Don't store tokens in plain variables
let myToken = 'abc123';  // Lost on page refresh

// Don't mix gateway and enterprise tokens
sessionStorage.setItem('token', someToken);  // Ambiguous
```

### 10.4 Data Source Usage

✅ **DO**:

```typescript
// Use DataSource interfaces
const friends = await WKApp.dataSource.commonDataSource.searchFriends();
const groups = await WKApp.dataSource.channelDataSource.groupSaveList();

// Type-safe results
const companies: CompanySubscribe[] = 
  await WKApp.dataSource.commonDataSource.imConnectAddrs();
```

❌ **DON'T**:

```typescript
// Don't bypass DataSource
const result = await axios.get('https://api.myim.dev/v1/friend/sync');
```

### 10.5 Module Development

✅ **DO**:

```typescript
// Implement IModule interface
export default class MyModule implements IModule {
  moduleID(): string {
    return 'my-module';
  }

  init(): void {
    // Register endpoints
    EndpointManager.shared.setMethod(
      'my-endpoint',
      (param) => this.handleEndpoint(param),
      { category: 'my-category', sort: 10 }
    );
  }
}

// Register module in WKApp
WKApp.shared.registerModule(new MyModule());
```

### 10.6 Error Messages

✅ **DO**:

```typescript
// User-friendly messages
Toast.error('无法加载消息，请稍后重试');
Toast.warning('网络连接不稳定');

// Log technical details
console.error('API call failed:', error);
```

❌ **DON'T**:

```typescript
// Don't show technical errors to users
Toast.error(JSON.stringify(error));  // Confusing!
Toast.error(error.stack);  // Too technical
```

---

## 11. Appendix

### 11.1 Useful Resources

- **WuKongIM SDK Documentation**: [GitHub](https://github.com/WuKongIM/WuKongIMJSSDK)
- **Semi Design**: [semi.design](https://semi.design/)
- **Axios Documentation**: [axios-http.com](https://axios-http.com/)

### 11.2 Environment Variables

```bash
# .env
NODE_ENV=development
REACT_APP_API_URL=https://api.myim.dev/v1/
PORT=80
TAG=2025-10-24-2200
```

### 11.3 Storage Keys

**sessionStorage**:
```
- gateway-token
- gateway-uid
- gateway-host
- gateway-name
- selected-enterprise-info
```

**localStorage** (via StorageService):
```
- enterprise-token
- enterprise-api-host
- im-token
- im-api-host
- selected-api-url
- selected-ws-url
- user-avatar
```

### 11.4 Message Content Types

```typescript
enum MessageContentType {
  text = 1,
  image = 2,
  gif = 3,
  voice = 4,
  video = 5,
  location = 6,
  card = 7,
  file = 8,
  revoke = 10,
  // ... more types
}
```

### 11.5 Channel Types

```typescript
const ChannelTypePerson = 1;  // 1-on-1 chat
const ChannelTypeGroup = 2;   // Group chat
```

### 11.6 Group Roles

```typescript
enum GroupRole {
  normal = 0,      // Normal member
  manager = 1,     // Manager
  owner = 2,       // Owner
}
```

---

## 12. Flow Diagrams

### 12.1 Login Flow

```mermaid
sequenceDiagram
    participant User
    participant UI
    participant APIClient
    participant Gateway
    participant Enterprise

    User->>UI: Enter credentials
    UI->>APIClient: POST /login
    APIClient->>Gateway: Login request
    Gateway-->>APIClient: Gateway token + user info
    APIClient-->>UI: Login success
    
    UI->>APIClient: GET /member/companies
    APIClient->>Gateway: Get companies
    Gateway-->>APIClient: Company list
    
    User->>UI: Select company
    UI->>APIClient: POST /member/company/switch
    APIClient->>Gateway: Switch company
    Gateway-->>APIClient: Enterprise token + config
    
    UI->>APIClient: Update tokens
    APIClient->>APIClient: Set enterprise token
    
    UI->>WKSDKManager: Initialize WebSocket
    WKSDKManager->>IM Server: Connect
    IM Server-->>WKSDKManager: Connected
    
    UI->>User: Ready to use
```

### 12.2 Message Send Flow

```mermaid
sequenceDiagram
    participant User
    participant UI
    participant WKSDK
    participant IM Server
    participant Recipient

    User->>UI: Type message
    UI->>WKSDK: Send message
    
    alt Connected
        WKSDK->>IM Server: WebSocket send
        IM Server-->>WKSDK: ACK
        WKSDK-->>UI: Message sent
        IM Server->>Recipient: Deliver message
    else Not connected
        WKSDK->>WKSDK: Queue message
        WKSDK-->>UI: Queued (will retry)
    end
```

### 12.3 Multi-Tenant Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      Client Application                      │
└─────────────────────────────────────────────────────────────┘
                              │
                              ├─────────────┬─────────────┐
                              ▼             ▼             ▼
                    ┌─────────────┐  ┌──────────┐  ┌──────────┐
                    │   Gateway   │  │Enterprise│  │    IM    │
                    │     API     │  │   API    │  │WebSocket │
                    │  (Auth)     │  │(Business)│  │(Messages)│
                    └─────────────┘  └──────────┘  └──────────┘
                          │               │              │
                          │        ┌──────┴──────┐      │
                          │        ▼             ▼      │
                          │   ┌─────────┐   ┌─────────┐│
                          │   │Company A│   │Company B││
                          │   │   DB    │   │   DB    ││
                          │   └─────────┘   └─────────┘│
                          │                             │
                          └─────────────────────────────┘
                                   Shared Gateway DB
```

---

## 📝 Changelog

**Version 1.0.0** - 2025-10-30
- Initial documentation
- Complete API endpoints coverage
- Architecture diagrams
- WebSocket connection guide
- Security and encryption details

---

## 👥 Contributors

Generated by: GitHub Copilot
Reviewed by: Development Team

---

## 📄 License

Internal documentation - Proprietary

---

**END OF DOCUMENTATION**
