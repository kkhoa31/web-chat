import React, { useState } from "react";
import { Card, CardContent, CardHeader } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "./ui/tabs";
import {
  MessageCircle,
  RefreshCw,
  Eye,
  EyeOff,
} from "lucide-react";
// import illustrationImage from "~/assets/f5a349e777e13bfb702e5aa66b4164e9dc33e9a5.png";
import { motion, AnimatePresence } from "motion/react";
import { useLanguage } from "../lib/contexts/LanguageContext";
import { useTranslation } from "../lib/translations";
import { ThemeLanguageSwitcher } from "./ThemeLanguageSwitcher";

interface LoginViewProps {
  onLogin: () => void;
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

// Mock QR Code SVG
const QRCodePlaceholder = () => (
  <svg viewBox="0 0 200 200" className="w-full h-full">
    <rect width="200" height="200" fill="white" />

    {/* Top-left corner */}
    <rect x="10" y="10" width="60" height="60" fill="black" />
    <rect x="20" y="20" width="40" height="40" fill="white" />
    <rect x="30" y="30" width="20" height="20" fill="black" />

    {/* Top-right corner */}
    <rect x="130" y="10" width="60" height="60" fill="black" />
    <rect x="140" y="20" width="40" height="40" fill="white" />
    <rect x="150" y="30" width="20" height="20" fill="black" />

    {/* Bottom-left corner */}
    <rect x="10" y="130" width="60" height="60" fill="black" />
    <rect x="20" y="140" width="40" height="40" fill="white" />
    <rect x="30" y="150" width="20" height="20" fill="black" />

    {/* Random data pattern */}
    <rect x="90" y="90" width="10" height="10" fill="black" />
    <rect x="110" y="90" width="10" height="10" fill="black" />
    <rect x="90" y="110" width="10" height="10" fill="black" />
    <rect x="100" y="100" width="10" height="10" fill="black" />
    <rect x="80" y="100" width="10" height="10" fill="black" />
    <rect x="120" y="100" width="10" height="10" fill="black" />

    {/* More data blocks */}
    <rect x="80" y="20" width="10" height="10" fill="black" />
    <rect x="90" y="30" width="10" height="10" fill="black" />
    <rect x="100" y="20" width="10" height="10" fill="black" />
    <rect x="110" y="30" width="10" height="10" fill="black" />

    <rect x="20" y="80" width="10" height="10" fill="black" />
    <rect x="30" y="90" width="10" height="10" fill="black" />
    <rect x="40" y="80" width="10" height="10" fill="black" />
    <rect x="50" y="100" width="10" height="10" fill="black" />

    <rect x="130" y="80" width="10" height="10" fill="black" />
    <rect x="140" y="90" width="10" height="10" fill="black" />
    <rect x="150" y="80" width="10" height="10" fill="black" />
    <rect x="160" y="100" width="10" height="10" fill="black" />
    <rect x="170" y="90" width="10" height="10" fill="black" />

    <rect x="80" y="130" width="10" height="10" fill="black" />
    <rect x="90" y="140" width="10" height="10" fill="black" />
    <rect x="100" y="150" width="10" height="10" fill="black" />
    <rect x="110" y="140" width="10" height="10" fill="black" />
    <rect x="120" y="160" width="10" height="10" fill="black" />
    <rect x="130" y="150" width="10" height="10" fill="black" />
  </svg>
);

export function LoginView({
  onLogin,
  onBackToInviteCode,
}: LoginViewProps) {
  const [countryCode, setCountryCode] = useState("+86");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [qrKey, setQrKey] = useState(0);
  const [activeTab, setActiveTab] = useState("phone");
  const [isLoading, setIsLoading] = useState(false);
  const [isTabLoading, setIsTabLoading] = useState(false);
  
  const { language } = useLanguage();
  const t = useTranslation(language);

  const handlePhoneLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login logic
    if (phoneNumber && password) {
      setIsLoading(true);
      // Simulate login API call
      setTimeout(() => {
        onLogin();
      }, 2000); // 2 second delay for loading animation
    }
  };

  const refreshQRCode = () => {
    setQrKey((prev) => prev + 1);
  };

  const handleTabChange = async (newTab: string) => {
    if (newTab === activeTab) return;
    
    setIsTabLoading(true);
    
    // Simulate loading delay for smooth transition
    await new Promise(resolve => setTimeout(resolve, 300));
    
    setActiveTab(newTab);
    setIsTabLoading(false);
  };

