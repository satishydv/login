import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, CheckCircle2, ArrowLeft } from 'lucide-react';

type AuthMode = 'signin' | 'signup' | 'forgot' | 'success';

export const LoginForm: React.FC = () => {
  const [mode, setMode] = useState<AuthMode>('signin');
  const [email, setEmail] = useState('admin@gmail.com');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    if (mode === 'forgot') {
      setStatusMessage(`Password reset instructions sent to ${trimmedEmail}.`);
      return;
    }

    if (mode === 'signup' && !fullName.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }

    if (password.length < 4) {
      setErrorMessage('Please enter a password (at least 4 characters).');
      return;
    }

    setMode('success');
  };

  const handleGoogleContinue = () => {
    setErrorMessage(null);
    setStatusMessage('Frontend preview: Google sign-in triggered.');
  };

  const switchMode = (nextMode: AuthMode) => {
    setErrorMessage(null);
    setStatusMessage(null);
    setMode(nextMode);
  };

  return (
    <div className="relative w-full h-full bg-white flex items-center justify-center px-8 py-12 overflow-hidden">
      {/* Subtle pale geometric shapes matching reference white panel background */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-45"
        viewBox="0 0 420 700"
        preserveAspectRatio="none"
      >
        {/* Top-right faint marks */}
        <circle cx="372" cy="54" r="10" fill="#F4F3FB" />
        <path
          d="M342,32 L352,24 L360,34 L370,26"
          fill="none"
          stroke="#F2F1FA"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Bottom-left faint zigzag */}
        <path
          d="M72,626 L86,612 L96,626 L110,612"
          fill="none"
          stroke="#F2F1FA"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Bottom-right faint hexagon, circle, and zigzag */}
        <circle cx="240" cy="596" r="11" fill="#F3F2FA" />
        <polygon
          points="324,578 338,586 338,602 324,610 310,602 310,586"
          fill="#F3F2FA"
        />
        <path
          d="M346,668 L368,646 L384,664 L406,642"
          fill="none"
          stroke="#F2F1FA"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="relative z-10 w-full max-w-[330px]">
        <AnimatePresence mode="wait">
          {mode === 'success' ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="text-center py-6"
            >
              <div className="mx-auto mb-4 w-12 h-12 rounded-full bg-[#F1EFFD] text-[#5D4EE6] flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h1 className="text-[24px] font-bold tracking-tight text-[#2B2B32]">
                You are signed in
              </h1>
              <p className="mt-2 text-[12px] text-[#9CA3AF]">
                Signed in as <span className="font-semibold text-[#3F3F46]">{email}</span>
              </p>
              <motion.button
                type="button"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.985 }}
                onClick={() => {
                  setPassword('');
                  switchMode('signin');
                }}
                className="mt-7 w-full h-10 rounded-lg bg-[#5D4EE6] hover:bg-[#4F40D8] text-white text-[12px] font-semibold transition-colors cursor-pointer"
              >
                Back to Login
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key={mode}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
            >
              {/* Title & Subtitle */}
              <div className="text-center mb-7">
                <h1 className="text-[25px] font-bold tracking-tight text-[#2B2B32] leading-tight">
                  {mode === 'signin' && 'Welcome Back'}
                  {mode === 'signup' && 'Create Account'}
                  {mode === 'forgot' && 'Reset Password'}
                </h1>
                <p className="mt-1.5 text-[11px] font-medium text-[#A1A1AA]">
                  {mode === 'signin' && 'Please login your account'}
                  {mode === 'signup' && 'Please fill in your details below'}
                  {mode === 'forgot' && 'Enter your email to receive a reset link'}
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {mode === 'signup' && (
                  <div>
                    <label
                      htmlFor="full-name"
                      className="block text-[11px] font-bold text-[#2F2F37] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="full-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="w-full h-10 px-3.5 rounded-lg border border-[#E4E4E7] bg-white text-[12px] text-[#3F3F46] placeholder:text-[#C4C4CC] focus:outline-none focus:border-[#7B6EEB] focus:ring-2 focus:ring-[#5D4EE6]/15 transition-all"
                    />
                  </div>
                )}

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-[11px] font-bold text-[#2F2F37] mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errorMessage) setErrorMessage(null);
                    }}
                    placeholder="admin@gmail.com"
                    className="w-full h-10 px-3.5 rounded-lg border border-[#9E96EC] bg-white text-[12px] font-medium text-[#52525B] placeholder:text-[#C4C4CC] focus:outline-none focus:border-[#5D4EE6] focus:ring-2 focus:ring-[#5D4EE6]/15 transition-all"
                  />
                </div>

                {/* Password */}
                {mode !== 'forgot' && (
                  <div>
                    <label
                      htmlFor="password"
                      className="block text-[11px] font-bold text-[#2F2F37] mb-1.5"
                    >
                      Password
                    </label>
                    <div className="relative">
                      <input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          if (errorMessage) setErrorMessage(null);
                        }}
                        placeholder="enter your password"
                        className="w-full h-10 pl-3.5 pr-10 rounded-lg border border-[#E4E4E7] bg-white text-[12px] text-[#3F3F46] placeholder:text-[#C4C4CC] focus:outline-none focus:border-[#7B6EEB] focus:ring-2 focus:ring-[#5D4EE6]/15 transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#C4C4CC] hover:text-[#5D4EE6] transition-colors cursor-pointer p-0.5"
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4" strokeWidth={1.75} />
                        ) : (
                          <Eye className="w-4 h-4" strokeWidth={1.75} />
                        )}
                      </button>
                    </div>

                    {mode === 'signin' && (
                      <div className="flex justify-end mt-2">
                        <button
                          type="button"
                          onClick={() => switchMode('forgot')}
                          className="text-[10.5px] font-semibold text-[#5D4EE6] hover:text-[#4A3BD1] hover:underline transition-colors cursor-pointer"
                        >
                          Forgot Password
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* Inline Validation / Feedback */}
                {errorMessage && (
                  <p role="alert" className="text-[11px] font-medium text-[#DC2626]">
                    {errorMessage}
                  </p>
                )}
                {statusMessage && (
                  <p role="status" className="text-[11px] font-medium text-[#5D4EE6]">
                    {statusMessage}
                  </p>
                )}

                {/* Primary CTA */}
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ duration: 0.15 }}
                  className="w-full h-10 mt-2 rounded-lg bg-[#5D4EE6] hover:bg-[#4F40D8] text-white text-[12px] font-semibold shadow-sm shadow-[#5D4EE6]/25 transition-colors cursor-pointer"
                >
                  {mode === 'signin' && 'Sign in'}
                  {mode === 'signup' && 'Sign up'}
                  {mode === 'forgot' && 'Send Reset Link'}
                </motion.button>
              </form>

              {/* OR Divider & Google Button */}
              {mode !== 'forgot' ? (
                <>
                  <div className="flex items-center my-5">
                    <div className="h-px flex-1 bg-[#F1F1F5]" />
                    <span className="px-3 text-[10px] font-medium text-[#D4D4D8] uppercase tracking-wider">
                      OR
                    </span>
                    <div className="h-px flex-1 bg-[#F1F1F5]" />
                  </div>

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.985 }}
                    transition={{ duration: 0.15 }}
                    onClick={handleGoogleContinue}
                    className="w-full h-10 rounded-lg bg-white border border-[#EAEAEF] hover:border-[#D4D4DF] hover:bg-[#FAFAFC] text-[#27272E] text-[11.5px] font-bold transition-colors cursor-pointer"
                  >
                    Continue with Google
                  </motion.button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => switchMode('signin')}
                  className="mt-5 w-full flex items-center justify-center gap-1.5 text-[11px] font-semibold text-[#5D4EE6] hover:underline cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Back to Sign in
                </button>
              )}

              {/* Footer Account Switch */}
              <div className="mt-6 text-center text-[10.5px] font-medium text-[#A1A1AA]">
                {mode === 'signup' ? (
                  <>
                    Already have an Account?{' '}
                    <button
                      type="button"
                      onClick={() => switchMode('signin')}
                      className="text-[#5D4EE6] font-semibold hover:underline cursor-pointer"
                    >
                      Sign-in
                    </button>
                  </>
                ) : (
                  <>
                    Didn&apos;t have an Account!?{' '}
                    <button
                      type="button"
                      onClick={() => switchMode('signup')}
                      className="text-[#5D4EE6] font-semibold hover:underline cursor-pointer"
                    >
                      Sign-up
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
