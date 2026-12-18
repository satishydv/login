import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useAnimationControls } from 'framer-motion';
import { Eye, EyeOff, CheckCircle2, ArrowLeft, AlertTriangle } from 'lucide-react';
import type { CharacterState } from './MonsterGlassesIllustration';

type AuthMode = 'signin' | 'signup' | 'forgot' | 'success';

interface LoginFormProps {
  onCharacterStateChange?: (state: CharacterState, triggerShake?: boolean) => void;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const getEmailValidationError = (value: string): string | null => {
  const trimmed = value.trim();
  if (!trimmed) return 'Please enter your email address.';
  if (!trimmed.includes('@')) return "Please include an '@'";
  if (!EMAIL_REGEX.test(trimmed)) {
    return 'Please enter a valid email address (e.g. name@example.com)';
  }
  return null;
};

export const LoginForm: React.FC<LoginFormProps> = ({ onCharacterStateChange }) => {
  const [mode, setMode] = useState<AuthMode>('signin');
  const [email, setEmail] = useState('admin@gmail.com');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [generalError, setGeneralError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const [isPasswordFocused, setIsPasswordFocused] = useState(false);
  const emailShakeControls = useAnimationControls();
  const passwordShakeControls = useAnimationControls();
  const emailDebounceRef = useRef<number | null>(null);

  const triggerEmailShake = () => {
    void emailShakeControls.start({
      x: [0, -6, 6, -4, 4, -2, 0],
      transition: { duration: 0.32, ease: 'easeInOut' },
    });
  };

  const triggerPasswordShake = () => {
    void passwordShakeControls.start({
      x: [0, -8, 8, -6, 6, -3, 3, 0],
      transition: { duration: 0.36, ease: 'easeInOut' },
    });
  };

  const clearEmailDebounce = () => {
    if (emailDebounceRef.current !== null) {
      window.clearTimeout(emailDebounceRef.current);
      emailDebounceRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      clearEmailDebounce();
    };
  }, []);

  // Sync character feedback state cleanly when focus/mode changes outside explicit submits
  useEffect(() => {
    if (!onCharacterStateChange) return;

    if (mode === 'success') {
      onCharacterStateChange('success');
      return;
    }

    if (mode === 'forgot') {
      onCharacterStateChange(emailError ? 'email_error' : 'idle');
      return;
    }

    if (isPasswordFocused && !passwordError) {
      onCharacterStateChange('password_focus');
      return;
    }

    if (emailError) {
      onCharacterStateChange('email_error');
      return;
    }

    if (passwordError) {
      onCharacterStateChange('password_error');
      return;
    }

    onCharacterStateChange('idle');
  }, [mode, isPasswordFocused, emailError, passwordError, onCharacterStateChange]);

  const handleEmailChange = (value: string) => {
    setEmail(value);
    setGeneralError(null);
    setStatusMessage(null);
    clearEmailDebounce();

    const trimmed = value.trim();
    if (!trimmed) {
      setEmailError(null);
      return;
    }

    // Clear error immediately once user types a valid email
    if (EMAIL_REGEX.test(trimmed)) {
      setEmailError(null);
      return;
    }

    // While actively typing, clear any previous error so we don't nag mid-word
    if (emailError) {
      setEmailError(null);
    }

    // Validate only after the user pauses typing for a comfortable window
    const isDigitsOnly = /^\d+$/.test(trimmed);
    const delayMs = isDigitsOnly ? 1500 : 2200;

    emailDebounceRef.current = window.setTimeout(() => {
      const nextErr = getEmailValidationError(value);
      if (nextErr) {
        setEmailError(nextErr);
        triggerEmailShake();
        onCharacterStateChange?.('email_error', true);
      }
      emailDebounceRef.current = null;
    }, delayMs);
  };

  const handleEmailBlur = () => {
    clearEmailDebounce();
    if (!email.trim()) return;
    const err = getEmailValidationError(email);
    if (err && !emailError) {
      triggerEmailShake();
      onCharacterStateChange?.('email_error', true);
    }
    setEmailError(err);
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    setGeneralError(null);
    setStatusMessage(null);
    if (passwordError) {
      setPasswordError(null);
      if (isPasswordFocused) {
        onCharacterStateChange?.('password_focus');
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    clearEmailDebounce();
    setGeneralError(null);
    setStatusMessage(null);

    const nextEmailError = getEmailValidationError(email);
    if (nextEmailError) {
      setEmailError(nextEmailError);
      triggerEmailShake();
      onCharacterStateChange?.('email_error', true);
      return;
    }

    setEmailError(null);

    if (mode === 'forgot') {
      setStatusMessage(`Password reset instructions sent to ${email.trim()}.`);
      return;
    }

    if (mode === 'signup' && !fullName.trim()) {
      setGeneralError('Please enter your full name.');
      return;
    }

    const loweredPassword = password.trim().toLowerCase();
    const isInvalidDemoPassword =
      password.length < 6 ||
      loweredPassword === 'wrong' ||
      loweredPassword === 'wrongpass' ||
      loweredPassword === 'wrongpassword';

    if (isInvalidDemoPassword) {
      setIsPasswordFocused(false);
      setPasswordError('Incorrect password.');
      triggerPasswordShake();
      onCharacterStateChange?.('password_error', true);
      return;
    }

    setPasswordError(null);
    setIsPasswordFocused(false);
    setMode('success');
    onCharacterStateChange?.('success');
  };

  const handleGoogleContinue = () => {
    setEmailError(null);
    setPasswordError(null);
    setGeneralError(null);
    setStatusMessage('Frontend preview: Google sign-in triggered.');
  };

  const switchMode = (nextMode: AuthMode) => {
    clearEmailDebounce();
    setEmailError(null);
    setPasswordError(null);
    setGeneralError(null);
    setStatusMessage(null);
    setIsPasswordFocused(false);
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
        <circle cx="372" cy="54" r="10" fill="#F4F3FB" />
        <path
          d="M342,32 L352,24 L360,34 L370,26"
          fill="none"
          stroke="#F2F1FA"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M72,626 L86,612 L96,626 L110,612"
          fill="none"
          stroke="#F2F1FA"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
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
                  <motion.div
                    animate={emailShakeControls}
                    className="relative"
                  >
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      aria-invalid={Boolean(emailError)}
                      value={email}
                      onChange={(e) => handleEmailChange(e.target.value)}
                      onBlur={handleEmailBlur}
                      placeholder="admin@gmail.com"
                      className={`w-full h-10 pl-3.5 ${
                        emailError ? 'pr-9 border-[#E1525A] bg-[#FEF6F6] text-[#991B1B] focus:border-[#DC2626] focus:ring-[#E1525A]/15' : 'pr-3.5 border-[#9E96EC] bg-white text-[#52525B] focus:border-[#5D4EE6] focus:ring-[#5D4EE6]/15'
                      } rounded-lg border text-[12px] font-medium placeholder:text-[#C4C4CC] focus:outline-none focus:ring-2 transition-all`}
                    />
                    {emailError && (
                      <AlertTriangle
                        aria-hidden="true"
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#DC2626] pointer-events-none"
                      />
                    )}
                  </motion.div>
                  {emailError && (
                    <p role="alert" className="mt-1 text-[10.5px] font-medium text-[#DC2626]">
                      {emailError}
                    </p>
                  )}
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
                    <motion.div
                      animate={passwordShakeControls}
                      className="relative"
                    >
                      <input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                        aria-invalid={Boolean(passwordError)}
                        value={password}
                        onFocus={() => setIsPasswordFocused(true)}
                        onBlur={() => setIsPasswordFocused(false)}
                        onChange={(e) => handlePasswordChange(e.target.value)}
                        placeholder="enter your password"
                        className={`w-full h-10 pl-3.5 pr-10 rounded-lg border text-[12px] placeholder:text-[#C4C4CC] focus:outline-none focus:ring-2 transition-all ${
                          passwordError
                            ? 'border-[#E1525A] bg-[#FEF6F6] text-[#991B1B] focus:border-[#DC2626] focus:ring-[#E1525A]/15'
                            : 'border-[#E4E4E7] bg-white text-[#3F3F46] focus:border-[#7B6EEB] focus:ring-[#5D4EE6]/15'
                        }`}
                      />
                      <button
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className={`absolute right-3 top-1/2 -translate-y-1/2 transition-colors cursor-pointer p-0.5 ${
                          passwordError
                            ? 'text-[#DC2626] hover:text-[#B91C1C]'
                            : 'text-[#C4C4CC] hover:text-[#5D4EE6]'
                        }`}
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4" strokeWidth={1.75} />
                        ) : (
                          <Eye className="w-4 h-4" strokeWidth={1.75} />
                        )}
                      </button>

                      {/* Subtle comic shake lines during password error */}
                      {passwordError && (
                        <svg
                          aria-hidden="true"
                          className="pointer-events-none absolute -right-4 top-1/2 -translate-y-1/2 w-3 h-8 text-[#E1525A]/65"
                          viewBox="0 0 12 32"
                          fill="none"
                        >
                          <path
                            d="M2,5 Q7,16 2,27"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                          />
                          <path
                            d="M6,8 Q10,16 6,24"
                            stroke="currentColor"
                            strokeWidth="1.3"
                            strokeLinecap="round"
                          />
                        </svg>
                      )}
                    </motion.div>

                    {passwordError ? (
                      <p role="alert" className="mt-1.5 text-[10.5px] font-medium text-[#DC2626]">
                        Incorrect password. Click{' '}
                        <button
                          type="button"
                          onClick={() => switchMode('forgot')}
                          className="font-semibold underline hover:text-[#991B1B] cursor-pointer"
                        >
                          &ldquo;Forgot Password&rdquo;
                        </button>{' '}
                        to reset.
                      </p>
                    ) : (
                      mode === 'signin' && (
                        <div className="flex justify-end mt-2">
                          <button
                            type="button"
                            onClick={() => switchMode('forgot')}
                            className="text-[10.5px] font-semibold text-[#5D4EE6] hover:text-[#4A3BD1] hover:underline transition-colors cursor-pointer"
                          >
                            Forgot Password
                          </button>
                        </div>
                      )
                    )}
                  </div>
                )}

                {/* General validation / status feedback */}
                {generalError && (
                  <p role="alert" className="text-[11px] font-medium text-[#DC2626]">
                    {generalError}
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
                  className="w-full h-10 mt-2 rounded-lg bg-[#5D4EE6] hover:bg-[#4F40D8] text-white text-[12px] font-semibold shadow-sm shadow-[#5D4EE6]/25 transition-colors cursor-pointer whitespace-nowrap shrink-0"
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
                    className="w-full h-10 rounded-lg bg-white border border-[#EAEAEF] hover:border-[#D4D4DF] hover:bg-[#FAFAFC] text-[#27272E] text-[11.5px] font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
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