  return (
    <div className="min-h-screen flex bg-cyan-50 dark:bg-gray-950 relative overflow-hidden">
      {/* Loading Overlay */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-white/80 dark:bg-gray-950/80 backdrop-blur-sm z-50 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl p-8 flex flex-col items-center gap-6 border border-gray-200/50 dark:border-gray-700/50"
            >
              {/* Animated Logo */}
              <motion.div
                animate={{ 
                  rotate: [0, 360],
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-600/30"
              >
                <MessageCircle className="w-8 h-8 text-white" strokeWidth={2} />
              </motion.div>

              {/* Loading Text */}
              <div className="text-center">
                <h3 className="text-xl mb-2 dark:text-white">
                  {t.loggingIn || "Logging you in..."}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {t.pleaseWait || "Please wait a moment"}
                </p>
              </div>

              {/* Loading Dots */}
              <div className="flex gap-2">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.3, 1, 0.3]
                    }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      delay: i * 0.2
                    }}
                    className="w-2 h-2 bg-blue-600 rounded-full"
                  />
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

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
          <div className="mb-6 text-center relative z-20">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-600/30">
                <MessageCircle
                  className="w-7 h-7 text-white"
                  strokeWidth={2}
                />
              </div>
              <h1 className="text-3xl text-gray-900 dark:text-white">
                {t.appName}
              </h1>
            </div>
            <p className="text-gray-600 dark:text-gray-400">
              {t.realTimeCommunication}
            </p>
          </div>

          {/* Login Form with Background Image Layer */}
          <div className="relative">
            {/* Background Image Layer - Behind Card */}
            <div className="absolute inset-0 -inset-x-8 -inset-y-8 flex items-center justify-center pointer-events-none">
              <div className="w-full max-w-xl aspect-square opacity-15 dark:opacity-10">
                {/* Placeholder for illustration image */}
                <div className="w-full h-full bg-linear-to-br from-blue-200/30 to-cyan-200/30 dark:from-blue-800/20 dark:to-cyan-800/20 rounded-3xl flex items-center justify-center">
                  <MessageCircle className="w-32 h-32 text-blue-400/50 dark:text-blue-600/30" />
                </div>
              </div>
            </div>

            {/* Login Card - On Top */}
            <div className="relative z-10">
              <Card className="border border-white/60 dark:border-gray-700/40 bg-white/70 dark:bg-gray-900/70 backdrop-blur-3xl shadow-2xl rounded-3xl overflow-hidden">
                <CardHeader className="space-y-4 pb-4 pt-8 px-8">
                  <div className="flex flex-col items-center text-center">
                    <h2 className="text-3xl text-gray-900 dark:text-white">
                      {t.welcomeBack}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">
                      {t.signInToContinue}
                    </p>
                  </div>
                </CardHeader>

