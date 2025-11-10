import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader } from "~/components/ui/card";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import { MessageCircle, Eye, EyeOff } from "lucide-react";
import { motion } from "motion/react";
import { useForm } from "react-hook-form";
import illustrationImage from "~/assets/f5a349e777e13bfb702e5aa66b4164e9dc33e9a5.png";
import { useTranslation } from "react-i18next";
import { ThemeLanguageSwitcher } from "~/components/ThemeLanguageSwitcher";

interface RegisterViewProps {
  inviteCode: string;
  onRegister: () => void;
  onBackToInviteCode?: () => void;
}

const countryCodes = [
  { code: "+86", country: "China", flag: "🇨🇳" },
  { code: "+1", country: "USA", flag: "🇺🇸" },
  { code: "+84", country: "Vietnam", flag: "🇻🇳" },
  { code: "+44", country: "UK", flag: "🇬🇧" },
  { code: "+81", country: "Japan", flag: "🇯🇵" },
  { code: "+82", country: "Korea", flag: "🇰🇷" },
  { code: "+65", country: "Singapore", flag: "🇸🇬" },
];

interface RegisterFormData {
  name: string;
  countryCode: string;
  phone: string;
  verificationCode: string;
  password: string;
}

export function RegisterView({
  inviteCode,
  onRegister,
  onBackToInviteCode,
}: RegisterViewProps) {
  const [countryCode, setCountryCode] = useState("+84");
  const [showPassword, setShowPassword] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [isCodeSent, setIsCodeSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState("");
  
  const { t } = useTranslation('auth');

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<RegisterFormData>({
    defaultValues: {
      countryCode: "+84",
    },
  });

  const phoneValue = watch("phone");

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(
        () => setCountdown(countdown - 1),
        1000,
      );
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [countdown]);

  const handleSendVerificationCode = () => {
    if (!phoneValue || phoneValue.length < 7) {
      return;
    }

    // Mock: Send SMS verification code
    setIsCodeSent(true);
    setCountdown(60);
  };

  const onSubmit = async (data: RegisterFormData) => {
    setIsLoading(true);
    setLoadingMessage(t("creatingAccount", "creatingAccount"));

    try {
      // Mock registration API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      console.log("Registration data:", {
        ...data,
        countryCode,
        inviteCode,
      });

      // Auto-login after successful registration
      setLoadingMessage(t("loggingIn", "loggingIn"));
      
      // Mock auto-login API call with the phone and password
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      console.log("Auto-login with:", {
        phone: countryCode + data.phone,
        password: data.password,
      });

      // Success - navigate to chat
      onRegister();
    } catch (error) {
      console.error("Registration error:", error);
      setIsLoading(false);
      // Here you would show an error message
    }
  };

  return (
    <div className="min-h-screen flex bg-cyan-50 dark:bg-gray-950 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large Circles */}
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-blue-200/40 dark:bg-blue-900/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-cyan-200/40 dark:bg-cyan-900/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-indigo-200/30 dark:bg-indigo-900/15 rounded-full blur-3xl"></div>

        {/* Geometric Shapes */}
        <div className="absolute top-20 right-20 w-32 h-32 border-2 border-cyan-300/40 dark:border-cyan-700/30 rounded-3xl rotate-12"></div>
        <div className="absolute bottom-32 left-32 w-24 h-24 border-2 border-blue-300/40 dark:border-blue-700/30 rounded-2xl -rotate-12"></div>
        <div className="absolute top-1/2 left-20 w-16 h-16 bg-cyan-300/30 dark:bg-cyan-800/20 rounded-xl rotate-45"></div>
        <div className="absolute top-40 right-1/3 w-20 h-20 bg-blue-300/30 dark:bg-blue-800/20 rounded-full"></div>
        <div className="absolute bottom-1/4 right-1/4 w-28 h-28 border-2 border-indigo-300/30 dark:border-indigo-700/20 rounded-full"></div>
        <div className="absolute top-2/3 left-1/4 w-12 h-12 bg-indigo-300/25 dark:bg-indigo-800/15 rounded-lg -rotate-6"></div>

        {/* Dotted Pattern Grid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(6, 182, 212, 0.08) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        ></div>

        {/* Line Patterns */}
        <div className="absolute top-0 right-0 w-96 h-96 opacity-30 dark:opacity-20">
          <svg className="w-full h-full" viewBox="0 0 200 200">
            <line
              x1="0"
              y1="20"
              x2="200"
              y2="20"
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-cyan-400 dark:text-cyan-600"
            />
            <line
              x1="0"
              y1="60"
              x2="200"
              y2="60"
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-blue-400 dark:text-blue-600"
            />
            <line
              x1="0"
              y1="100"
              x2="200"
              y2="100"
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-cyan-400 dark:text-cyan-600"
            />
            <line
              x1="0"
              y1="140"
              x2="200"
              y2="140"
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-blue-400 dark:text-blue-600"
            />
            <line
              x1="0"
              y1="180"
              x2="200"
              y2="180"
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-cyan-400 dark:text-cyan-600"
            />
          </svg>
        </div>

        <div className="absolute bottom-0 left-0 w-80 h-80 opacity-30 dark:opacity-20 rotate-90">
          <svg className="w-full h-full" viewBox="0 0 200 200">
            <line
              x1="0"
              y1="30"
              x2="200"
              y2="30"
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-blue-400 dark:text-blue-600"
            />
            <line
              x1="0"
              y1="70"
              x2="200"
              y2="70"
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-cyan-400 dark:text-cyan-600"
            />
            <line
              x1="0"
              y1="110"
              x2="200"
              y2="110"
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-blue-400 dark:text-blue-600"
            />
            <line
              x1="0"
              y1="150"
              x2="200"
              y2="150"
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-cyan-400 dark:text-cyan-600"
            />
          </svg>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center relative z-10 p-4 lg:p-8">
        <div className="w-full max-w-lg">
          {/* Theme & Language Switchers - Top Right */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute top-6 right-6 z-30"
          >
            <ThemeLanguageSwitcher />
          </motion.div>

          {/* Logo & Branding - Above Card */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 text-center relative z-20"
          >
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-600/30">
                <MessageCircle
                  className="w-7 h-7 text-white"
                  strokeWidth={2}
                />
              </div>
              <h1 className="text-3xl text-gray-900 dark:text-white">
                {t("appName", "appName")}
              </h1>
            </div>
            <p className="text-gray-600 dark:text-gray-400">
              {t("createAccountSubtitle", "createAccountSubtitle")}
            </p>
          </motion.div>

          {/* Registration Form */}
          <div className="relative">
            {/* Background Image Layer - Behind Card */}
            <div className="absolute inset-0 -inset-x-8 -inset-y-8 flex items-center justify-center pointer-events-none">
              <div className="w-full max-w-xl aspect-square opacity-15 dark:opacity-10">
                <img
                  src={illustrationImage}
                  alt="Chat Network Illustration"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            {/* Card - On Top */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative z-10"
            >
              <Card className="border border-white/60 dark:border-gray-700/40 bg-white/70 dark:bg-gray-900/70 backdrop-blur-3xl shadow-2xl rounded-3xl overflow-hidden">
                <CardHeader className="space-y-4 pb-4 pt-8 px-8">
                  <div className="flex flex-col items-center text-center">
                    <h2 className="text-3xl text-gray-900 dark:text-white">
                      {t("createAccount", "createAccount")}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">
                      {t("createAccountSubtitle", "createAccountSubtitle")}
                    </p>
                  </div>
                </CardHeader>

                <CardContent className="px-8 pb-8">
                  <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                  >
                    {/* Name */}
                    <div className="space-y-2">
                      <Label
                        htmlFor="name"
                        className="text-gray-700 dark:text-gray-300"
                      >
                        {t("fullName", "fullName")}{" "}
                        <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="name"
                        type="text"
                        placeholder={t("enterFullName", "enterFullName")}
                        className="h-12 border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 rounded-xl px-4 focus-visible:border-blue-500 focus-visible:ring-blue-500/20"
                        {...register("name", {
                          required: t("nameRequired", "nameRequired"),
                          minLength: {
                            value: 2,
                            message: t("nameMinLength", "nameMinLength"),
                          },
                          maxLength: {
                            value: 20,
                            message: t("nameMaxLength", "nameMaxLength"),
                          },
                        })}
                      />
                      {errors.name && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-sm text-red-600 dark:text-red-400"
                        >
                          {errors.name.message}
                        </motion.p>
                      )}
                    </div>

                    {/* Phone */}
                    <div className="space-y-2">
                      <Label
                        htmlFor="phone"
                        className="text-gray-700 dark:text-gray-300"
                      >
                        {t("phoneNumber", "phoneNumber")}{" "}
                        <span className="text-red-500">*</span>
                      </Label>
                      <div className="flex gap-2">
                        <Select
                          value={countryCode}
                          onValueChange={setCountryCode}
                        >
                          <SelectTrigger className="w-[110px] h-12! border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 rounded-xl focus:border-blue-500 focus:ring-blue-500/20">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {countryCodes.map((item) => (
                              <SelectItem
                                key={item.code}
                                value={item.code}
                              >
                                <span className="flex items-center gap-2">
                                  <span>{item.flag}</span>
                                  <span>{item.code}</span>
                                </span>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder={t("enterPhoneNumber", "enterPhoneNumber")}
                          className="flex-1 h-12 border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 rounded-xl px-4 focus-visible:border-blue-500 focus-visible:ring-blue-500/20"
                          {...register("phone", {
                            required: t("phoneRequired", "phoneRequired"),
                            pattern: {
                              value: /^[0-9]+$/,
                              message: t("phoneOnlyNumbers", "phoneOnlyNumbers"),
                            },
                            minLength: {
                              value: 7,
                              message: t("phoneMinLength", "phoneMinLength"),
                            },
                            maxLength: {
                              value: 15,
                              message: t("phoneMaxLength", "phoneMaxLength"),
                            },
                          })}
                        />
                      </div>
                      {errors.phone && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-sm text-red-600 dark:text-red-400"
                        >
                          {errors.phone.message}
                        </motion.p>
                      )}
                    </div>

                    {/* Verification Code */}
                    <div className="space-y-2">
                      <Label
                        htmlFor="verificationCode"
                        className="text-gray-700 dark:text-gray-300"
                      >
                        {t("verificationCode", "verificationCode")}{" "}
                        <span className="text-red-500">*</span>
                      </Label>
                      <div className="flex gap-2">
                        <Input
                          id="verificationCode"
                          type="text"
                          placeholder={t("enterVerificationCode", "enterVerificationCode")}
                          className="flex-1 h-12 border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 rounded-xl px-4 focus-visible:border-blue-500 focus-visible:ring-blue-500/20"
                          {...register("verificationCode", {
                            required: t("codeRequired", "codeRequired"),
                          })}
                        />
                        <Button
                          type="button"
                          variant="outline"
                          onClick={handleSendVerificationCode}
                          disabled={
                            countdown > 0 ||
                            !phoneValue ||
                            phoneValue.length < 7
                          }
                          className="h-12 px-6 border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-xl min-w-[120px]"
                        >
                          {countdown > 0
                            ? `${countdown}s`
                            : isCodeSent
                              ? t("resend", "resend")
                              : t("sendCode", "sendCode")}
                        </Button>
                      </div>
                      {errors.verificationCode && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-sm text-red-600 dark:text-red-400"
                        >
                          {errors.verificationCode.message}
                        </motion.p>
                      )}
                    </div>

                    {/* Password */}
                    <div className="space-y-2">
                      <Label
                        htmlFor="password"
                        className="text-gray-700 dark:text-gray-300"
                      >
                        {t("password", "password")}{" "}
                        <span className="text-red-500">*</span>
                      </Label>
                      <div className="relative">
                        <Input
                          id="password"
                          type={
                            showPassword ? "text" : "password"
                          }
                          placeholder={t("enterPassword", "enterPassword")}
                          className="pr-12 h-12 border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 rounded-xl px-4 focus-visible:border-blue-500 focus-visible:ring-blue-500/20"
                          {...register("password", {
                            required: t("passwordRequired", "passwordRequired"),
                            minLength: {
                              value: 6,
                              message: t("passwordMinLength", "passwordMinLength"),
                            },
                            maxLength: {
                              value: 20,
                              message: t("passwordMaxLength", "passwordMaxLength"),
                            },
                          })}
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setShowPassword(!showPassword)
                          }
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 transition-colors"
                        >
                          {showPassword ? (
                            <EyeOff className="w-5 h-5" />
                          ) : (
                            <Eye className="w-5 h-5" />
                          )}
                        </button>
                      </div>
                      {errors.password && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-sm text-red-600 dark:text-red-400"
                        >
                          {errors.password.message}
                        </motion.p>
                      )}
                    </div>

                    {/* Company Code (readonly) */}
                    <div className="space-y-2">
                      <Label
                        htmlFor="companyCode"
                        className="text-gray-700 dark:text-gray-300"
                      >
                        {t("companyCode", "companyCode")}
                      </Label>
                      <Input
                        id="companyCode"
                        type="text"
                        value={inviteCode}
                        readOnly
                        className="h-12 border-2 border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 rounded-xl px-4 cursor-not-allowed text-gray-600 dark:text-gray-400"
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white transition-all duration-200 rounded-xl shadow-lg shadow-blue-600/30 hover:shadow-xl hover:shadow-blue-600/40 mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isLoading ? t("pleaseWait", "pleaseWait") : t("createAccount", "createAccount")}
                    </Button>
                  </form>

                  {/* Back to Invite Code link */}
                  {onBackToInviteCode && (
                    <div className="mt-6 text-center">
                      <button
                        type="button"
                        onClick={onBackToInviteCode}
                        disabled={isLoading}
                        className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors disabled:opacity-50"
                      >
                        {t("backToInviteCode", "backToInviteCode")}
                      </button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Loading Overlay */}
      {isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-white dark:bg-gray-900 rounded-3xl p-8 shadow-2xl max-w-sm mx-4"
          >
            <div className="flex flex-col items-center text-center">
              {/* Animated Spinner */}
              <div className="relative w-16 h-16 mb-6">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-0 border-4 border-blue-200 dark:border-blue-800 border-t-blue-600 dark:border-t-blue-400 rounded-full"
                />
              </div>

              {/* Loading Message */}
              <motion.h3
                key={loadingMessage}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xl text-gray-900 dark:text-white mb-2"
              >
                {loadingMessage}
              </motion.h3>
              <p className="text-gray-600 dark:text-gray-400">
                {t("onlyTakesMoment", "onlyTakesMoment")}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}