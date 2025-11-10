# Phần 1: Tổng quan & Kiến trúc

[← Quay lại Mục lục](./LOGIN_FLOW_DOCUMENTATION.md) | [Phần 2: Search & Register →](./LOGIN_FLOW_PART_2_SEARCH_REGISTER.md)

---

## 📋 Mục lục Phần 1

- [Giới thiệu](#giới-thiệu)
- [Kiến trúc Tổng thể](#kiến-trúc-tổng-thể)
- [Các Thành phần Chính](#các-thành-phần-chính)
- [Flow Tổng quan](#flow-tổng-quan)
- [Dual-Token Architecture](#dual-token-architecture)

---

## Giới thiệu

QGIM Client sử dụng kiến trúc đăng nhập phân tầng với hai loại token:
- **Gateway Token**: Quản lý tài khoản người dùng cấp cao
- **Enterprise Token**: Quản lý quyền truy cập vào doanh nghiệp cụ thể

### Đặc điểm chính

✅ **Multi-enterprise support** - Một user có thể tham gia nhiều doanh nghiệp  
✅ **Multiple login methods** - QR Code, Phone/Password  
✅ **Persistent authentication** - Gateway credentials được lưu lâu dài  
✅ **Automatic reconnection** - Tự động khôi phục session  
✅ **Secure token management** - Request/Response encryption  

---

## Kiến trúc Tổng thể

```mermaid
graph TB
    subgraph "Entry Points"
        A[Search Company Page] --> B[Register Page]
        A --> C[Login Page]
    end
    
    subgraph "Authentication Layer"
        B --> D[Gateway Server]
        C --> D
        D --> E[Gateway Token + User Info]
    end
    
    subgraph "Enterprise Layer"
        E --> F[Select Enterprise Page]
        F --> G[Company List API]
        G --> H{Company Count?}
        H -->|0| I[Join Company]
        H -->|1| J[Auto Switch]
        H -->|>1| K[Show Selector]
        I --> L[Switch Company API]
        J --> L
        K --> L
    end
    
    subgraph "IM Layer"
        L --> M[Enterprise Token]
        M --> N[/im API - Get WS Address]
        N --> O[WKSDK Connect]
        O --> P[Chat Ready]
    end
    
    style A fill:#e1f5ff
    style D fill:#fff4e1
    style L fill:#ffe1f5
    style O fill:#e1ffe1
```

---

## Các Thành phần Chính

### 1. **Module Structure**

```
packages/tsdaodaologin/
├── src/
│   ├── module.tsx              # Route registration
│   ├── search-company.tsx      # Entry point (/)
│   ├── register.tsx            # Registration UI
│   ├── register_vm.tsx         # Registration logic
│   ├── login.tsx               # Login UI
│   ├── login_vm.tsx            # Login logic (QR + Phone)
│   ├── select-enterprise.tsx   # Company selector UI
│   ├── forgot_password.tsx     # Password recovery
│   └── components/
│       └── SliderCaptcha.tsx   # Captcha component
```

### 2. **Core Classes**

#### **LoginVM** (`login_vm.tsx`)
- Quản lý tất cả login flows
- Xử lý QR code polling
- Phone/password authentication
- Company orchestration

#### **RegisterVM** (`register_vm.tsx`)  
- Quản lý registration flow
- SMS verification
- Captcha handling

#### **LoginInfo** (`App.tsx`)
- Lưu trữ credentials
- Token management
- Session persistence

#### **APIClient** (`Service/APIClient.ts`)
- HTTP client với encryption
- Token injection
- Gateway/Enterprise routing

---

## Flow Tổng quan

### 🔄 Complete Login Journey

```mermaid
sequenceDiagram
    actor User
    participant Search as Search Company
    participant Register
    participant Login
    participant Gateway as Gateway Server
    participant Select as Select Enterprise
    participant Enterprise as Enterprise Server
    participant IM as IM Server
    
    User->>Search: 1. Nhập invite code
    Search->>Gateway: POST /searchByCode
    Gateway-->>Search: SMS verification status
    
    Search->>Register: 2. Navigate to register
    Register->>Gateway: POST /register
    Gateway-->>Register: Gateway token + uid
    
    Register->>Login: 3. Navigate to login
    
    alt QR Login
        Login->>Gateway: GET /member/loginuuid
        Gateway-->>Login: uuid + qrcode
        Login->>Gateway: Poll /member/loginstatus
        Gateway-->>Login: status updates
        Login->>Gateway: POST /member/login_authcode
    else Phone Login
        Login->>Gateway: POST /login (with captcha)
    end
    
    Gateway-->>Login: Gateway token + user info
    
    Login->>Select: 4. Orchestrate companies
    Select->>Gateway: GET /member/companies
    Gateway-->>Select: Company list
    
    User->>Select: Choose company
    Select->>Gateway: POST /member/company/switch
    Gateway-->>Select: Enterprise token + config
    
    Select->>Enterprise: 5. Initialize IM
    Select->>Enterprise: GET /users/{uid}/im
    Enterprise-->>Select: WebSocket addresses
    
    Select->>IM: 6. Connect WebSocket
    IM-->>Select: Connected
    
    Select->>User: 7. Chat ready
```

---

## Dual-Token Architecture

### 🔑 Token Hierarchy

```
┌─────────────────────────────────────────┐
│         Gateway Token (Level 1)         │
│  • Persistent (localStorage)            │
│  • Used for: /login, /register,         │
│    /member/companies, /member/company/* │
│  • Scope: User account level            │
└─────────────────────────────────────────┘
              ↓ (after company switch)
┌─────────────────────────────────────────┐
│       Enterprise Token (Level 2)        │
│  • Session-based (sessionStorage)       │
│  • Used for: business APIs               │
│  • Scope: Specific enterprise           │
│  • IM Token: for WebSocket connection   │
└─────────────────────────────────────────┘
```

### 📦 Storage Strategy

| Data Type | Storage | Lifetime | Purpose |
|-----------|---------|----------|---------|
| Gateway Token | localStorage | Long-term | User authentication |
| Gateway UID | localStorage | Long-term | User identity |
| Gateway Host | localStorage | Long-term | API routing |
| Enterprise Token | sessionStorage | Session | Business operations |
| Enterprise UID | sessionStorage | Session | IM identity |
| Enterprise API Host | sessionStorage | Session | API routing |
| Selected Company | sessionStorage | Session | Current context |

### 🔄 Token Usage Flow

```typescript
// Request interceptor automatically selects the right token
axios.interceptors.request.use(function (config) {
  const url = config.url || '';
  
  const isGatewayEndpoint =
    url.includes('/login') ||
    url.includes('/register') ||
    url.includes('/member/companies') ||
    url.includes('/member/company/');
  
  if (isGatewayEndpoint) {
    // Use Gateway Token
    token = sessionStorage.getItem('gateway-token');
    config.baseURL = gatewayHost + '/v1/';
  } else {
    // Use Enterprise Token
    token = sessionStorage.getItem('enterprise-token');
    config.baseURL = enterpriseApiHost + '/v1/';
  }
  
  config.headers['token'] = token;
  return config;
});
```

---

## Route Configuration

### Module Routes (`module.tsx`)

```typescript
export default class LoginModule implements IModule {
  init(): void {
    // Entry point - Search Company
    WKApp.route.register('/', () => <SearchCompany />);
    WKApp.route.register('/search-company', () => <SearchCompany />);
    
    // Authentication routes
    WKApp.route.register('/login', () => <Login />);
    WKApp.route.register('/register', () => <Register />);
    WKApp.route.register('/forgot-password', () => <ForgotPassword />);
    
    // Enterprise selection
    WKApp.route.register('/select-enterprise', () => <SelectEnterprise />);
  }
}
```

### Route Guards (`Layout/index.tsx`)

```typescript
render() {
  // Check if user has valid authentication
  if (!WKApp.loginInfo.hasValidAuth()) {
    // Redirect to search-company (entry point)
    return <SearchCompany />;
  }
  
  // Check if user needs enterprise selection
  if (WKApp.loginInfo.hasValidAuth() && !WKApp.loginInfo.isEnterpriseScope()) {
    // Redirect to enterprise selection
    return <SelectEnterprise />;
  }
  
  // User is fully authenticated, show main app
  return <WKBase>...</WKBase>;
}
```

---

## Encryption Layer

### Request Encryption

```typescript
// Request interceptor encrypts data
axios.interceptors.request.use(function (config) {
  if (ENCRYPTION_ENABLED) {
    if (method === 'get') {
      // Encrypt query params
      const queryString = toQueryString(config.params);
      const encryptedData = encryptString(queryString);
      config.params = { data: encodeForUrl(encryptedData) };
    } else {
      // Encrypt JSON body
      const dataToEncrypt = JSON.stringify(config.data);
      const encryptedData = encryptString(dataToEncrypt);
      config.data = { data: encryptedData };
    }
  }
  return config;
});
```

### Response Decryption

```typescript
// Response interceptor decrypts data
axios.interceptors.response.use(function (response) {
  if (ENCRYPTION_ENABLED && response.data?.data) {
    const encryptedData = response.data.data;
    const decryptedString = decryptToString(encryptedData);
    const decryptedData = JSON.parse(decryptedString);
    
    // Check for errors in decrypted data
    if (decryptedData.status >= 400) {
      return Promise.reject(decryptedData);
    }
    
    return { ...response, data: decryptedData };
  }
  return response;
});
```

---

## State Management

### LoginInfo Class Hierarchy

```typescript
export class LoginInfo {
  // Gateway Level (persistent)
  uid?: string;              // From gateway login
  token?: string;            // Gateway token
  name?: string;             // User name
  shortNo!: string;          // Short number
  appID!: string;            // App ID
  
  // Methods
  save(): void               // Save to localStorage with SID
  load(): void               // Load from localStorage with SID
  isLogined(): boolean       // Check if has token
  hasValidAuth(): boolean    // Check gateway OR enterprise auth
  isEnterpriseScope(): boolean // Check if in enterprise context
  
  // Gateway credentials
  getGatewayToken(): string | null
  getGatewayUid(): string | null
  getGatewayHost(): string | null
  
  // Enterprise credentials
  getEnterpriseToken(): string | null
  getEnterpriseUid(): string | null
  getEnterpriseApiHost(): string | null
  
  // Company management
  getLastCompanyId(): string | null
  setLastCompanyId(id: string): void
  
  // Logout
  logout(): void              // Clear enterprise, keep gateway
  logoutCompletely(): void    // Clear everything
}
```

---

## Next Steps

Trong phần tiếp theo, chúng ta sẽ tìm hiểu chi tiết về:
- Search Company flow và API
- Registration process với SMS verification
- Captcha implementation

[Phần 2: Search Company & Registration →](./LOGIN_FLOW_PART_2_SEARCH_REGISTER.md)

---

[← Quay lại Mục lục](./LOGIN_FLOW_DOCUMENTATION.md) | [Phần 2: Search & Register →](./LOGIN_FLOW_PART_2_SEARCH_REGISTER.md)
