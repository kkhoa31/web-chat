import { useState } from 'react';
import { Card, CardContent, CardHeader } from '~/components/ui/card';
import { Button } from '~/components/ui/button';
import { Input } from '~/components/ui/input';
import { Label } from '~/components/ui/label';
import { MessageCircle, ArrowRight, LogIn } from 'lucide-react';
import { motion } from 'motion/react';
import illustrationImage from '~/assets/f5a349e777e13bfb702e5aa66b4164e9dc33e9a5.png';
import { useTranslation } from 'react-i18next';
import { ThemeLanguageSwitcher } from '~/components/ThemeLanguageSwitcher';

interface InviteCodeViewProps {
  onInviteCodeSubmit: (code: string) => void;
  onNavigateToLogin: () => void;
}

export function InviteCodeView({ onInviteCodeSubmit, onNavigateToLogin }: InviteCodeViewProps) {
  const [inviteCode, setInviteCode] = useState('');
  const [error, setError] = useState('');
  const { t } = useTranslation('auth');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!inviteCode.trim()) {
      setError(t('pleaseEnterInviteCode', 'Please enter an invite code'));
      return;
    }

    // Mock validation - in real app, this would be an API call
    if (inviteCode.length < 6) {
      setError(t('invalidInviteCode', 'Invalid invite code'));
      return;
    }

    onInviteCodeSubmit(inviteCode);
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
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, rgba(6, 182, 212, 0.08) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}></div>
        
        {/* Line Patterns */}
        <div className="absolute top-0 right-0 w-96 h-96 opacity-30 dark:opacity-20">
          <svg className="w-full h-full" viewBox="0 0 200 200">
            <line x1="0" y1="20" x2="200" y2="20" stroke="currentColor" strokeWidth="0.5" className="text-cyan-400 dark:text-cyan-600" />
            <line x1="0" y1="60" x2="200" y2="60" stroke="currentColor" strokeWidth="0.5" className="text-blue-400 dark:text-blue-600" />
            <line x1="0" y1="100" x2="200" y2="100" stroke="currentColor" strokeWidth="0.5" className="text-cyan-400 dark:text-cyan-600" />
            <line x1="0" y1="140" x2="200" y2="140" stroke="currentColor" strokeWidth="0.5" className="text-blue-400 dark:text-blue-600" />
            <line x1="0" y1="180" x2="200" y2="180" stroke="currentColor" strokeWidth="0.5" className="text-cyan-400 dark:text-cyan-600" />
          </svg>
        </div>
        
        <div className="absolute bottom-0 left-0 w-80 h-80 opacity-30 dark:opacity-20 rotate-90">
          <svg className="w-full h-full" viewBox="0 0 200 200">
            <line x1="0" y1="30" x2="200" y2="30" stroke="currentColor" strokeWidth="0.5" className="text-blue-400 dark:text-blue-600" />
            <line x1="0" y1="70" x2="200" y2="70" stroke="currentColor" strokeWidth="0.5" className="text-cyan-400 dark:text-cyan-600" />
            <line x1="0" y1="110" x2="200" y2="110" stroke="currentColor" strokeWidth="0.5" className="text-blue-400 dark:text-blue-600" />
            <line x1="0" y1="150" x2="200" y2="150" stroke="currentColor" strokeWidth="0.5" className="text-cyan-400 dark:text-cyan-600" />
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
                <MessageCircle className="w-7 h-7 text-white" strokeWidth={2} />
              </div>
              <h1 className="text-3xl text-gray-900 dark:text-white">{t('appName', 'QGIM')}</h1>
            </div>
            <p className="text-gray-600 dark:text-gray-400">
              {t('realTimeCommunication', 'Real-time communication platform')}
            </p>
          </motion.div>

          {/* Invite Code Form */}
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
                      {t('welcome', 'Welcome')}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">
                      {t('enterInviteCode', 'Enter your invite code to continue')}
                    </p>
                  </div>
                </CardHeader>

                <CardContent className="px-8 pb-8">
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="space-y-2">
                      <Label htmlFor="inviteCode" className="text-gray-700 dark:text-gray-300">
                        {t('inviteCode', 'Invite Code')}
                      </Label>
                      <Input
                        id="inviteCode"
                        type="text"
                        placeholder={t('inviteCodePlaceholder', 'Enter your 6-digit invite code')}
                        value={inviteCode}
                        onChange={(e) => {
                          setInviteCode(e.target.value);
                          setError('');
                        }}
                        className="h-12 border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 rounded-xl px-4 focus-visible:border-blue-500 focus-visible:ring-blue-500/20"
                        required
                      />
                      {error && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-sm text-red-600 dark:text-red-400"
                        >
                          {error}
                        </motion.p>
                      )}
                    </div>

                    <Button
                      type="submit"
                      className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white transition-all duration-200 rounded-xl shadow-lg shadow-blue-600/30 hover:shadow-xl hover:shadow-blue-600/40 gap-2"
                    >
                      {t('continue', 'Continue')}
                      <ArrowRight className="w-4 h-4" />
                    </Button>

                    <div className="relative my-6">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-300 dark:border-gray-600"></div>
                      </div>
                      <div className="relative flex justify-center">
                        <span className="px-4 bg-white/70 dark:bg-gray-900/70 text-sm text-gray-500 dark:text-gray-400">
                          {t('alreadyHaveAccount', 'Already have an account?')}
                        </span>
                      </div>
                    </div>

                    <Button
                      type="button"
                      variant="outline"
                      onClick={onNavigateToLogin}
                      className="w-full h-12 border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 transition-all duration-200 rounded-xl gap-2"
                    >
                      <LogIn className="w-4 h-4" />
                      {t('signIn', 'Sign In')}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
