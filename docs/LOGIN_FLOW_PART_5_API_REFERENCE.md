# Phần 5: API Reference - Complete List

[← Phần 4: Company Management](./LOGIN_FLOW_PART_4_COMPANY_MANAGEMENT.md) | [Mục lục](./LOGIN_FLOW_DOCUMENTATION.md) | [Phần 6: State Management →](./LOGIN_FLOW_PART_6_STATE_STORAGE.md)

---

## 📋 Mục lục Phần 5

- [Gateway APIs](#gateway-apis)
- [Enterprise APIs](#enterprise-apis)
- [Common Data Models](#common-data-models)
- [Error Handling](#error-handling)

---

## Gateway APIs

> **Base URL:** `{gateway_host}/v1/`  
> **Authentication:** Gateway Token (except public endpoints)  
> **Content-Type:** `application/json` (encrypted if enabled)

### 1. Search By Code (Public)

**Purpose:** Xác thực invite code và kiểm tra SMS verification status

```typescript
POST /searchByCode

// Request
interface SearchByCodeRequest {
  invite_code: string;    // Invite code cần verify
}

// Response
interface SearchByCodeResponse {
  status: number;         // 200 = success, other = error
  data: string;           // "0" = SMS off, "1" = SMS on
}
```

**Field Explanations:**
- Request:
  - `invite_code` - Mã mời từ user nhập, dùng để verify trước khi đăng ký
- Response:
  - `status` - HTTP status code
  - `data` - SMS verification flag:
    - `"0"` = Company không yêu cầu SMS verification khi đăng ký
    - `"1"` = Company bắt buộc SMS verification

---

### 2. Generate Captcha (Public)

**Purpose:** Tạo slider captcha cho verification

```typescript
GET /captcha/generate

// No request parameters

// Response
interface CaptchaResponse {
  session_id: string;     // Unique session ID cho captcha này
  captcha_type: string;   // Type: "slide" hoặc "click"
  image: string;          // Base64 encoded background image
  thumb: string;          // Base64 encoded slider thumb (nếu type=slide)
  expires_at: number;     // Timestamp (ms) khi captcha hết hạn
}
```

**Field Explanations:**
- `session_id` - UUID của captcha session, cần gửi lại khi verify
- `captcha_type` - Loại captcha:
  - `"slide"` - Kéo slider để khớp hình (phổ biến nhất)
  - `"click"` - Click vào vị trí đúng trên hình
- `image` - Background image, format: `data:image/png;base64,{data}`
- `thumb` - Slider thumb image (chỉ có khi type=slide)
- `expires_at` - Timestamp expiry, thường là 5 phút sau khi generate

**Captcha Verification Request Format:**
```typescript
interface CaptchaRequest {
  session_id: string;     // Từ generate response
  type: string;           // "slide" hoặc "click"
  x: number;              // X coordinate (slider position hoặc click position)
  y: number;              // Y coordinate (thường là 0 cho slide)
}
```

---

### 3. Send Register SMS (Public)

**Purpose:** Gửi SMS verification code cho đăng ký

```typescript
POST /member/sms/registercode

// Request
interface RegisterSMSRequest {
  phone: string;          // Số điện thoại (không có mã vùng)
  zone: string;           // Mã vùng (VD: "0086" cho China)
  app_name: string;       // Tên app hiển thị trong SMS
  captcha: {
    session_id: string;   // Từ captcha generate
    type: string;         // "slide" hoặc "click"
    x: number;            // Slider position
    y: number;            // Y coordinate
  };
}

// Response
interface RegisterSMSResponse {
  exist: number;          // 0 = chưa tồn tại, 1 = đã registered
  // Nếu exist = 0, SMS được gửi thành công
  // Nếu exist = 1, không gửi SMS, return error
}
```

**Field Explanations:**
- Request:
  - `phone` - Số điện thoại pure (VD: "13800138000"), không bao gồm zone
  - `zone` - Mã vùng quốc gia (VD: "0086", "0084")
  - `app_name` - Tên app, hiển thị trong nội dung SMS
  - `captcha` - Object verify captcha, bắt buộc để chống spam
- Response:
  - `exist`:
    - `0` = Phone chưa được đăng ký, SMS đã gửi thành công
    - `1` = Phone đã tồn tại trong hệ thống, không cho phép đăng ký lại

---

### 4. Register (Public)

**Purpose:** Đăng ký tài khoản mới

```typescript
POST /register

// Request
interface RegisterRequest {
  name: string;           // Tên hiển thị của user
  zone: string;           // Mã vùng (VD: "0086")
  phone: string;          // Số điện thoại
  code: string;           // SMS verification code (6 số)
  password: string;       // Password (tối thiểu 6 ký tự)
  invite_code?: string;   // Optional: Company invite code
  flag: number;           // Device type: 0=app, 1=mobile, 2=pc
  device: {
    device_id: string;    // Unique device ID (UUID)
    device_name: string;  // Device name (VD: "Chrome", "iPhone 13")
    device_model: string; // Device model (VD: "MacOS", "iOS 15.0")
  };
}

// Response
interface RegisterResponse {
  uid: string;            // User ID
  token: string;          // Gateway token
  name: string;           // User name
  short_no: string;       // Short number (user ID ngắn)
  app_id: string;         // App ID
  sex: number;            // 0=female, 1=male, 2=not specified
  // ... other user fields
}
```

**Field Explanations:**
- Request:
  - `name` - Tên hiển thị, 2-20 ký tự
  - `zone` + `phone` - Số điện thoại đầy đủ
  - `code` - SMS code 6 số nhận được từ API `/member/sms/registercode`
  - `password` - Mật khẩu, minimum 6 characters, recommend 8+
  - `invite_code` - Optional, nếu có sẽ tự động join company
  - `flag` - Device type để track platform:
    - `0` = Mobile app (iOS/Android app)
    - `1` = Mobile web browser
    - `2` = Desktop (PC/Mac app hoặc web)
  - `device` - Device info để track và manage sessions
- Response:
  - Trả về user info và gateway token
  - Token này dùng cho các Gateway APIs
  - **Lưu ý:** Sau register thành công, user có thể login ngay với phone/password

---

### 5. Login with Password

**Purpose:** Đăng nhập bằng phone + password

```typescript
POST /login

// Request
interface LoginRequest {
  username: string;       // Format: "{zone}{phone}" (VD: "008613800138000")
  password: string;       // User password
  flag: number;           // Device type: 0=app, 1=mobile, 2=pc
  device: {
    device_id: string;    // Unique device ID
    device_name: string;  // Device name
    device_model: string; // Device model
  };
  app_id: string;         // Same as device.device_id
  captcha: {
    session_id: string;   // Captcha session
    type: string;         // Captcha type
    x: number;            // Slider position
    y: number;            // Y coordinate
  };
}

// Response
interface LoginResponse {
  uid: string;            // User ID
  token: string;          // Gateway token
  name: string;           // User name
  short_no: string;       // Short number
  app_id: string;         // App ID
  sex: number;            // Gender
  status?: number;        // If error: 400, 401, etc.
  msg?: string;           // Error message if failed
}
```

**Field Explanations:**
- Request:
  - `username` - **Critical format:** Zone + phone concatenated (VD: "008613800138000" = +86 138-0013-8000)
  - `password` - User's password
  - `flag` - Same as register
  - `device` - Device info for session tracking
  - `app_id` - Duplicate of device_id (legacy requirement)
  - `captcha` - Bắt buộc để verify user không phải bot
- Response:
  - Success: `status` không có hoặc = 200, có `uid` và `token`
  - Error: `status` = 400/401/etc., có `msg` mô tả lỗi

---

### 6. Get Login UUID (QR - Public)

**Purpose:** Tạo QR code session cho QR login

```typescript
GET /member/loginuuid

// Request (Query params)
interface LoginUUIDRequest {
  device_id: string;      // Unique device ID
  device_name: string;    // Device name
  device_model: string;   // Device model
}

// Response
interface LoginUUIDResponse {
  uuid: string;           // Unique session ID
  qrcode: string;         // QR code data (URL hoặc plain text)
}
```

**Field Explanations:**
- Request:
  - `device_id`, `device_name`, `device_model` - Device info của web client đang yêu cầu QR
- Response:
  - `uuid` - Session ID, dùng để poll login status
  - `qrcode` - Data để generate QR code image:
    - Có thể là URL (VD: `https://app.com/qr?uuid=xxx`)
    - Hoặc plain text (VD: `qr://login?uuid=xxx`)
    - Client render thành QR code image bằng library như `qrcode.react`

---

### 7. Poll Login Status (QR - Public)

**Purpose:** Check QR scan status (poll mỗi 10 giây)

```typescript
GET /member/loginstatus

// Request (Query params)
interface LoginStatusRequest {
  uuid: string;           // UUID từ loginuuid response
}

// Response
interface LoginStatusResponse {
  status: string;         // "waitScan" | "scanned" | "authed" | "expired"
  uid?: string;           // User UID (nếu status = "scanned")
  auth_code?: string;     // Auth code (nếu status = "authed")
}
```

**Field Explanations:**
- Request:
  - `uuid` - Session ID để poll
- Response:
  - `status` - QR state:
    - `"waitScan"` - Chưa có ai scan, tiếp tục poll
    - `"scanned"` - User đã scan, hiển thị thông tin user, tiếp tục poll
    - `"authed"` - User đã confirm login trên mobile, proceed với auth_code
    - `"expired"` - QR đã hết hạn (thường 5 phút), cần generate lại
  - `uid` - User ID của người scan (available từ "scanned" trở đi)
  - `auth_code` - One-time code để complete login (chỉ có khi status = "authed")

**Polling Strategy:**
- Poll mỗi 10 giây khi status = "waitScan" hoặc "scanned"
- Stop polling khi status = "authed" hoặc "expired"
- Timeout sau 5 phút, mark as expired

---

### 8. Login with Auth Code (QR - Public)

**Purpose:** Complete QR login với auth code

```typescript
POST /member/login_authcode/{auth_code}

// Request: auth_code in URL path
// No request body

// Response
interface LoginResponse {
  uid: string;            // User ID
  token: string;          // Gateway token
  name: string;           // User name
  short_no: string;       // Short number
  app_id: string;         // App ID
  sex: number;            // Gender
  // ... other user fields
}
```

**Field Explanations:**
- Request:
  - `auth_code` - One-time code từ loginstatus API khi status = "authed"
- Response:
  - Giống với login password response
  - Trả về gateway token để access các Gateway APIs

---

### 9. Get Companies List

**Purpose:** Lấy danh sách companies user đã join

```typescript
GET /member/companies

// No request parameters

// Response
interface CompaniesResponse {
  data: CompanySubscribe[];
}

interface CompanySubscribe {
  company_id: number;          // Unique company ID
  code: string;                // Company code (invite code)
  company_name: string;        // Company name
  logo: string;                // Logo URL
  industry_type: string;       // Industry category
  scale: string;               // Company scale
  registration_time: string;   // ISO date
  api_host: string;            // Enterprise API base URL
  websocket_host: string;      // WebSocket (deprecated)
  join_status: number;         // 0=not joined, 1=joined
  auth_level: string;          // Auth level required
  auth_name: string;           // Auth name
  media_switch: number;        // 0=off, 1=on
}
```

**Field Explanations:**
- Response `data` array chứa:
  - Companies user đã join (`join_status = 1`)
  - Companies user có thể join (nếu có invite code)
- Các field quan trọng:
  - `code` - Dùng để join hoặc switch company
  - `api_host` - **Critical:** Base URL cho enterprise APIs sau khi switch
  - `join_status` - Quyết định UI action (Join button vs Connect button)

---

### 10. Search Company By Code

**Purpose:** Tìm company bằng invite code

```typescript
POST /member/company/search/code

// Request
interface SearchCompanyRequest {
  code: string;           // Invite code to search
}

// Response
interface CompanySearchByCodeRoot {
  code: number;                // 200 = success
  data: CompanySearchItem[];   // Array of matching companies
  msg: string;                 // Message or error
}

// CompanySearchItem có cùng structure với CompanySubscribe
```

**Field Explanations:**
- Request:
  - `code` - Invite code user nhập để tìm company
- Response:
  - `code` - Status code (200 = success, khác = error)
  - `data` - Array companies match với invite code
  - `msg` - Success message hoặc error description

---

### 11. Join Company

**Purpose:** Join một company trước khi switch

```typescript
POST /member/company/join

// Request
interface JoinCompanyRequest {
  invite_code: string;    // Company code to join
}

// Response
interface JoinCompanyResponse {
  code: number;          // 200 = success
  msg?: string;          // Error message if failed
}
```

**Field Explanations:**
- Request:
  - `invite_code` - Company code từ search result hoặc company list
- Response:
  - `code = 200` - Join thành công
  - Sau join, call lại `GET /member/companies` để refresh list

---

### 12. Switch Company

**Purpose:** Switch sang company và nhận enterprise credentials

```typescript
POST /member/company/switch

// Request
interface SwitchCompanyRequest {
  invite_code: string;    // Company code to switch to
}

// Response - See detailed interface in Part 4
interface SwitchCompanyRoot {
  // IM Credentials (CRITICAL)
  im_uid: string;              // Enterprise user ID
  im_token: string;            // Enterprise token
  im_api_host: string;         // Enterprise API host
  im_company_name: string;     // Company name
  
  // User Info
  uid: string;
  username: string;
  name: string;
  phone: string;
  short_no: string;
  avatar: string;
  sex: number;
  
  // Enterprise Config
  token: string;               // Same as im_token
  app_id: string;
  invite_code: string;
  
  // Security
  chat_pwd: string;
  lock_screen_pwd: string;
  lock_after_minute: number;
  rsa_public_key: string;
  
  // Permissions
  internal_user: number;
  is_create_group: number;
  
  // Settings
  msg_expire_second: number;
  turn_url_address: string;
  turn_user_name: string;
  turn_password: string;
  
  // User Settings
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
}
```

**Critical Fields After Switch:**
1. **MUST SAVE** `im_uid`, `im_token`, `im_api_host` - Dùng cho tất cả enterprise operations
2. **MUST UPDATE** API client base URL = `api_host` từ company list (NOT from switch response)
3. **MUST CALL** `/users/{im_uid}/im` để lấy WebSocket addresses
4. **STORE** trong sessionStorage (không persistent cross sessions)

---

## Enterprise APIs

> **Base URL:** `{enterprise_api_host}/v1/` (from company api_host)  
> **Authentication:** Enterprise Token (from switch response)  
> **Content-Type:** `application/json` (encrypted if enabled)

### 1. Get IM Addresses

**Purpose:** Lấy WebSocket addresses để connect IM

```typescript
GET /users/{uid}/im

// Request: uid in URL path (use im_uid from switch)
// No request body

// Response
interface IMAddressResponse {
  tcp_addr: string;      // TCP address (legacy)
  ws_addr: string;       // WebSocket (ws://)
  wss_addr: string;      // Secure WebSocket (wss://) - RECOMMENDED
}
```

**Field Explanations:**
- Request:
  - `uid` - Dùng `im_uid` từ switch response
  - **Must use enterprise token** in Authorization header
  - **Must call on enterprise API host**, NOT gateway host
- Response:
  - `tcp_addr` - TCP connection (format: `host:port`), legacy, rarely used
  - `ws_addr` - WebSocket URL (format: `ws://host:port/path`), for local dev
  - `wss_addr` - **RECOMMENDED** Secure WebSocket (format: `wss://host:port/path`), for production

**Priority:** `wss_addr` > `ws_addr` > `tcp_addr`

**Usage:**
```typescript
// Set WKSDK config
WKSDK.shared().config.uid = im_uid;
WKSDK.shared().config.token = im_token;
WKSDK.shared().config.addr = addresses.wss_addr || addresses.ws_addr;

// Connect
WKSDK.shared().connect();
```

---

## Common Data Models

### Device Info

```typescript
interface DeviceInfo {
  device_id: string;      // UUID của device, persistent across sessions
  device_name: string;    // Browser/App name (VD: "Chrome 120", "Safari 17")
  device_model: string;   // OS/Platform (VD: "MacOS 14.1", "Windows 11")
}
```

**Generation Example:**
```typescript
const deviceId = localStorage.getItem('device_id') || generateUUID();
const deviceName = getBrowserName(); // "Chrome", "Safari", "Firefox"
const deviceModel = getOSInfo();     // "MacOS", "Windows", "Linux"
```

---

### Captcha Models

```typescript
interface CaptchaEntity {
  session_id: string;     // Unique session identifier
  captcha_type: string;   // "slide" | "click"
  image: string;          // Base64 background image
  thumb: string;          // Base64 thumb image (for slide type)
  expires_at: number;     // Expiry timestamp (milliseconds)
}

interface CaptchaRequest {
  session_id: string;     // From CaptchaEntity
  type: string;           // From CaptchaEntity.captcha_type
  x: number;              // X coordinate (slider position or click x)
  y: number;              // Y coordinate (usually 0 for slide)
}
```

---

### User Info

```typescript
interface UserInfo {
  uid: string;            // User unique ID
  token: string;          // Auth token (gateway or enterprise)
  name: string;           // Display name
  short_no: string;       // Short number (6-digit user ID)
  app_id: string;         // Application ID
  sex: number;            // 0=female, 1=male, 2=unspecified
  phone?: string;         // Phone number
  zone?: string;          // Phone zone code
  avatar?: string;        // Avatar URL
}
```

---

### Company Info

```typescript
interface CompanyInfo {
  company_id: number;          // Unique company ID
  code: string;                // Invite code
  company_name: string;        // Display name
  logo: string;                // Logo URL
  industry_type: string;       // Industry
  scale: string;               // Employee scale
  api_host: string;            // Enterprise API base URL
  websocket_host: string;      // WS host (deprecated)
  join_status: number;         // 0=not joined, 1=joined
  auth_level: string;          // Required auth level
  auth_name: string;           // Auth display name
  media_switch: number;        // Media feature flag
  registration_time: string;   // ISO date string
}
```

---

## Error Handling

### Standard Error Response

```typescript
interface ErrorResponse {
  status: number;         // HTTP status code
  code?: number;          // Business error code
  msg: string;            // Error message (localized)
  data?: any;             // Additional error data
}
```

### Common Error Codes

| Status | Code | Message | Meaning |
|--------|------|---------|---------|
| 400 | - | Bad Request | Invalid request format or parameters |
| 401 | - | Unauthorized | Token missing, invalid, or expired |
| 403 | - | Forbidden | User không có permission |
| 404 | - | Not Found | Resource không tồn tại |
| 500 | - | Internal Server Error | Server error |

### Error Handling Strategy

```typescript
try {
  const response = await apiCall();
  
  // Check response status
  if (response.status && response.status >= 400) {
    throw new Error(response.msg || 'Request failed');
  }
  
  // Process success response
  return response;
} catch (error: any) {
  // Handle different error types
  if (error.status === 401) {
    // Token expired - clear auth and redirect to login
    clearAuth();
    redirectToLogin();
  } else if (error.status === 403) {
    // Permission denied
    showError('You do not have permission');
  } else {
    // Generic error
    showError(error.msg || error.message || 'An error occurred');
  }
  
  throw error;
}
```

### Captcha Error Handling

```typescript
// Captcha verification failed
if (error.msg?.includes('验证码') || error.msg?.includes('captcha')) {
  // Refresh captcha and retry
  await refreshCaptcha();
  showError('Captcha verification failed, please try again');
}
```

### Network Error Handling

```typescript
// Network timeout or connection error
if (error.code === 'ECONNABORTED' || error.message === 'Network Error') {
  showError('Network error, please check your connection');
  // Optionally retry
  if (retryCount < maxRetries) {
    await delay(1000);
    return retryRequest();
  }
}
```

---

## Request/Response Encryption

### Encryption Flow

**Enabled by default** - Tất cả requests và responses đều được encrypt/decrypt tự động bởi axios interceptors.

#### Request Encryption

```typescript
// Original request
POST /login
{
  "username": "008613800138000",
  "password": "password123"
}

// Encrypted request
POST /login
{
  "data": "encrypted_base64_string_here"
}
```

#### Response Encryption

```typescript
// Encrypted response from server
{
  "data": "encrypted_base64_string_here"
}

// Decrypted to
{
  "uid": "user123",
  "token": "token456",
  "name": "John Doe"
}
```

### Encryption Configuration

```typescript
// Enable/disable encryption
const ENCRYPTION_ENABLED = true; // Set in config

// Encryption functions (provided by crypto utils)
function encryptString(data: string): string;
function decryptToString(data: string): string;
function toQueryString(obj: any): string;
function encodeForUrl(data: string): string;
```

**Note:** Client không cần implement encryption logic nếu sử dụng provided APIClient class. Encryption được handle tự động.

---

## API Testing Examples

### Test Login Flow

```bash
# 1. Generate captcha
curl -X GET https://gateway.example.com/v1/captcha/generate

# 2. Login with password
curl -X POST https://gateway.example.com/v1/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "008613800138000",
    "password": "password123",
    "flag": 2,
    "device": {
      "device_id": "uuid-xxx",
      "device_name": "Chrome",
      "device_model": "MacOS"
    },
    "app_id": "uuid-xxx",
    "captcha": {
      "session_id": "captcha-session-xxx",
      "type": "slide",
      "x": 150,
      "y": 0
    }
  }'

# 3. Get companies
curl -X GET https://gateway.example.com/v1/member/companies \
  -H "token: gateway_token_here"

# 4. Switch company
curl -X POST https://gateway.example.com/v1/member/company/switch \
  -H "Content-Type: application/json" \
  -H "token: gateway_token_here" \
  -d '{"invite_code": "company_code_here"}'

# 5. Get IM addresses (use enterprise token and host)
curl -X GET https://enterprise.example.com/v1/users/im_uid_here/im \
  -H "token: enterprise_token_here"
```

---

## Next Steps

Trong phần cuối, chúng ta sẽ tìm hiểu:
- State management và storage strategies
- Credentials hierarchy
- Session persistence
- Best practices

[Phần 6: State Management →](./LOGIN_FLOW_PART_6_STATE_STORAGE.md)

---

[← Phần 4: Company Management](./LOGIN_FLOW_PART_4_COMPANY_MANAGEMENT.md) | [Mục lục](./LOGIN_FLOW_DOCUMENTATION.md) | [Phần 6: State Management →](./LOGIN_FLOW_PART_6_STATE_STORAGE.md)