                <CardContent className="px-8 pb-8">
                  <Tabs
                    value={activeTab}
                    onValueChange={handleTabChange}
                    className="w-full"
                  >
                    <TabsList className="grid w-full grid-cols-2 mb-6 bg-gray-100 dark:bg-gray-800/50 p-1 rounded-xl h-12">
                      <TabsTrigger
                        value="phone"
                        disabled={isTabLoading}
                        className="rounded-lg data-[state=active]:bg-white dark:data-[state=active]:bg-gray-700 data-[state=active]:shadow-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed relative"
                      >
                        <span className={isTabLoading && activeTab !== "phone" ? "opacity-50" : ""}>
                          {t.phoneLogin}
                        </span>
                        {isTabLoading && activeTab === "phone" && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin opacity-70"></div>
                          </div>
                        )}
                      </TabsTrigger>
                      <TabsTrigger
                        value="qrcode"
                        disabled={isTabLoading}
                        className="rounded-lg data-[state=active]:bg-white dark:data-[state=active]:bg-gray-700 data-[state=active]:shadow-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed relative"
                      >
                        <span className={isTabLoading && activeTab !== "qrcode" ? "opacity-50" : ""}>
                          {t.qrCode}
                        </span>
                        {isTabLoading && activeTab === "qrcode" && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin opacity-70"></div>
                          </div>
                        )}
                      </TabsTrigger>
                    </TabsList>

                    <div className="relative">
                      {/* Tab Loading Overlay */}
                      <AnimatePresence>
                        {isTabLoading && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="absolute inset-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm z-10 flex items-center justify-center rounded-xl"
                          >
                            <motion.div
                              initial={{ scale: 0.8, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{ delay: 0.1 }}
                              className="flex flex-col items-center gap-3"
                            >
                              <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                              <span className="text-sm text-gray-600 dark:text-gray-400">
                                {t.loading || "Loading..."}
                              </span>
                            </motion.div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <AnimatePresence mode="wait">
                        {activeTab === "phone" && !isTabLoading && (
                          <motion.div
                            key="phone"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{
                              duration: 0.3,
                              ease: "easeInOut",
                            }}
                          >
                            <TabsContent
                              value="phone"
                              className="mt-0"
                            >
                              <form
                                onSubmit={handlePhoneLogin}
                                className="space-y-4"
                              >
                                <div className="space-y-2">
                                  <Label
                                    htmlFor="phone"
                                    className="text-gray-700 dark:text-gray-300"
                                  >
                                    {t.phoneNumber}
                                  </Label>
                                  <div className="flex gap-2">
                                    <Select
                                      value={countryCode}
                                      onValueChange={
                                        setCountryCode
                                      }
                                    >
                                      <SelectTrigger className="w-[110px] h-12! border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 rounded-xl focus:border-blue-500 focus:ring-blue-500/20">
                                        <SelectValue />
                                      </SelectTrigger>
                                      <SelectContent>
                                        {countryCodes.map(
                                          (item) => (
                                            <SelectItem
                                              key={item.code}
                                              value={item.code}
                                            >
                                              <span className="flex items-center gap-2">
                                                <span>
                                                  {item.flag}
                                                </span>
                                                <span>
                                                  {item.code}
                                                </span>
                                              </span>
                                            </SelectItem>
                                          ),
                                        )}
                                      </SelectContent>
                                    </Select>
                                    <Input
                                      id="phone"
                                      type="tel"
                                      placeholder={t.enterPhoneNumber}
                                      value={phoneNumber}
                                      onChange={(e) =>
                                        setPhoneNumber(
                                          e.target.value,
                                        )
                                      }
                                      className="flex-1 h-12 border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 rounded-xl px-4 focus-visible:border-blue-500 focus-visible:ring-blue-500/20"
                                      required
                                    />
                                  </div>
                                </div>

                                <div className="space-y-2">
                                  <Label
                                    htmlFor="password"
                                    className="text-gray-700 dark:text-gray-300"
                                  >
                                    {t.password}
                                  </Label>
                                  <div className="relative">
                                    <Input
                                      id="password"
                                      type={
                                        showPassword
                                          ? "text"
                                          : "password"
                                      }
                                      placeholder={t.enterPassword}
                                      value={password}
                                      onChange={(e) =>
                                        setPassword(
                                          e.target.value,
                                        )
                                      }
                                      className="pr-12 h-12 border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 rounded-xl px-4 focus-visible:border-blue-500 focus-visible:ring-blue-500/20"
                                      required
                                    />
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setShowPassword(
                                          !showPassword,
                                        )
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
                                </div>

                                <Button
                                  type="submit"
                                  disabled={isLoading}
                                  className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white transition-all duration-200 rounded-xl shadow-lg shadow-blue-600/30 hover:shadow-xl hover:shadow-blue-600/40 mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                  {isLoading ? t.loggingIn || "Logging in..." : t.login}
                                </Button>
                              </form>
                            </TabsContent>
                          </motion.div>
                        )}

                        {activeTab === "qrcode" && !isTabLoading && (
                          <motion.div
                            key="qrcode"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{
                              duration: 0.3,
                              ease: "easeInOut",
                            }}
                          >
                            <TabsContent
                              value="qrcode"
                              className="mt-0"
                            >
                              <div className="space-y-6">
                                <div className="flex flex-col items-center">
                                  <div className="w-56 h-56 bg-white dark:bg-gray-800 p-4 rounded-2xl border-2 border-gray-200 dark:border-gray-700 shadow-lg">
                                    <QRCodePlaceholder
                                      key={qrKey}
                                    />
                                  </div>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    className="mt-6 gap-2 h-10 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800"
                                    onClick={refreshQRCode}
                                  >
                                    <RefreshCw className="w-4 h-4" />
                                    Refresh QR Code
                                  </Button>
                                </div>

                                <div className="bg-blue-50/80 dark:bg-blue-950/30 rounded-xl p-5 text-center border border-blue-100 dark:border-blue-900/30">
                                  <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                                    {t.scanQRCode}
                                  </p>
                                </div>
                              </div>
                            </TabsContent>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </Tabs>

                  {/* Back to Invite Code link */}
                  {onBackToInviteCode && (
                    <div className="mt-6 text-center">
                      <button
                        type="button"
                        onClick={onBackToInviteCode}
                        className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                      >
                        {t.backToInviteCode}
                      </button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}