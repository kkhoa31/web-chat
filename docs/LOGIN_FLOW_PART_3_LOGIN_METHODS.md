# Phần 3: Login Methods

[← Phần 2: Search & Register](./LOGIN_FLOW_PART_2_SEARCH_REGISTER.md) | [Mục lục](./LOGIN_FLOW_DOCUMENTATION.md) | [Phần 4: Company Management →](./LOGIN_FLOW_PART_4_COMPANY_MANAGEMENT.md)

---

## 📋 Mục lục Phần 3

- [QR Code Login](#qr-code-login)
- [Phone/Password Login](#phonepassword-login)
- [Token Management](#token-management)
- [API Reference](#api-reference)

---

## QR Code Login

### 🎯 Mục đích

QR Code login cho phép user scan mã QR bằng mobile app để đăng nhập vào PC/Web client một cách nhanh chóng và bảo mật.

### 📊 QR Login Flow

```mermaid
sequenceDiagram
    participant Web as Web Client
    participant Gateway as Gateway Server
    participant Mobile as Mobile App
    
    Web->>Gateway: 1. GET /member/loginuuid
    Gateway-->>Web: {uuid, qrcode}
    
    Note over Web: Display QR code<br/>Start 5-minute timer<br/>Start polling (10s interval)
    
    loop Poll every 10 seconds
        Web->>Gateway: 2. GET /member/loginstatus?uuid=xxx
        Gateway-->>Web: {status: "waitScan"}
    end
    
    Mobile->>Gateway: 3. Scan QR code
    Gateway-->>Mobile: QR data received
    
    Web->>Gateway: 4. Poll /member/loginstatus
    Gateway-->>Web: {status: "scanned", uid: "xxx"}
    
    Note over Web: Show "Scanned by user XXX"
    
    Mobile->>Gateway: 5. User confirms login
    Gateway-->>Mobile: OK
    
    Web->>Gateway: 6. Poll /member/loginstatus
    Gateway-->>Web: {status: "authed", auth_code: "xxx"}
    
    Web->>Gateway: 7. POST /member/login_authcode/{auth_code}
    Gateway-->>Web: {uid, token, name, ...}
    
    Note over Web: Login success<br/>Store gateway credentials
```

### 💻 QR Login Implementation

**File:** `packages/tsdaodaologin/src/login_vm.tsx`

```typescript
export class LoginStatus {
  static getUUID: string = 'getUUID';      // Initial state
  static waitScan: string = 'waitScan';    // QR displayed, waiting scan
  static scanned: string = 'scanned';      // User scanned QR
  static authed: string = 'authed';        // User confirmed login
  static expired: string = 'expired';      // QR expired (5 minutes)
}

export enum LoginType {
  qrcode,   // QR Code login
  phone,    // Phone/Password login
}

export class LoginVM extends ProviderListener {
  loginStatus: string = LoginStatus.getUUID;
  loginType: LoginType = LoginType.phone;
  
  uuid?: string;                           // QR session ID
  qrcode?: string;                         // QR code data
  uid?: string;                            // Scanned user UID
  qrRemainingSeconds: number = 0;          // Countdown timer
  
  private _pollTimer: any;                 // Polling timer
  private _pollIntervalMs: number = 10000; // 10s interval
  private _qrExpiryTimer: any;             // 5-minute expiry timer
  private _qrExpiryDurationMs: number = 5 * 60 * 1000;
  private _qrGeneratedAt?: number;
  
  private _advanceInProgress: boolean = false;
  private _pollingInProgress: boolean = false;
  private _pollAbortController?: AbortController;
  private _willRedirect: boolean = false;

  // ========== QR LOGIN FLOW ==========

  // Step 1: Request UUID and QR Code
  async requestUUID() {
    if (this.qrcodeLoading) return;
    
    this.qrcodeLoading = true;
    this.notifyListener();

    try {
      const device = this.getDevice();
      const result = await WKApp.apiClient.get('member/loginuuid', {
        param: device,
      });

      this.uuid = result.uuid;
      this.qrcode = result.qrcode;
      this.loginStatus = LoginStatus.waitScan;

      // Start countdown timer (5 minutes)
      this.startQRExpiryTimer();
      
      console.log('QR code generated:', this.uuid);
    } catch (error) {
      console.error('Failed to generate QR code:', error);
      this.loginStatus = LoginStatus.expired;
      this.autoRefresh = false;
    } finally {
      this.qrcodeLoading = false;
      this.notifyListener();
    }
  }

  // Step 2: Start QR Expiry Timer (5 minutes)
  private startQRExpiryTimer() {
    this.clearQRExpiryTimer();
    
    this._qrGeneratedAt = Date.now();
    this.qrRemainingSeconds = Math.floor(this._qrExpiryDurationMs / 1000);
    this.notifyListener();

    // Update countdown every second
    const countdownInterval = setInterval(() => {
      if (!this._qrGeneratedAt) {
        clearInterval(countdownInterval);
        return;
      }

      const elapsed = Date.now() - this._qrGeneratedAt;
      const remaining = this._qrExpiryDurationMs - elapsed;

      if (remaining <= 0) {
        clearInterval(countdownInterval);
        this.qrRemainingSeconds = 0;
        
        // Mark as expired
        this.cancelPendingPollRequest();
        this.clearPollTimer();
        this.uid = undefined;
        this._pollingInProgress = false;
        this.loginStatus = LoginStatus.expired;
        this.autoRefresh = false;
        this._qrGeneratedAt = undefined;
        this.notifyListener();
      } else {
        this.qrRemainingSeconds = Math.floor(remaining / 1000);
        this.notifyListener();
      }
    }, 1000);

    // Set 5-minute expiry timer
    this._qrExpiryTimer = setTimeout(() => {
      clearInterval(countdownInterval);
      this.handleQRExpired();
    }, this._qrExpiryDurationMs);
  }

  private handleQRExpired() {
    this.cancelPendingPollRequest();
    this.clearPollTimer();
    this.uid = undefined;
    this._pollingInProgress = false;
    this.loginStatus = LoginStatus.expired;
    this.autoRefresh = false;
    this._qrGeneratedAt = undefined;
    this.qrRemainingSeconds = 0;
    this.notifyListener();
  }

  // Step 3: Poll Login Status (every 10 seconds)
  pullLoginStatus(uuid?: string) {
    // VALIDATION: Prevent concurrent polling
    if (this._pollingInProgress) return;
    
    // VALIDATION: Stop if not in QR mode
    if (this.loginType !== LoginType.qrcode) {
      this.clearPollTimer();
      return;
    }
    
    // VALIDATION: Validate UUID matches
    if (!uuid || uuid !== this.uuid) {
      this.clearPollTimer();
      return;
    }
    
    // VALIDATION: Check if status is pollable
    const pollableStates = [LoginStatus.waitScan, LoginStatus.scanned];
    if (!pollableStates.includes(this.loginStatus)) {
      return;
    }

    // Set polling guard
    this._pollingInProgress = true;
    this._pollStartTime = Date.now();
    
    // Create AbortController for cancellation
    this._pollAbortController = new AbortController();
    const abortController = this._pollAbortController;

    const apiPromise = WKApp.apiClient.get('member/loginstatus', {
      param: { uuid },
    });

    const abortPromise = new Promise((_, reject) => {
      abortController.signal.addEventListener('abort', () => {
        reject(new Error('Request aborted due to QR code expiry'));
      });
    });

    Promise.race([apiPromise, abortPromise])
      .then((result: any) => {
        if (abortController.signal.aborted || !result) return;

        // Cleanup
        if (this._pollAbortController === abortController) {
          this._pollAbortController = undefined;
        }

        this._pullErrCount = 0;
        const loginStatus = result.status;

        // Validate server status
        const validStatuses = [
          LoginStatus.waitScan,
          LoginStatus.scanned,
          LoginStatus.authed,
          LoginStatus.expired,
        ];

        if (!validStatuses.includes(loginStatus)) {
          console.error('Invalid status from server:', loginStatus);
          this.handleQRExpired();
          return;
        }

        this.loginStatus = loginStatus;

        // Handle different statuses
        if (loginStatus === LoginStatus.waitScan || 
            loginStatus === LoginStatus.scanned) {
          
          if (loginStatus === LoginStatus.scanned && result?.uid) {
            this.uid = result.uid;
            this.notifyListener();
          }

          // Release guard and schedule next poll
          this._pollingInProgress = false;
          
          const elapsed = this._pollStartTime 
            ? Date.now() - this._pollStartTime 
            : 0;
          this._pollStartTime = undefined;
          
          const remainingDelay = Math.max(0, this._pollIntervalMs - elapsed);
          
          this.clearPollTimer();
          this._pollTimer = setTimeout(() => {
            this._pollTimer = undefined;
            if (this.loginType === LoginType.qrcode &&
                uuid === this.uuid &&
                (this.loginStatus === LoginStatus.waitScan ||
                 this.loginStatus === LoginStatus.scanned)) {
              this.pullLoginStatus(uuid);
            }
          }, remainingDelay);
          return;
        }

        // Release guard for terminal states
        this._pollingInProgress = false;
        this._pollStartTime = undefined;
        this.clearPollTimer();

        if (loginStatus === LoginStatus.authed) {
          const authCode = result?.auth_code;
          if (!authCode) {
            this.handleQRExpired();
            return;
          }
          this.requestLogin(authCode);
          return;
        }

        if (loginStatus === LoginStatus.expired) {
          this.handleQRExpired();
          return;
        }
      })
      .catch((error) => {
        if (this._pollAbortController === abortController) {
          this._pollAbortController = undefined;
        }

        if (error.message === 'Request aborted due to QR code expiry') {
          this._pollingInProgress = false;
          return;
        }

        console.error('Poll error:', error);
        this._pullErrCount++;
        this._pollStartTime = undefined;

        // Check max retry
        if (this._pullErrCount >= this._pullMaxErrCount) {
          this.handleQRExpired();
          return;
        }

        // Release guard and retry with backoff
        this._pollingInProgress = false;
        const delay = Math.min(1000 * this._pullErrCount, 5000);
        
        this.clearPollTimer();
        this._pollTimer = setTimeout(() => {
          this._pollTimer = undefined;
          if (this.loginType === LoginType.qrcode &&
              uuid === this.uuid) {
            this.pullLoginStatus(uuid);
          }
        }, delay);
      });
  }

  // Step 4: Login with Auth Code
  async requestLogin(authCode: string) {
    if (this.loginLoading) return;
    
    this.loginLoading = true;
    this.notifyListener();

    try {
      const resp = await WKApp.apiClient.post(
        `member/login_authcode/${authCode}`
      );

      const isSuccess =
        (resp && (resp.status === 0 || resp.status === 200)) ||
        (resp?.token && resp?.uid);

      if (isSuccess) {
        await this.loginSuccess(resp);
      } else {
        console.error('QR login failed:', resp);
        this.handleQRExpired();
      }
    } catch (error: any) {
      console.error('QR login request error:', error);
      this.handleQRExpired();
    } finally {
      this.loginLoading = false;
      this.notifyListener();
    }
  }

  // Refresh QR Code
  reStartAdvance() {
    this.clearPollTimer();
    this.clearQRExpiryTimer();
    this.restCount();
    
    this.loginStatus = LoginStatus.getUUID;
    this._autoRefresh = true;
    this.uid = undefined;
    this.uuid = undefined;
    this.qrcode = undefined;
    this._qrGeneratedAt = undefined;
    this.qrRemainingSeconds = 0;
    
    this.notifyListener();
    this.advance();
  }

  // Cleanup
  private clearPollTimer() {
    if (this._pollTimer) {
      clearTimeout(this._pollTimer);
      this._pollTimer = undefined;
    }
  }

  private clearQRExpiryTimer() {
    if (this._qrExpiryTimer) {
      clearTimeout(this._qrExpiryTimer);
      this._qrExpiryTimer = undefined;
    }
  }

  private cancelPendingPollRequest() {
    if (this._pollAbortController) {
      this._pollAbortController.abort();
      this._pollAbortController = undefined;
    }
  }
}
```

---

## Phone/Password Login

### 📊 Phone Login Flow

```mermaid
sequenceDiagram
    actor User
    participant UI as Login Page
    participant VM as LoginVM
    participant Captcha as CaptchaService
    participant API as Gateway API
    
    User->>UI: 1. Enter phone + password
    User->>UI: 2. Click "登录"
    
    UI->>VM: Check agree to terms
    UI->>VM: loadCaptcha()
    
    VM->>Captcha: generate()
    Captcha->>API: GET /captcha/generate
    API-->>Captcha: {session_id, image, ...}
    Captcha-->>VM: captchaData
    VM-->>UI: Show captcha modal
    
    User->>UI: 3. Complete slider captcha
    UI->>VM: verifyCaptchaAndLogin(x, y)
    
    VM->>API: POST /login
    Note over API: Request:<br/>{username: "zone+phone",<br/>password, flag, device,<br/>captcha: {session_id, x, y}}
    
    alt Success
        API-->>VM: {uid, token, name, ...}
        VM->>VM: loginSuccess()
        VM-->>UI: Navigate to select-enterprise
    else Failure (status !== 200)
        API-->>VM: {status: 400, msg: "error"}
        VM-->>UI: Show error message
    end
```

### 💻 Phone Login Implementation

**File:** `packages/tsdaodaologin/src/login.tsx`

```tsx
const Login: React.FC = () => {
  return (
    <Provider
      create={() => new LoginVM()}
      render={(vm: LoginVM) => {
        return (
          <div className="min-h-screen bg-gray-50">
            {/* Tab Selector */}
            <div className="tabs">
              <button
                className={vm.loginType === LoginType.phone ? 'active' : ''}
                onClick={() => vm.loginType = LoginType.phone}
              >
                手机登录
              </button>
              <button
                className={vm.loginType === LoginType.qrcode ? 'active' : ''}
                onClick={() => vm.loginType = LoginType.qrcode}
              >
                扫码登录
              </button>
            </div>

            {/* QR Code Tab */}
            {vm.loginType === LoginType.qrcode && (
              <div className="qr-container">
                {vm.loginStatus === LoginStatus.expired ? (
                  <div className="qr-expired">
                    <p>二维码已过期</p>
                    <Button onClick={() => vm.reStartAdvance()}>
                      点击刷新
                    </Button>
                  </div>
                ) : (
                  <>
                    {vm.qrcode && (
                      <CustomQRCode
                        value={vm.qrcode}
                        size={224}
                      />
                    )}
                    
                    {vm.showScannedStatus() && (
                      <div className="scanned-status">
                        <p>用户 {vm.uid} 已扫描</p>
                        <p>请在手机上确认登录</p>
                      </div>
                    )}
                    
                    {vm.qrRemainingSeconds > 0 && (
                      <p className="countdown">
                        {Math.floor(vm.qrRemainingSeconds / 60)}:
                        {(vm.qrRemainingSeconds % 60).toString().padStart(2, '0')}
                      </p>
                    )}
                  </>
                )}
              </div>
            )}

            {/* Phone Login Tab */}
            {vm.loginType === LoginType.phone && (
              <div className="phone-login-form">
                {/* Country Code + Phone */}
                <div className="input-group">
                  <Select
                    value={vm.zone}
                    onChange={(v) => vm.zone = v}
                    optionList={countries.map(c => ({
                      label: c.region,
                      value: c.value
                    }))}
                  />
                  <input
                    type="text"
                    placeholder="请输入手机号"
                    onChange={(e) => vm.username = e.target.value}
                  />
                </div>

                {/* Password */}
                <input
                  type="password"
                  placeholder="请输入密码"
                  onChange={(e) => vm.password = e.target.value}
                />

                {/* Terms Agreement */}
                <Checkbox
                  checked={vm.getAgreeToTerms()}
                  onChange={(v) => vm.setAgreeToTerms(v.target.checked)}
                >
                  我已阅读并同意隐私政策和服务条款
                </Checkbox>

                {/* Login Button */}
                <Button
                  type="primary"
                  loading={vm.loginLoading}
                  onClick={async () => {
                    if (!vm.username || !vm.password || !vm.zone) {
                      Toast.error('请填写完整信息');
                      return;
                    }

                    if (!vm.getAgreeToTerms()) {
                      Toast.error('请先阅读并同意隐私政策和服务条款');
                      return;
                    }

                    // Show captcha for verification
                    try {
                      await vm.loadCaptcha({
                        username: vm.username,
                        password: vm.password,
                        zone: vm.zone,
                      });
                    } catch (error: any) {
                      Toast.error(error?.message || '加载验证码失败');
                    }
                  }}
                >
                  登录
                </Button>

                {/* Links */}
                <div className="links">
                  <a onClick={() => WKApp.route.push('/register')}>
                    注册账号
                  </a>
                  <a onClick={() => WKApp.route.push('/forgot-password')}>
                    忘记密码
                  </a>
                </div>
              </div>
            )}

            {/* Captcha Modal */}
            <Modal
              visible={vm.showCaptcha}
              onCancel={() => vm.closeCaptcha()}
              footer={null}
            >
              <SliderCaptcha
                captchaData={vm.captchaData}
                onSuccess={(x, y) => vm.verifyCaptchaAndLogin(x, y)}
                onRefresh={() => vm.refreshCaptcha()}
              />
            </Modal>
          </div>
        );
      }}
    />
  );
};
```

### 🔧 Phone Login Logic

**File:** `packages/tsdaodaologin/src/login_vm.tsx`

```typescript
export class LoginVM extends ProviderListener {
  username?: string;
  password?: string;
  zone: string = '0086';
  
  captchaData: CaptchaEntity | null = null;
  showCaptcha: boolean = false;
  captchaLoading: boolean = false;
  private pendingLoginData: any = null;

  // Load captcha before login
  async loadCaptcha(loginData?: any) {
    this.captchaLoading = true;
    this.loginStatus = LoginStatus.loadingCaptcha;
    this.notifyListener();

    try {
      const captcha = await CaptchaService.shared().generate();
      this.captchaData = captcha;
      this.showCaptcha = true;
      this.loginStatus = LoginStatus.showingCaptcha;

      if (loginData) {
        this.pendingLoginData = loginData;
      }

      this.notifyListener();
    } catch (error: any) {
      console.error('加载验证码失败:', error);
      this.captchaLoading = false;
      this.showCaptcha = false;
      this.loginStatus = LoginStatus.getUUID;
      this.notifyListener();
      throw error;
    } finally {
      this.captchaLoading = false;
      this.notifyListener();
    }
  }

  // Verify captcha and login
  async verifyCaptchaAndLogin(x: number, y: number) {
    if (!this.captchaData || !this.pendingLoginData) {
      throw new Error('验证码数据丢失，请重试');
    }

    // Check expiry
    if (CaptchaService.shared().isExpired(this.captchaData.expires_at)) {
      await this.refreshCaptcha();
      throw new Error('验证码已过期，请重试');
    }

    this.loginLoading = true;
    this.notifyListener();

    try {
      const captchaRequest = CaptchaService.shared().createCaptchaRequest(
        this.captchaData.session_id,
        this.captchaData.captcha_type,
        x,
        y
      );

      const device = this.getDevice();
      let deviceFlag = WKApp.shared.isPC ? 2 : 1;

      const result = await WKApp.apiClient.post('/login', {
        username: this.pendingLoginData.zone + this.pendingLoginData.username,
        password: this.pendingLoginData.password,
        flag: deviceFlag,
        device: device,
        app_id: device.device_id,
        captcha: captchaRequest,
      });

      // Check if login was successful
      if (result?.status && result.status !== 200) {
        const errorMsg = result?.msg || '登录失败';
        throw new Error(errorMsg);
      } else {
        this.showCaptcha = false;
        this.captchaData = null;
        this.pendingLoginData = null;
        await this.loginSuccess(result);
      }
    } catch (error: any) {
      console.error('登录失败:', error);
      const errorMsg = error?.msg || error?.message || '登录失败';
      
      // Refresh captcha on verification failure
      if (errorMsg.includes('验证码') || errorMsg.includes('验证失败')) {
        await this.refreshCaptcha();
      } else {
        this.showCaptcha = false;
        this.captchaData = null;
        this.pendingLoginData = null;
      }
      throw error;
    } finally {
      this.loginLoading = false;
      this.notifyListener();
    }
  }

  // Refresh captcha
  async refreshCaptcha() {
    await this.loadCaptcha(this.pendingLoginData);
  }

  // Close captcha modal
  closeCaptcha() {
    this.showCaptcha = false;
    this.captchaData = null;
    this.pendingLoginData = null;
    this.loginStatus = LoginStatus.getUUID;
    this.notifyListener();
  }

  getDevice() {
    return {
      device_id: WKApp.shared.deviceId,
      device_name: WKApp.shared.deviceName,
      device_model: WKApp.shared.deviceModel,
    };
  }
}
```

---

## Token Management

### 🔑 Login Success Handler

Sau khi đăng nhập thành công (QR hoặc Phone), `loginSuccess()` xử lý:
1. Lưu gateway credentials
2. Trigger company orchestration
3. Navigate đến select-enterprise hoặc chat

```typescript
async loginSuccess(data: any) {
  // Save gateway credentials
  const loginInfo = WKApp.loginInfo;
  loginInfo.appID = data.app_id;
  loginInfo.uid = data.uid;
  loginInfo.shortNo = data.short_no;
  loginInfo.token = data.token;
  loginInfo.name = data.name;
  loginInfo.sex = data.sex;

  // Save to localStorage with SID mechanism
  loginInfo.save();

  // Store gateway credentials for persistence
  const gatewayHost = WKApp.apiClient.config.apiURL;
  
  StorageService.shared.setGatewayToken(data.token);
  StorageService.shared.setGatewayUid(data.uid);
  StorageService.shared.setGatewayHost(gatewayHost);
  if (data.name) {
    StorageService.shared.setGatewayName(data.name);
  }

  // Verify credentials were saved
  console.log('Gateway credentials saved:', {
    token: !!StorageService.shared.getGatewayToken(),
    uid: StorageService.shared.getGatewayUid(),
    host: StorageService.shared.getGatewayHost(),
  });

  // Start company orchestration
  await this.orchestrateCompanyFlow();

  // Call onLogin if in enterprise scope
  if (WKApp.loginInfo.isEnterpriseScope()) {
    WKApp.endpoints.callOnLogin();
  }
}
```

### 📦 Storage Hierarchy

```typescript
// Gateway Credentials (localStorage - persistent)
localStorage.setItem('gateway-token', token);
localStorage.setItem('gateway-uid', uid);
localStorage.setItem('gateway-host', host);
localStorage.setItem('gateway-name', name);

// Legacy credentials (with SID)
localStorage.setItem('token' + sid, token);
localStorage.setItem('uid' + sid, uid);
localStorage.setItem('name' + sid, name);

// Enterprise credentials (sessionStorage - session-based)
sessionStorage.setItem('enterprise-token', token);
sessionStorage.setItem('enterprise-uid', uid);
sessionStorage.setItem('enterprise-api-host', host);
sessionStorage.setItem('selected-enterprise-info', JSON.stringify(info));
```

---

## API Reference

### 1. **Get Login UUID (QR)**

**Endpoint:** `GET /member/loginuuid`  
**Auth:** None  
**Purpose:** Generate QR code session

```typescript
// Request
interface LoginUUIDRequest {
  device_id: string;
  device_name: string;
  device_model: string;
}

// Response
interface LoginUUIDResponse {
  uuid: string;        // Session ID
  qrcode: string;      // QR code data (URL or text)
}

// Usage
const result = await WKApp.apiClient.get('member/loginuuid', {
  param: {
    device_id: 'uuid-xxx',
    device_name: 'Chrome',
    device_model: 'MacOS'
  }
});
```

### 2. **Poll Login Status (QR)**

**Endpoint:** `GET /member/loginstatus`  
**Auth:** None  
**Purpose:** Check QR scan status

```typescript
// Request
interface LoginStatusRequest {
  uuid: string;        // From loginuuid response
}

// Response
interface LoginStatusResponse {
  status: string;      // "waitScan" | "scanned" | "authed" | "expired"
  uid?: string;        // User UID (if scanned)
  auth_code?: string;  // Auth code (if authed)
}

// Usage
const result = await WKApp.apiClient.get('member/loginstatus', {
  param: { uuid: 'session-uuid-xxx' }
});
```

### 3. **Login with Auth Code (QR)**

**Endpoint:** `POST /member/login_authcode/{auth_code}`  
**Auth:** None  
**Purpose:** Complete QR login

```typescript
// Request (URL parameter)
// POST /member/login_authcode/auth-code-xxx-yyy

// Response
interface LoginResponse {
  uid: string;
  token: string;
  name: string;
  short_no: string;
  app_id: string;
  sex: number;
  // ... other user fields
}

// Usage
const resp = await WKApp.apiClient.post(
  `member/login_authcode/${authCode}`
);
```

### 4. **Login with Password**

**Endpoint:** `POST /login`  
**Auth:** None  
**Purpose:** Phone/password login

```typescript
// Request
interface LoginRequest {
  username: string;    // zone + phone (e.g., "008613800138000")
  password: string;
  flag: number;        // 0=app, 1=mobile, 2=pc
  device: {
    device_id: string;
    device_name: string;
    device_model: string;
  };
  app_id: string;      // Same as device_id
  captcha: {
    session_id: string;
    type: string;
    x: number;
    y: number;
  };
}

// Response
interface LoginResponse {
  uid: string;
  token: string;
  name: string;
  short_no: string;
  app_id: string;
  sex: number;
  status?: number;     // If error: 400, 401, etc.
  msg?: string;        // Error message
}

// Usage
const result = await WKApp.apiClient.post('/login', {
  username: '008613800138000',
  password: 'password123',
  flag: 2,
  device: {
    device_id: 'device-uuid',
    device_name: 'Chrome',
    device_model: 'MacOS'
  },
  app_id: 'device-uuid',
  captcha: {
    session_id: 'captcha-session-xxx',
    type: 'slide',
    x: 150,
    y: 0
  }
});
```

---

## Error Handling

### Common Error Scenarios

```typescript
// 1. Invalid credentials
if (result?.status === 400) {
  Toast.error(result?.msg || '用户名或密码错误');
}

// 2. Captcha verification failed
if (error?.msg?.includes('验证码')) {
  await vm.refreshCaptcha();
  Toast.error('验证码验证失败，请重试');
}

// 3. QR code expired
if (loginStatus === LoginStatus.expired) {
  vm.clearPollTimer();
  vm.autoRefresh = false;
  // Show refresh button
}

// 4. Network error
try {
  await vm.requestLogin(authCode);
} catch (error: any) {
  Toast.error(error?.message || '网络错误，请重试');
  vm.loginStatus = LoginStatus.expired;
}
```

---

## Next Steps

Trong phần tiếp theo, chúng ta sẽ tìm hiểu:
- Company selection và switching
- Enterprise credentials management
- IM connection setup

[Phần 4: Company Management →](./LOGIN_FLOW_PART_4_COMPANY_MANAGEMENT.md)

---

[← Phần 2: Search & Register](./LOGIN_FLOW_PART_2_SEARCH_REGISTER.md) | [Mục lục](./LOGIN_FLOW_DOCUMENTATION.md) | [Phần 4: Company Management →](./LOGIN_FLOW_PART_4_COMPANY_MANAGEMENT.md)
