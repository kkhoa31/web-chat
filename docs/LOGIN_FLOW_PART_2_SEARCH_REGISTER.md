# Phần 2: Search Company & Registration

[← Phần 1: Tổng quan](./LOGIN_FLOW_PART_1_OVERVIEW.md) | [Mục lục](./LOGIN_FLOW_DOCUMENTATION.md) | [Phần 3: Login Methods →](./LOGIN_FLOW_PART_3_LOGIN_METHODS.md)

---

## 📋 Mục lục Phần 2

- [Search Company Flow](#search-company-flow)
- [Registration Flow](#registration-flow)
- [Captcha System](#captcha-system)
- [API Reference](#api-reference)

---

## Search Company Flow

### 🎯 Mục đích

Search Company là **entry point** của ứng dụng, cho phép user nhập invite code để:
1. Xác minh invite code hợp lệ
2. Kiểm tra SMS verification có được bật không
3. Chuyển đến trang đăng ký

### 📊 Flow Diagram

```mermaid
sequenceDiagram
    actor User
    participant UI as SearchCompany
    participant VM as LoginVM
    participant API as Gateway API
    participant Router
    
    User->>UI: 1. Nhập invite code
    User->>UI: 2. Click "Tìm kiếm"
    
    UI->>VM: verifyInviteCode(code)
    VM->>API: POST /searchByCode
    
    Note over API: Request:<br/>{invite_code: "ABC123"}
    
    API-->>VM: Response:<br/>{status: 200, data: "0"|"1"}
    
    alt Success (status === 200)
        VM-->>UI: {success: true, smsVerificationEnabled}
        UI->>Router: WKApp.route.push('/register')
        Note over Router: Store invite code in<br/>WKApp.shared.companyCode
        Router-->>User: Navigate to Register
    else Failure
        VM-->>UI: {success: false, message}
        UI-->>User: Show error toast
    end
```

### 💻 Component Code

**File:** `packages/tsdaodaologin/src/search-company.tsx`

```tsx
const SearchCompany: React.FC = () => {
  const [inviteCode, setInviteCode] = useState<string>('');
  const [searching, setSearching] = useState<boolean>(false);
  const [loginVM] = useState(() => new LoginVM());

  const handleSearch = async () => {
    if (!inviteCode.trim()) {
      Toast.warning('请输入企业邀请码');
      return;
    }

    try {
      setSearching(true);

      // Verify invite code with Gateway API
      const verifyResult = await loginVM.verifyInviteCode(inviteCode.trim());

      if (verifyResult.success) {
        Toast.success('邀请码验证成功，跳转到注册页面...');
        
        // Store invite code globally
        WKApp.shared.companyCode = inviteCode.trim();
        WKApp.shared.smsVerificationEnabled = 
          verifyResult.smsVerificationEnabled || false;

        // Navigate to register page
        setTimeout(() => {
          WKApp.route.push('/register');
        }, 500);
      } else {
        Toast.error(verifyResult.message || '邀请码验证失败');
      }
    } catch (error: any) {
      Toast.error(error?.message || '验证失败，请稍后重试');
    } finally {
      setSearching(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-8">
          欢迎使用 {WKApp.config.appName}
        </h1>
        
        <Input
          size="large"
          placeholder="请输入企业邀请码"
          value={inviteCode}
          onChange={(value) => setInviteCode(value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        />
        
        <Button
          type="primary"
          block
          size="large"
          loading={searching}
          onClick={handleSearch}
          className="mt-4"
        >
          开始注册
        </Button>
      </div>
    </div>
  );
};
```

### 🔧 ViewModel Logic

**File:** `packages/tsdaodaologin/src/login_vm.tsx`

```typescript
export class LoginVM extends ProviderListener {
  async verifyInviteCode(inviteCode: string) {
    try {
      // Call Gateway API to verify invite code
      const result = await WKApp.dataSource.commonDataSource.searchByCode(
        inviteCode.trim()
      );

      // Check success: result.status === 200
      if (result && result.status === 200) {
        // data: "0" = SMS off, "1" = SMS on
        const smsVerificationEnabled = Number(result.data) === 1;
        
        return {
          success: true,
          smsVerificationEnabled,
          inviteCode: inviteCode.trim(),
        };
      } else {
        return {
          success: false,
          message: '邀请码验证失败，请检查邀请码是否正确',
        };
      }
    } catch (error: any) {
      return { 
        success: false, 
        message: error?.msg || '验证失败，请稍后重试' 
      };
    }
  }
}
```

---

## Registration Flow

### 🎯 Mục đích

Đăng ký tài khoản mới với:
- SMS verification (nếu được bật)
- Captcha verification (bắt buộc)
- Password creation
- Automatic login after success

### 📊 Registration Sequence

```mermaid
sequenceDiagram
    actor User
    participant UI as Register Page
    participant VM as RegisterVM
    participant Captcha as CaptchaService
    participant API as Gateway API
    
    User->>UI: 1. Điền form (name, phone, password)
    User->>UI: 2. Click "Gửi mã xác nhận"
    
    UI->>VM: sendSMSCode()
    VM->>Captcha: generate()
    Captcha->>API: GET /captcha/generate
    API-->>Captcha: {session_id, image, captcha_type}
    Captcha-->>VM: captchaData
    VM-->>UI: Show captcha modal
    
    User->>UI: 3. Kéo slider xác thực
    UI->>VM: verifyCaptchaAndSendSMS(x, y)
    
    VM->>API: POST /member/sms/registercode
    Note over API: Request:<br/>{phone, zone, captcha: {<br/>  session_id, x, y, type<br/>}}
    
    alt Phone exists
        API-->>VM: {exist: 1}
        VM-->>UI: Show "Phone already registered"
    else Send SMS
        API-->>VM: {exist: 0}
        VM-->>UI: Start 60s countdown
        UI-->>User: Show verification code input
    end
    
    User->>UI: 4. Nhập mã SMS + Click "Đăng ký"
    UI->>VM: register(formData)
    
    VM->>API: POST /register
    Note over API: Request:<br/>{name, zone, phone, code,<br/>password, invite_code}
    
    API-->>VM: {uid, token, ...}
    VM-->>UI: registerSuccess()
    UI-->>User: Navigate to login page
```

### 💻 Register Component

**File:** `packages/tsdaodaologin/src/register.tsx`

```tsx
const Register: React.FC = () => {
  return (
    <Provider
      create={() => new RegisterVM()}
      render={(vm: RegisterVM) => {
        const handleSubmit = async (values: any) => {
          if (!vm.getAgreeToTerms()) {
            Toast.error('请先阅读并同意隐私政策和服务条款！');
            return;
          }

          try {
            await vm.register(values);
            if (vm.registerStatus === 'success') {
              Toast.success('注册成功!');
              WKApp.route.push('/login');
            }
          } catch (error: any) {
            Toast.error(error.msg || '注册失败');
          }
        };

        return (
          <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <Form onSubmit={handleSubmit} initValues={{
              zone: '0086',
              inviteCode: WKApp.shared.companyCode, // From search
            }}>
              {/* Name Field */}
              <Form.Input
                field="name"
                label="姓名"
                rules={[
                  { required: true, message: '请输入姓名' },
                  { min: 2, max: 20 }
                ]}
                placeholder="请输入姓名"
              />

              {/* Country Code + Phone */}
              <Form.Select
                field="zone"
                label="国家/地区"
                rules={[{ required: true }]}
                optionList={countries.map(c => ({
                  label: c.region,
                  value: c.value
                }))}
              />

              <Form.Input
                field="phone"
                label="手机号"
                rules={[
                  { required: true, message: '请输入手机号' },
                  { pattern: /^1[3-9]\d{9}$/, message: '手机号格式不正确' }
                ]}
                placeholder="请输入手机号"
              />

              {/* SMS Verification (conditional) */}
              {vm.smsVerificationEnabled && (
                <>
                  <Button
                    onClick={() => vm.sendSMSCode()}
                    loading={vm.smsLoading}
                    disabled={vm.smsCountdown > 0}
                  >
                    {vm.smsCountdown > 0 
                      ? `${vm.smsCountdown}秒后重试` 
                      : '发送验证码'}
                  </Button>

                  <Form.Input
                    field="verifyCode"
                    label="验证码"
                    rules={[{ required: true, message: '请输入验证码' }]}
                    placeholder="请输入短信验证码"
                  />
                </>
              )}

              {/* Password */}
              <Form.Input
                field="password"
                type="password"
                label="密码"
                rules={[
                  { required: true, message: '请输入密码' },
                  { min: 6, message: '密码至少6位' }
                ]}
                placeholder="请输入密码"
              />

              {/* Invite Code (pre-filled, read-only) */}
              <Form.Input
                field="inviteCode"
                label="邀请码"
                disabled
                placeholder="企业邀请码"
              />

              {/* Terms Agreement */}
              <Checkbox
                checked={vm.getAgreeToTerms()}
                onChange={(v) => vm.setAgreeToTerms(v.target.checked)}
              >
                我已阅读并同意隐私政策和服务条款
              </Checkbox>

              {/* Submit Button */}
              <Button
                type="primary"
                htmlType="submit"
                block
                loading={vm.registerLoading}
              >
                注册
              </Button>
            </Form>

            {/* Captcha Modal */}
            <Modal
              visible={vm.showCaptcha}
              onCancel={() => vm.closeCaptcha()}
              footer={null}
            >
              <SliderCaptcha
                captchaData={vm.captchaData}
                onSuccess={(x, y) => vm.verifyCaptchaAndSendSMS(x, y)}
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

### 🔧 RegisterVM Logic

**File:** `packages/tsdaodaologin/src/register_vm.tsx`

```typescript
export class RegisterStatus {
  static initial: string = 'initial';
  static loadingCaptcha: string = 'loadingCaptcha';
  static showingCaptcha: string = 'showingCaptcha';
  static sendingSMS: string = 'sendingSMS';
  static waitingVerify: string = 'waitingVerify';
  static registering: string = 'registering';
  static success: string = 'success';
  static failed: string = 'failed';
}

export class RegisterVM extends ProviderListener {
  registerStatus: string = RegisterStatus.initial;
  registerLoading: boolean = false;
  smsLoading: boolean = false;
  smsCountdown: number = 0;
  
  captchaData: CaptchaEntity | null = null;
  showCaptcha: boolean = false;
  captchaLoading: boolean = false;
  
  private pendingFormData: any = null;
  private _countdownTimer?: NodeJS.Timeout;
  private _agreeToTerms: boolean = false;

  // 1. Send SMS Code (Entry)
  async sendSMSCode() {
    if (this.smsLoading || this.smsCountdown > 0) return;

    if (!this.formValues.values?.phone || !this.formValues.values?.zone) {
      Toast.error('请先填写手机号和区号');
      return;
    }

    // Load captcha first
    await this.loadCaptcha(this.formValues);
  }

  // 2. Load Captcha
  async loadCaptcha(formData?: any) {
    this.captchaLoading = true;
    this.registerStatus = RegisterStatus.loadingCaptcha;
    this.notifyListener();

    try {
      const captcha = await CaptchaService.shared().generate();
      this.captchaData = captcha;
      this.showCaptcha = true;
      this.registerStatus = RegisterStatus.showingCaptcha;

      if (formData) {
        this.pendingFormData = formData;
      }

      this.notifyListener();
    } catch (error: any) {
      console.error('加载验证码失败:', error);
      Toast.error(error?.message || '加载验证码失败');
      this.registerStatus = RegisterStatus.initial;
    } finally {
      this.captchaLoading = false;
      this.notifyListener();
    }
  }

  // 3. Verify Captcha and Send SMS
  async verifyCaptchaAndSendSMS(x: number, y: number) {
    if (!this.captchaData || !this.pendingFormData) {
      Toast.error('验证码数据丢失，请重试');
      return;
    }

    // Check expiry
    if (CaptchaService.shared().isExpired(this.captchaData.expires_at)) {
      Toast.error('验证码已过期，请刷新');
      await this.refreshCaptcha();
      return;
    }

    this.smsLoading = true;
    this.registerStatus = RegisterStatus.sendingSMS;
    this.notifyListener();

    try {
      const captchaRequest = CaptchaService.shared().createCaptchaRequest(
        this.captchaData.session_id,
        this.captchaData.captcha_type,
        x,
        y
      );

      const response = await WKApp.apiClient.post('member/sms/registercode', {
        phone: this.pendingFormData.values.phone,
        zone: this.formValues.values.zone,
        app_name: WKApp.config.appName,
        captcha: captchaRequest,
      });

      if (response) {
        // Check if phone already exists
        if (response.exist === 1) {
          Toast.error('该手机号已被注册');
          this.registerStatus = RegisterStatus.failed;
          this.showCaptcha = false;
          this.captchaData = null;
          this.pendingFormData = null;
          return;
        }

        // SMS sent successfully
        this.startCountdown();
        this.registerStatus = RegisterStatus.waitingVerify;
        this.showCaptcha = false;
        this.captchaData = null;
        this.pendingFormData = null;
        
        if (WKApp.shared.smsVerificationEnabled) {
          this.smsVerificationEnabled = true;
        }
        
        Toast.success('验证码已发送');
      }
    } catch (error: any) {
      console.error('发送短信验证码失败:', error);
      Toast.error(error?.msg || '验证码验证失败');
      
      // Refresh captcha on error
      await this.refreshCaptcha();
    } finally {
      this.smsLoading = false;
      this.notifyListener();
    }
  }

  // 4. Register
  async register(formData: any) {
    if (this.registerLoading) return;

    this.registerLoading = true;
    this.registerStatus = RegisterStatus.registering;
    this.notifyListener();

    try {
      const device = this.getDevice();
      const requestData: any = {
        name: formData.name,
        zone: formData.zone,
        phone: formData.phone,
        code: formData.verifyCode, // SMS code
        password: formData.password,
        flag: 0, // mobile/app
        device: device,
      };

      // Invite code is optional
      if (formData.inviteCode && formData.inviteCode.trim()) {
        requestData.invite_code = formData.inviteCode;
      }

      const response = await WKApp.apiClient.post('/register', requestData);

      if (response) {
        if (response?.status === 400) {
          throw new Error(response?.msg || '注册失败');
        }
        this.registerSuccess(response);
      }
    } catch (error: any) {
      console.error('注册失败:', error);
      Toast.error(error?.msg || '注册失败');
      this.registerStatus = RegisterStatus.failed;
    } finally {
      this.registerLoading = false;
      this.notifyListener();
    }
  }

  // 5. Register Success
  registerSuccess(data: any) {
    this.registerStatus = RegisterStatus.success;
    this.notifyListener();
    console.log('注册成功:', data);
  }

  // Countdown timer
  private startCountdown() {
    this.smsCountdown = 60;
    this.notifyListener();

    this._countdownTimer = setInterval(() => {
      this.smsCountdown--;
      this.notifyListener();

      if (this.smsCountdown <= 0) {
        this.clearCountdown();
      }
    }, 1000);
  }

  private clearCountdown() {
    if (this._countdownTimer) {
      clearInterval(this._countdownTimer);
      this._countdownTimer = undefined;
    }
    this.smsCountdown = 0;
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

## Captcha System

### 🎯 Slider Captcha

QGIM sử dụng **slider captcha** để xác thực người dùng thật:

```typescript
export interface CaptchaEntity {
  session_id: string;      // Unique session
  captcha_type: string;    // "slide" hoặc "click"
  image: string;           // Base64 encoded image
  thumb: string;           // Base64 thumb for slider
  expires_at: number;      // Timestamp expiry
}

export interface CaptchaRequest {
  session_id: string;
  type: string;
  x: number;               // X coordinate (slider position)
  y: number;               // Y coordinate
}
```

### 🔧 CaptchaService

**File:** `packages/tsdaodaobase/src/Service/CaptchaService.ts`

```typescript
export default class CaptchaService {
  private static instance: CaptchaService;
  
  static shared(): CaptchaService {
    if (!CaptchaService.instance) {
      CaptchaService.instance = new CaptchaService();
    }
    return CaptchaService.instance;
  }

  // Generate new captcha
  async generate(): Promise<CaptchaEntity> {
    const response = await WKApp.apiClient.get('/captcha/generate');
    return {
      session_id: response.session_id,
      captcha_type: response.captcha_type || 'slide',
      image: response.image,
      thumb: response.thumb,
      expires_at: response.expires_at,
    };
  }

  // Create verification request
  createCaptchaRequest(
    sessionId: string,
    type: string,
    x: number,
    y: number
  ): CaptchaRequest {
    return {
      session_id: sessionId,
      type: type,
      x: Math.round(x),
      y: Math.round(y),
    };
  }

  // Check if captcha expired
  isExpired(expiresAt: number): boolean {
    return Date.now() > expiresAt;
  }
}
```

### 💻 SliderCaptcha Component

**File:** `packages/tsdaodaologin/src/components/SliderCaptcha.tsx`

```tsx
interface SliderCaptchaProps {
  captchaData: CaptchaEntity | null;
  onSuccess: (x: number, y: number) => void;
  onRefresh: () => void;
}

const SliderCaptcha: React.FC<SliderCaptchaProps> = ({
  captchaData,
  onSuccess,
  onRefresh,
}) => {
  const [sliderPosition, setSliderPosition] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragEnd = () => {
    setIsDragging(false);
    
    if (captchaData) {
      // Call success with slider position
      onSuccess(sliderPosition, 0);
    }
  };

  return (
    <div className="captcha-container">
      {/* Background Image */}
      <div className="captcha-image">
        <img 
          src={`data:image/png;base64,${captchaData?.image}`} 
          alt="Captcha" 
        />
        
        {/* Slider Thumb */}
        <div 
          className="captcha-thumb"
          style={{ left: `${sliderPosition}px` }}
        >
          <img 
            src={`data:image/png;base64,${captchaData?.thumb}`} 
            alt="Thumb" 
          />
        </div>
      </div>

      {/* Slider Track */}
      <div className="captcha-slider">
        <div
          className="slider-track"
          onMouseDown={() => setIsDragging(true)}
          onMouseMove={(e) => {
            if (isDragging) {
              setSliderPosition(e.clientX);
            }
          }}
          onMouseUp={handleDragEnd}
        >
          <div 
            className="slider-button"
            style={{ left: `${sliderPosition}px` }}
          >
            →
          </div>
        </div>
      </div>

      {/* Refresh Button */}
      <button onClick={onRefresh} className="captcha-refresh">
        ↻ 刷新
      </button>
    </div>
  );
};
```

---

## API Reference

### 1. **Search By Code**

**Endpoint:** `POST /searchByCode`  
**Auth:** None (public)  
**Purpose:** Verify invite code validity

```typescript
// Request
interface SearchByCodeRequest {
  invite_code: string;
}

// Response
interface SearchByCodeRoot {
  status: number;      // 200 = success
  data: string;        // "0" = SMS off, "1" = SMS on
}

// Usage
const result = await WKApp.apiClient.post('/searchByCode', {
  invite_code: 'ABC123'
});
```

### 2. **Generate Captcha**

**Endpoint:** `GET /captcha/generate`  
**Auth:** None  
**Purpose:** Get slider captcha

```typescript
// Response
interface CaptchaResponse {
  session_id: string;
  captcha_type: string;    // "slide"
  image: string;           // Base64
  thumb: string;           // Base64
  expires_at: number;      // Timestamp
}

// Usage
const captcha = await CaptchaService.shared().generate();
```

### 3. **Send Register SMS**

**Endpoint:** `POST /member/sms/registercode`  
**Auth:** None  
**Purpose:** Send SMS verification code

```typescript
// Request
interface RegisterSMSRequest {
  phone: string;
  zone: string;          // "+0086"
  app_name: string;
  captcha: {
    session_id: string;
    type: string;
    x: number;
    y: number;
  };
}

// Response
interface RegisterSMSResponse {
  exist: number;         // 0 = not exist, 1 = already registered
  // If exist === 0, SMS is sent
}

// Usage
const response = await WKApp.apiClient.post('member/sms/registercode', {
  phone: '13800138000',
  zone: '0086',
  app_name: 'QGIM',
  captcha: captchaRequest
});
```

### 4. **Register**

**Endpoint:** `POST /register`  
**Auth:** None  
**Purpose:** Create new user account

```typescript
// Request
interface RegisterRequest {
  name: string;
  zone: string;
  phone: string;
  code: string;          // SMS verification code
  password: string;
  invite_code?: string;  // Optional
  flag: number;          // 0=app, 1=mobile, 2=pc
  device: {
    device_id: string;
    device_name: string;
    device_model: string;
  };
}

// Response
interface RegisterResponse {
  uid: string;
  token: string;
  name: string;
  short_no: string;
  app_id: string;
  sex: number;
  // ... other user info
}

// Usage
const response = await WKApp.apiClient.post('/register', {
  name: '张三',
  zone: '0086',
  phone: '13800138000',
  code: '123456',
  password: 'password123',
  invite_code: 'ABC123',
  flag: 2,
  device: {
    device_id: 'device-uuid',
    device_name: 'Chrome',
    device_model: 'MacOS'
  }
});
```

---

## State Transitions

### RegisterVM Status Flow

```
initial
  ↓ (user clicks "Send SMS")
loadingCaptcha
  ↓ (captcha loaded)
showingCaptcha
  ↓ (user completes slider)
sendingSMS
  ↓ (SMS sent successfully)
waitingVerify
  ↓ (user submits form)
registering
  ↓ (success)
success → Navigate to login
  ↓ (error)
failed → Show error message
```

---

## Next Steps

Trong phần tiếp theo, chúng ta sẽ tìm hiểu:
- QR Code Login với polling mechanism
- Phone/Password Login với captcha
- Token management sau khi login thành công

[Phần 3: Login Methods →](./LOGIN_FLOW_PART_3_LOGIN_METHODS.md)

---

[← Phần 1: Tổng quan](./LOGIN_FLOW_PART_1_OVERVIEW.md) | [Mục lục](./LOGIN_FLOW_DOCUMENTATION.md) | [Phần 3: Login Methods →](./LOGIN_FLOW_PART_3_LOGIN_METHODS.md)
