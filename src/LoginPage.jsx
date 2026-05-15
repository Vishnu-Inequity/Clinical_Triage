import React, { useState } from 'react';
import ThemeToggle from './ThemeToggle.jsx';
import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from './firebase.js';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Shield,
  Heart,
  Activity,
  Stethoscope,
  CheckCircle,
  Lock,
  Sparkles,
  User,
  Mail,
  Eye,
  EyeOff,
  UserPlus,
  LogIn,
} from 'lucide-react';

const API_URL = 'http://localhost:3001/api/auth';

/* ───── Animated background blobs ───── */
const FloatingOrb = ({ delay, size, x, y, color }) => (
  <motion.div
    className="absolute rounded-full blur-3xl opacity-20 pointer-events-none"
    style={{ width: size, height: size, left: x, top: y, background: color }}
    animate={{ y: [0, -30, 0, 30, 0], x: [0, 20, 0, -20, 0], scale: [1, 1.1, 1, 0.95, 1] }}
    transition={{ duration: 12, repeat: Infinity, delay, ease: 'easeInOut' }}
  />
);

/* ───── Google "G" SVG Icon ───── */
const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18A10.96 10.96 0 0 0 1 12c0 1.77.42 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>
);

/* ───── Feature Pill ───── */
const FeaturePill = ({ icon: Icon, text, delay }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
    transition={{ delay, duration: 0.5 }}
    className="flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-5 py-3"
  >
    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
      <Icon size={16} className="text-white" />
    </div>
    <span className="text-sm text-white/90 font-medium">{text}</span>
  </motion.div>
);

/* ───── Input Field ───── */
const InputField = ({ icon: Icon, type = 'text', placeholder, value, onChange, togglePassword, showPassword }) => (
  <div className="relative">
    <Icon size={18} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: 'var(--th-text-muted)' }} />
    <input
      type={togglePassword ? (showPassword ? 'text' : 'password') : type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="w-full h-14 pl-12 pr-12 rounded-xl text-[15px] font-medium outline-none transition-all"
      style={{
        backgroundColor: 'var(--th-bg-input)',
        border: '2px solid var(--th-border-input)',
        color: 'var(--th-text)',
      }}
      onFocus={e => { e.target.style.borderColor = 'var(--th-accent)'; }}
      onBlur={e => { e.target.style.borderColor = 'var(--th-border-input)'; }}
    />
    {togglePassword && (
      <button type="button" onClick={togglePassword} className="absolute right-4 top-1/2 -translate-y-1/2 transition-colors" style={{ color: 'var(--th-text-muted)' }}>
        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    )}
  </div>
);

/* ═══════════════════════════════════════
   LOGIN PAGE COMPONENT
   ═══════════════════════════════════════ */
export default function LoginPage({ onLogin }) {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Login fields
  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');

  // Register fields
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regUser, setRegUser] = useState('');
  const [regPass, setRegPass] = useState('');

  const [verifySuccess, setVerifySuccess] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    if (!loginUser || !loginPass) { setError('Please fill in all fields'); return; }
    setIsLoading(true);
    try {
      const res = await fetch(`${API_URL}/login`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: loginUser, password: loginPass }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || 'Login failed'); setIsLoading(false); return; }
      setVerifySuccess(true);
      setTimeout(() => onLogin?.(data.user), 1200);
    } catch {
      setError('Cannot connect to server. Make sure the backend is running.');
      setIsLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    if (!regName || !regEmail || !regUser || !regPass) { setError('Please fill in all fields'); return; }
    if (regUser.length < 3) { setError('Username must be at least 3 characters'); return; }
    if (regPass.length < 6) { setError('Password must be at least 6 characters'); return; }
    setIsLoading(true);
    try {
      const res = await fetch(`${API_URL}/register`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: regUser, email: regEmail, password: regPass, fullName: regName }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || 'Registration failed'); setIsLoading(false); return; }
      setSuccess('Account created! You can now sign in.');
      setMode('login');
      setLoginUser(regUser);
      setRegName(''); setRegEmail(''); setRegUser(''); setRegPass('');
      setIsLoading(false);
    } catch {
      setError('Cannot connect to server. Make sure the backend is running.');
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError('');
    setIsLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      const fullName = user.displayName || 'User';
      const email = user.email;
      const username = email.split('@')[0].replace(/[^a-zA-Z0-9]/g, '_').toLowerCase();
      setVerifySuccess(true);
      setTimeout(() => onLogin?.({
        id: user.uid,
        username,
        email,
        fullName,
        photoURL: user.photoURL,
      }), 800);
    } catch (err) {
      console.error('Google sign-in error:', err);
      if (err.code === 'auth/popup-closed-by-user') {
        setError('Sign-in cancelled. Please try again.');
      } else if (err.code === 'auth/network-request-failed') {
        setError('Network error. Check your internet connection.');
      } else {
        setError(err.message || 'Google sign-in failed. Please try again.');
      }
      setIsLoading(false);
    }
  };

  /* ─── Success overlay ─── */
  if (verifySuccess) {
    return (
      <div className="h-screen w-full flex items-center justify-center" style={{ backgroundColor: 'var(--th-bg-page)' }}>
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 15 }} className="flex flex-col items-center gap-6">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring', stiffness: 250 }} className="w-20 h-20 rounded-full bg-emerald-500 flex items-center justify-center">
            <CheckCircle size={40} className="text-white" />
          </motion.div>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="text-xl font-bold" style={{ color: 'var(--th-text)' }}>Welcome to MedSys AI</motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: 'var(--th-text-muted)' }} />
            <span className="text-sm" style={{ color: 'var(--th-text-muted)' }}>Setting up your experience...</span>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="h-screen w-full flex overflow-hidden" style={{ backgroundColor: 'var(--th-bg-page)', transition: 'background-color 0.35s ease' }}>
      {/* ──── LEFT PANEL (branding) ──── */}
      <div className="hidden lg:flex lg:w-[55%] relative overflow-hidden bg-gradient-to-br from-[#0a0a0a] via-[#1a1a2e] to-[#16213e]">
        <FloatingOrb delay={0} size="400px" x="10%" y="20%" color="rgba(59,130,246,0.3)" />
        <FloatingOrb delay={2} size="350px" x="60%" y="60%" color="rgba(16,185,129,0.25)" />
        <FloatingOrb delay={4} size="300px" x="30%" y="70%" color="rgba(139,92,246,0.2)" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

        <div className="relative z-10 flex flex-col justify-between p-12 xl:p-16 w-full">
          {/* Logo */}
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center font-black text-lg text-black">M</div>
            <div>
              <h2 className="text-white text-lg font-bold leading-tight">MedSys AI</h2>
              <span className="text-[10px] text-white/40 uppercase tracking-[0.2em] font-bold">Clinical Triage System</span>
            </div>
          </motion.div>

          {/* Hero */}
          <div className="flex-1 flex flex-col justify-center max-w-lg">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/10 mb-8">
                <Sparkles size={14} className="text-amber-400" />
                <span className="text-[11px] text-white/70 font-semibold uppercase tracking-widest">AI-Powered Healthcare</span>
              </div>
              <h1 className="text-4xl xl:text-5xl font-bold text-white leading-[1.15] mb-6 tracking-tight">
                Your health,<br />
                <span className="bg-gradient-to-r from-blue-400 via-emerald-400 to-teal-300 bg-clip-text text-transparent">intelligently managed.</span>
              </h1>
              <p className="text-white/50 text-base leading-relaxed max-w-md">Advanced clinical triage powered by AI. Get instant symptom analysis, personalized health insights, and seamless access to your medical records.</p>
            </motion.div>
            <div className="flex flex-col gap-3 mt-10">
              <FeaturePill icon={Activity} text="Real-time symptom analysis" delay={0.5} />
              <FeaturePill icon={Shield} text="HIPAA-compliant & encrypted" delay={0.6} />
              <FeaturePill icon={Heart} text="Personalized health insights" delay={0.7} />
            </div>
          </div>

          {/* Trust bar */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="flex items-center gap-6">
            <div className="flex -space-x-2">
              {['bg-gradient-to-br from-blue-400 to-blue-600','bg-gradient-to-br from-emerald-400 to-emerald-600','bg-gradient-to-br from-purple-400 to-purple-600','bg-gradient-to-br from-amber-400 to-amber-600'].map((bg, i) => (
                <div key={i} className={`w-8 h-8 rounded-full ${bg} border-2 border-[#0a0a0a] flex items-center justify-center text-white text-[10px] font-bold`}>{['A','R','S','K'][i]}</div>
              ))}
            </div>
            <div>
              <p className="text-white/60 text-sm font-medium">Trusted by 10,000+ patients</p>
              <div className="flex items-center gap-1 mt-0.5">
                {[...Array(5)].map((_, i) => (<svg key={i} viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5 text-amber-400"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>))}
                <span className="text-white/40 text-xs ml-1">4.9/5</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ──── RIGHT PANEL (forms) ──── */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10 relative" style={{ backgroundColor: 'var(--th-bg)', transition: 'background-color 0.35s ease' }}>
        {/* Theme Toggle — top-right corner */}
        <div className="absolute top-6 right-6 z-20">
          <ThemeToggle />
        </div>

        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, var(--th-text) 1px, transparent 0)', backgroundSize: '32px 32px' }} />

        <div className="w-full max-w-md relative z-10">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center font-black text-lg text-white">M</div>
            <div>
              <h2 className="text-base font-bold leading-tight">MedSys AI</h2>
              <span className="text-[10px] text-gray-400 uppercase tracking-[0.2em] font-bold">Clinical Triage System</span>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {/* ──── LOGIN FORM ──── */}
            {mode === 'login' && (
              <motion.div key="login" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.35 }}>
                <h2 className="text-3xl font-bold tracking-tight mb-2" style={{ color: 'var(--th-text)' }}>Welcome back</h2>
                <p className="mb-8 text-[15px]" style={{ color: 'var(--th-text-secondary)' }}>Sign in to access your health dashboard</p>

                {/* Error / Success messages */}
                {error && <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium">{error}</div>}
                {success && <div className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-medium">{success}</div>}

                <form onSubmit={handleLogin} className="flex flex-col gap-4">
                  <InputField icon={User} placeholder="Username or email" value={loginUser} onChange={(e) => { setLoginUser(e.target.value); setError(''); setSuccess(''); }} />
                  <InputField icon={Lock} placeholder="Password" value={loginPass} onChange={(e) => { setLoginPass(e.target.value); setError(''); }} togglePassword={() => setShowPassword(!showPassword)} showPassword={showPassword} />

                  <motion.button type="submit" disabled={isLoading} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center gap-3 rounded-2xl px-6 py-4 text-[15px] font-semibold transition-all shadow-xl disabled:opacity-50 disabled:cursor-not-allowed mt-2"
                    style={{ backgroundColor: 'var(--th-accent)', color: 'var(--th-accent-text)' }}>
                    {isLoading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><LogIn size={18} />Sign In</>}
                  </motion.button>
                </form>

                {/* Divider */}
                <div className="flex items-center gap-4 my-6">
                  <div className="flex-1 h-px" style={{ backgroundColor: 'var(--th-border)' }} />
                  <span className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--th-text-muted)' }}>or</span>
                  <div className="flex-1 h-px" style={{ backgroundColor: 'var(--th-border)' }} />
                </div>

                {/* Google */}
                <motion.button onClick={handleGoogleSignIn} disabled={isLoading} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center gap-3 rounded-2xl px-6 py-4 text-[15px] font-semibold transition-all disabled:opacity-50"
                  style={{ backgroundColor: 'var(--th-bg-card)', border: '2px solid var(--th-border)', color: 'var(--th-text)' }}>
                  <GoogleIcon /> Continue with Google
                </motion.button>

                {/* Switch to register */}
                <p className="text-sm text-center mt-8" style={{ color: 'var(--th-text-secondary)' }}>
                  Don't have an account?{' '}
                  <button onClick={() => { setMode('register'); setError(''); setSuccess(''); }} className="font-bold hover:underline" style={{ color: 'var(--th-accent)' }}>Create one</button>
                </p>

                {/* Trust */}
                <div className="flex items-center justify-center gap-6 mt-8">
                  <div className="flex items-center gap-1.5" style={{ color: 'var(--th-text-muted)' }}><Lock size={12} /><span className="text-[10px] font-bold uppercase tracking-widest">256-bit SSL</span></div>
                  <div className="w-px h-4" style={{ backgroundColor: 'var(--th-border)' }} />
                  <div className="flex items-center gap-1.5" style={{ color: 'var(--th-text-muted)' }}><Shield size={12} /><span className="text-[10px] font-bold uppercase tracking-widest">HIPAA</span></div>
                  <div className="w-px h-4" style={{ backgroundColor: 'var(--th-border)' }} />
                  <div className="flex items-center gap-1.5" style={{ color: 'var(--th-text-muted)' }}><Stethoscope size={12} /><span className="text-[10px] font-bold uppercase tracking-widest">Verified</span></div>
                </div>
              </motion.div>
            )}

            {/* ──── REGISTER FORM ──── */}
            {mode === 'register' && (
              <motion.div key="register" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.35 }}>
                <h2 className="text-3xl font-bold tracking-tight mb-2" style={{ color: 'var(--th-text)' }}>Create your account</h2>
                <p className="mb-8 text-[15px]" style={{ color: 'var(--th-text-secondary)' }}>Join MedSys AI for personalized health insights</p>

                {error && <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium">{error}</div>}

                <form onSubmit={handleRegister} className="flex flex-col gap-4">
                  <InputField icon={User} placeholder="Full name" value={regName} onChange={(e) => { setRegName(e.target.value); setError(''); }} />
                  <InputField icon={Mail} placeholder="Email address" type="email" value={regEmail} onChange={(e) => { setRegEmail(e.target.value); setError(''); }} />
                  <InputField icon={User} placeholder="Username (min 3 characters)" value={regUser} onChange={(e) => { setRegUser(e.target.value); setError(''); }} />
                  <InputField icon={Lock} placeholder="Password (min 6 characters)" value={regPass} onChange={(e) => { setRegPass(e.target.value); setError(''); }} togglePassword={() => setShowPassword(!showPassword)} showPassword={showPassword} />

                  <motion.button type="submit" disabled={isLoading} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center gap-3 rounded-2xl px-6 py-4 text-[15px] font-semibold transition-all shadow-xl disabled:opacity-50 disabled:cursor-not-allowed mt-2"
                    style={{ backgroundColor: 'var(--th-accent)', color: 'var(--th-accent-text)' }}>
                    {isLoading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><UserPlus size={18} />Create Account</>}
                  </motion.button>
                </form>

                <p className="text-sm text-center mt-8" style={{ color: 'var(--th-text-secondary)' }}>
                  Already have an account?{' '}
                  <button onClick={() => { setMode('login'); setError(''); }} className="font-bold hover:underline" style={{ color: 'var(--th-accent)' }}>Sign in</button>
                </p>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </div>
  );
}
