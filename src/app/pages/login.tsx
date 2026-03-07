import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Building2, Lock, Mail, TrendingUp, Shield, Zap, Brain, ChevronRight, Star, ChevronDown, Palette, Check } from "lucide-react";
import { toast } from "sonner";
import { useTheme } from "../components/ui/theme-provider";

export default function LoginPage() {
  const navigate = useNavigate();
  const { theme, setTheme, colorTheme, setColorTheme } = useTheme();
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [showThemePicker, setShowThemePicker] = useState(false);
  const [formData, setFormData] = useState({
    companyName: "",
    email: "",
    password: "",
  });
  const [signupData, setSignupData] = useState({
    companyName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.companyName || !formData.email || !formData.password) {
      toast.error("Please fill in all fields");
      return;
    }

    // Check against registered users in localStorage
    const usersRaw = localStorage.getItem("ic_registered_users");
    const users: Array<{ companyName: string; email: string; password: string }> = usersRaw ? JSON.parse(usersRaw) : [];
    
    const matchedUser = users.find(
      (u) => u.email === formData.email && u.password === formData.password
    );

    if (!matchedUser && users.length > 0) {
      toast.error("Invalid email or password. Please sign up first.");
      return;
    }

    // If no users exist at all, allow demo login (backward compat)
    sessionStorage.setItem("companyName", matchedUser?.companyName || formData.companyName);
    sessionStorage.setItem("email", formData.email);

    toast.success("Login successful!");
    navigate("/profile");
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();

    if (!signupData.companyName || !signupData.email || !signupData.password || !signupData.confirmPassword) {
      toast.error("Please fill in all fields");
      return;
    }

    if (signupData.password !== signupData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (signupData.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    // Load existing users
    const usersRaw = localStorage.getItem("ic_registered_users");
    const users: Array<{ companyName: string; email: string; password: string }> = usersRaw ? JSON.parse(usersRaw) : [];

    // Check if email already exists
    if (users.some((u) => u.email === signupData.email)) {
      toast.error("An account with this email already exists. Please sign in.");
      return;
    }

    // Save new user
    users.push({
      companyName: signupData.companyName,
      email: signupData.email,
      password: signupData.password,
    });
    localStorage.setItem("ic_registered_users", JSON.stringify(users));

    toast.success("Account created successfully! Please sign in.");

    // Pre-fill login form and switch to login tab
    setFormData({
      companyName: signupData.companyName,
      email: signupData.email,
      password: "",
    });
    setSignupData({ companyName: "", email: "", password: "", confirmPassword: "" });
    setAuthMode("login");
  };

  const scrollToAuth = (mode: "login" | "signup") => {
    setAuthMode(mode);
    setTimeout(() => {
      document.getElementById('login-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Analysis",
      description: "Advanced ML models for credit decisioning",
    },
    {
      icon: Shield,
      title: "RBI Compliant",
      description: "Fully regulatory compliant system",
    },
    {
      icon: Zap,
      title: "Real-time Processing",
      description: "Get results in minutes, not days",
    },
    {
      icon: TrendingUp,
      title: "Predictive Analytics",
      description: "Early warning signals & risk detection",
    },
  ];

  const themeOptions = [
    { id: "default", label: "Default", color: "#3b82f6" },
    { id: "neon-purple", label: "Neon Purple", color: "#ec4899" },
    { id: "neon-cyan", label: "Neon Cyan", color: "#06b6d4" },
    { id: "bronze", label: "Bronze", color: "#f59e0b" },
    { id: "cosmic-blue", label: "Cosmic Blue", color: "#6366f1" },
    { id: "green", label: "Emerald", color: "#10b981" },
    { id: "rose", label: "Rose", color: "#f43f5e" },
  ] as const;

  const applyTheme = (id: string) => {
    setColorTheme(id as any);
    // Auto-switch to dark mode for special themes
    if (["neon-purple", "neon-cyan", "bronze", "cosmic-blue"].includes(id) && theme !== "dark") {
      setTheme("dark");
    }
  };

  return (
    <div className="relative w-full overflow-x-hidden" style={{ backgroundColor: 'var(--hero-bg)' }}>

      {/* ============================================================
          FLOATING THEME PICKER - displayed before hero animation
          ============================================================ */}
      <div className="fixed top-4 right-4 z-50 flex items-center gap-2">
        <motion.button
          onClick={() => setShowThemePicker(!showThemePicker)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-xl border transition-all"
          style={{ 
            backgroundColor: 'var(--hero-card-bg)', 
            borderColor: 'var(--hero-border)',
            color: 'var(--hero-text)'
          }}
        >
          <Palette className="w-5 h-5" />
        </motion.button>

        {showThemePicker && (
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            className="flex items-center gap-2 px-3 py-2 rounded-full backdrop-blur-xl border"
            style={{ 
              backgroundColor: 'var(--hero-card-bg)',
              borderColor: 'var(--hero-border)'
            }}
          >
            {themeOptions.map((t) => (
              <button
                key={t.id}
                onClick={() => applyTheme(t.id)}
                title={t.label}
                className="relative w-7 h-7 rounded-full transition-all hover:scale-110 flex items-center justify-center"
                style={{ 
                  backgroundColor: t.color,
                  boxShadow: colorTheme === t.id ? `0 0 12px ${t.color}` : 'none',
                  border: colorTheme === t.id ? '2px solid white' : '2px solid transparent'
                }}
              >
                {colorTheme === t.id && <Check className="w-3.5 h-3.5 text-white drop-shadow" />}
              </button>
            ))}
          </motion.div>
        )}
      </div>

      {/* ============================================================
          SECTION 1: HERO SECTION WITH PHONE FLIP ANIMATION
          ============================================================ */}
      <section className="relative min-h-screen w-full overflow-hidden flex items-center justify-center font-sans" style={{ color: 'var(--hero-text)' }}>
        {/* Background Elements */}
        <div className="absolute inset-0 pointer-events-none z-0">
          {/* Subtle Grid overlay */}
          <div 
            className="absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
              backgroundSize: '4rem 4rem',
              opacity: 'var(--hero-grid-opacity)'
            }}
          />

          {/* Vast center-right warm glow */}
          <div className="absolute top-1/2 left-3/4 -translate-y-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full blur-[120px]" style={{ backgroundColor: 'var(--hero-orb-warm)' }} />
          
          {/* Deep cool bottom left glow */}
          <div className="absolute bottom-[-100px] left-[-100px] w-[600px] h-[600px] rounded-full blur-[100px]" style={{ backgroundColor: 'var(--hero-orb-cool)' }} />

          {/* Distant planet orbs */}
          <div className="absolute top-[20%] right-[10%] w-[150px] h-[150px] rounded-full blur-sm shadow-inner" style={{ background: `linear-gradient(to bottom right, var(--hero-orb-cool), rgba(0,0,0,0.8))` }} />
          <div className="absolute top-[60%] left-[10%] w-[200px] h-[200px] rounded-full blur-sm" style={{ background: `linear-gradient(to top right, var(--hero-orb-warm), rgba(0,0,0,0.9))` }} />

          {/* Sweeping Light Streaks */}
          <svg className="absolute inset-0 w-full h-full opacity-60" preserveAspectRatio="none">
            <path d="M-100 600 Q 500 200, 1100 500 T 2000 100" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
            <path d="M-50 700 Q 400 300, 900 600 T 1800 200" fill="none" strokeWidth="1" style={{ stroke: 'var(--hero-orb-cool)' }} />
          </svg>
        </div>

        {/* Main Content Grid */}
        <div className="max-w-7xl w-full mx-auto px-6 lg:px-12 py-12 lg:py-0 grid lg:grid-cols-12 gap-8 items-center relative z-10">
          
          {/* Left Typography Block */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 space-y-8"
          >
            {/* Top Badge */}
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700 backdrop-blur-md">
              <span className="text-sm font-medium text-blue-200">Intelli-Credit</span>
              <span className="w-1 h-1 rounded-full bg-slate-500" />
              <span className="text-sm text-slate-300 flex items-center">
                Enterprise Grade <ChevronRight className="w-4 h-4 ml-1" />
              </span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] tracking-tight text-white drop-shadow-lg">
              AI-Powered <span className="text-slate-300 font-light">Credit</span> Decisioning <br className="hidden lg:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">Engine</span>
            </h1>

            <p className="text-slate-400 text-lg max-w-md">
              Trusted by leading financial institutions across India for intelligent credit appraisal and risk assessment.
            </p>

            {/* Stats Bottom Row */}
            <div className="flex gap-12 pt-4">
              <div>
                <div className="text-2xl font-bold text-white">100+</div>
                <div className="text-sm text-slate-500">institutions</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">5 min</div>
                <div className="text-sm text-slate-500">processing</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">96.8%</div>
                <div className="text-sm text-slate-500">accuracy</div>
              </div>
            </div>
          </motion.div>

          {/* Center: Hand + Phone Flip + Swipe Animation */}
          <div className="lg:col-span-3 flex justify-center items-end relative" style={{ perspective: '1200px' }}>
            {/* Entire hand+phone assembly rises from below */}
            <motion.div
              initial={{ y: 300, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                type: "spring",
                stiffness: 50,
                damping: 20,
                delay: 0.3,
              }}
              className="relative"
            >
              {/* Phone with 3D flip */}
              <motion.div
                initial={{ rotateY: 180, scale: 0.85 }}
                animate={{ rotateY: 0, scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 40,
                  damping: 14,
                  delay: 0.8,
                }}
                className="relative w-[240px] h-[480px]"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Front of phone */}
                <div 
                  className="absolute inset-0 rounded-[36px] border-[5px] border-slate-800/80 overflow-hidden"
                  style={{
                    background: 'linear-gradient(to bottom, #10122e, #0a0a1a)',
                    boxShadow: 'inset 0 0 20px rgba(255,255,255,0.05), 0 0 80px rgba(59,130,246,0.3)',
                    backfaceVisibility: 'hidden'
                  }}
                >
                  {/* Notch */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[100px] h-[20px] bg-slate-900 rounded-b-2xl" />
                  
                  {/* Phone Glowing Interior */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1.5, duration: 1 }}
                      className="relative flex flex-col items-center justify-center"
                    >
                      <div className="w-28 h-28 rounded-full border border-blue-400/30 flex items-center justify-center bg-blue-500/5 shadow-[0_0_50px_rgba(59,130,246,0.2)]">
                        <div className="w-20 h-20 rounded-full border border-blue-300/20 flex flex-col items-center justify-center gap-1.5 p-3">
                          <div className="flex w-full justify-between items-end h-[8px]">
                            <div className="w-[45%] h-[3px] bg-blue-200 rounded-sm shadow-[0_0_8px_#60a5fa]" />
                            <div className="w-[45%] h-[5px] bg-white rounded-sm shadow-[0_0_10px_white]" />
                          </div>
                          <div className="flex w-full justify-between items-center h-[8px]">
                            <div className="w-[40%] h-[5px] bg-white rounded-sm shadow-[0_0_10px_white]" />
                            <div className="w-[50%] h-[3px] bg-blue-400 rounded-sm shadow-[0_0_8px_#60a5fa]" />
                          </div>
                          <div className="flex w-full justify-end items-start h-[8px]">
                            <div className="w-[60%] h-[4px] bg-indigo-300 rounded-sm shadow-[0_0_10px_#818cf8]" />
                          </div>
                        </div>
                      </div>
                      <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 2.2 }}
                        className="mt-4 text-xs text-blue-300/60 font-medium tracking-widest uppercase"
                      >
                        IC Engine
                      </motion.p>
                    </motion.div>
                  </div>

                  {/* Swipe Gesture Indicator - a glowing finger trail that sweeps right */}
                  <motion.div
                    initial={{ x: -60, opacity: 0 }}
                    animate={{ x: 180, opacity: [0, 0.8, 0.8, 0] }}
                    transition={{ delay: 2.8, duration: 0.8, ease: "easeInOut" }}
                    className="absolute bottom-[100px] left-0 w-12 h-12 rounded-full bg-blue-400/30 blur-md"
                  />
                  <motion.div
                    initial={{ x: -40, opacity: 0 }}
                    animate={{ x: 200, opacity: [0, 1, 1, 0] }}
                    transition={{ delay: 2.8, duration: 0.8, ease: "easeInOut" }}
                    className="absolute bottom-[106px] left-0 w-4 h-4 rounded-full bg-white/60 shadow-[0_0_15px_white]"
                  />
                </div>

                {/* Back of phone */}
                <div 
                  className="absolute inset-0 bg-slate-900 rounded-[36px] border-[5px] border-slate-800 flex items-center justify-center pointer-events-none"
                  style={{
                    transform: 'rotateY(180deg)',
                    backfaceVisibility: 'hidden'
                  }}
                >
                  <div className="w-14 h-14 rounded-2xl bg-slate-800 flex items-center justify-center shadow-inner">
                     <Star className="w-7 h-7 text-slate-600" />
                  </div>
                </div>
              </motion.div>

              {/* Hand SVG - rises with the assembly */}
              <motion.svg 
                className="absolute -bottom-[50px] left-1/2 -translate-x-1/2 w-[320px] h-[200px] z-20 drop-shadow-[0_-10px_30px_rgba(0,0,0,0.8)]" 
                viewBox="0 0 320 200" 
                fill="none"
                initial={{ y: 80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6, duration: 1, type: "spring", stiffness: 60 }}
              >
                {/* Abstract hand silhouette gripping the phone from below */}
                {/* Palm base */}
                <path d="M80 200 L80 150 Q80 120, 100 100 L110 80 Q115 70, 125 72 Q135 75, 130 90 L125 110 Q122 120, 125 130 L130 200 Z" fill="#0c0c18" />
                {/* Thumb */}
                <path d="M80 145 Q65 135, 55 115 Q48 100, 60 95 Q72 92, 78 108 Q82 120, 80 135" fill="#0c0c18" />
                {/* Fingers wrapping right side */}
                <path d="M190 200 L195 130 Q195 120, 205 100 L210 80 Q213 70, 205 68 Q195 68, 192 82 L185 110 Q182 125, 185 140 L190 200 Z" fill="#0c0c18" />
                <path d="M210 200 L218 140 Q220 125, 230 105 Q235 95, 225 92 Q215 92, 212 105 L205 130 Q202 145, 205 160 L210 200 Z" fill="#0c0c18" />
                {/* Palm connection */}
                <path d="M80 200 Q120 175, 160 175 Q200 175, 240 200 Z" fill="#0c0c18" />
                {/* Subtle skin highlight edges */}
                <path d="M100 100 Q105 95, 110 98" stroke="rgba(255,255,255,0.05)" strokeWidth="1" fill="none" />
                <path d="M205 98 Q200 95, 195 100" stroke="rgba(255,255,255,0.05)" strokeWidth="1" fill="none" />
              </motion.svg>
            </motion.div>
          </div>

          {/* Right Typography Block */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-4 space-y-8 flex flex-col justify-end h-full pt-8 lg:pt-32"
          >
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Generate comprehensive Credit Appraisal Memorandums in minutes. 
              Our AI engine analyzes financial statements, market data, and regulatory filings 
              to deliver bank-ready credit assessments.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Button 
                onClick={() => document.getElementById('login-section')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl h-12 px-8 shadow-[0_0_20px_rgba(79,70,229,0.4)] transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(79,70,229,0.6)]"
              >
                Get Started <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
              <Button variant="outline" className="border-slate-700 bg-slate-900/50 text-slate-200 hover:bg-slate-800 hover:text-white rounded-xl h-12 px-6 backdrop-blur-sm transition-all hover:scale-105">
                Learn More
              </Button>
            </div>
          </motion.div>

        </div>

        {/* Scroll Down Indicator + Login Button */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex items-center gap-6"
        >
          <Button
            onClick={() => scrollToAuth("login")}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-full h-11 px-8 shadow-[0_0_20px_rgba(79,70,229,0.4)] transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(79,70,229,0.5)]"
          >
            Login
          </Button>
          <Button
            onClick={() => scrollToAuth("signup")}
            variant="outline"
            className="border-slate-600 bg-slate-900/60 text-slate-200 hover:bg-slate-800 hover:text-white rounded-full h-11 px-8 backdrop-blur-sm transition-all hover:scale-105"
          >
            Sign Up
          </Button>
          <div 
            className="flex flex-col items-center gap-1 cursor-pointer"
            onClick={() => scrollToAuth("login")}
          >
            <span className="text-xs text-slate-500 uppercase tracking-widest">Sign In</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <ChevronDown className="w-5 h-5 text-slate-500" />
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* ============================================================
          SECTION 2: LOGIN FORM
          ============================================================ */}
      <section 
        id="login-section" 
        className="relative min-h-screen w-full flex items-center justify-center py-20 px-6 overflow-hidden"
        style={{ color: 'var(--hero-text)' }}
      >
        {/* Background for login section */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full blur-[120px]" style={{ backgroundColor: 'var(--hero-orb-cool)', opacity: 0.15 }} />
          <div 
            className="absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
              backgroundSize: '4rem 4rem',
              opacity: 'var(--hero-grid-opacity)'
            }}
          />
        </div>

        <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-12 relative z-10">
          {/* Left Side - Features */}
          <motion.div
            initial={{ x: -60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring" }}
            className="flex flex-col justify-center space-y-8 text-white"
          >
            <div>
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, type: "spring", stiffness: 260 }}
                className="inline-flex items-center gap-3 mb-6"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-500/30">
                  <span className="text-3xl font-bold">IC</span>
                </div>
                <div>
                  <h2 className="text-4xl font-bold">Intelli-Credit</h2>
                  <p className="text-blue-300 text-sm">Enterprise Grade • Bank Ready</p>
                </div>
              </motion.div>

              <motion.h2
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="text-3xl font-bold mb-4 text-white"
              >
                Sign in to continue
              </motion.h2>
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="text-lg text-slate-400 mb-8"
              >
                Access the credit decisioning platform trusted by India's leading financial institutions.
              </motion.p>
            </div>

            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="grid grid-cols-2 gap-4"
            >
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 + index * 0.1, type: "spring" }}
                    whileHover={{ scale: 1.05 }}
                    className="bg-slate-800/30 backdrop-blur-lg rounded-xl p-4 border border-slate-700/50"
                  >
                    <Icon className="w-8 h-8 text-blue-400 mb-2" />
                    <h3 className="font-semibold mb-1 text-white">{feature.title}</h3>
                    <p className="text-xs text-slate-400">{feature.description}</p>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Right Side - Auth Form */}
          <motion.div
            initial={{ x: 60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring" }}
          >
            <Card className="border border-slate-800 shadow-2xl bg-slate-900/80 backdrop-blur-xl shadow-indigo-500/10">
              <CardHeader className="space-y-1">
                {/* Tab toggle */}
                <div className="flex bg-slate-800/60 rounded-lg p-1 mb-4">
                  <button
                    onClick={() => setAuthMode("login")}
                    className={`flex-1 py-2.5 text-sm font-medium rounded-md transition-all ${
                      authMode === "login"
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => setAuthMode("signup")}
                    className={`flex-1 py-2.5 text-sm font-medium rounded-md transition-all ${
                      authMode === "signup"
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    Sign Up
                  </button>
                </div>

                <CardTitle className="text-2xl text-white">
                  {authMode === "login" ? "Welcome Back" : "Create Account"}
                </CardTitle>
                <CardDescription className="text-slate-400">
                  {authMode === "login"
                    ? "Enter your credentials to access the platform"
                    : "Register your company to get started"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* ========== SIGN IN FORM ========== */}
                {authMode === "login" && (
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="login-company" className="text-slate-300">Company Name</Label>
                      <div className="relative">
                        <Building2 className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                        <Input
                          id="login-company"
                          placeholder="Acme Corporation Pvt. Ltd."
                          className="pl-10 bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-600 focus:border-blue-500"
                          value={formData.companyName}
                          onChange={(e) =>
                            setFormData({ ...formData, companyName: e.target.value })
                          }
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="login-email" className="text-slate-300">Email</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                        <Input
                          id="login-email"
                          type="email"
                          placeholder="cfo@company.com"
                          className="pl-10 bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-600 focus:border-blue-500"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="login-password" className="text-slate-300">Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                        <Input
                          id="login-password"
                          type="password"
                          placeholder="••••••••"
                          className="pl-10 bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-600 focus:border-blue-500"
                          value={formData.password}
                          onChange={(e) =>
                            setFormData({ ...formData, password: e.target.value })
                          }
                        />
                      </div>
                    </div>

                    <Button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white h-12 rounded-xl shadow-[0_0_20px_rgba(79,70,229,0.3)] transition-all hover:shadow-[0_0_30px_rgba(79,70,229,0.5)]">
                      Sign In
                    </Button>

                    <div className="mt-4 text-center">
                      <p className="text-sm text-slate-500">
                        Don't have an account?{" "}
                        <button
                          type="button"
                          onClick={() => setAuthMode("signup")}
                          className="text-blue-400 hover:text-blue-300 font-medium transition-colors"
                        >
                          Sign Up
                        </button>
                      </p>
                    </div>
                  </form>
                )}

                {/* ========== SIGN UP FORM ========== */}
                {authMode === "signup" && (
                  <form onSubmit={handleSignup} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="signup-company" className="text-slate-300">Company Name</Label>
                      <div className="relative">
                        <Building2 className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                        <Input
                          id="signup-company"
                          placeholder="Acme Corporation Pvt. Ltd."
                          className="pl-10 bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-600 focus:border-blue-500"
                          value={signupData.companyName}
                          onChange={(e) =>
                            setSignupData({ ...signupData, companyName: e.target.value })
                          }
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="signup-email" className="text-slate-300">Email</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                        <Input
                          id="signup-email"
                          type="email"
                          placeholder="cfo@company.com"
                          className="pl-10 bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-600 focus:border-blue-500"
                          value={signupData.email}
                          onChange={(e) =>
                            setSignupData({ ...signupData, email: e.target.value })
                          }
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="signup-password" className="text-slate-300">Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                        <Input
                          id="signup-password"
                          type="password"
                          placeholder="Min 6 characters"
                          className="pl-10 bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-600 focus:border-blue-500"
                          value={signupData.password}
                          onChange={(e) =>
                            setSignupData({ ...signupData, password: e.target.value })
                          }
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="signup-confirm" className="text-slate-300">Confirm Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                        <Input
                          id="signup-confirm"
                          type="password"
                          placeholder="••••••••"
                          className="pl-10 bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-600 focus:border-blue-500"
                          value={signupData.confirmPassword}
                          onChange={(e) =>
                            setSignupData({ ...signupData, confirmPassword: e.target.value })
                          }
                        />
                      </div>
                    </div>

                    <Button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white h-12 rounded-xl shadow-[0_0_20px_rgba(79,70,229,0.3)] transition-all hover:shadow-[0_0_30px_rgba(79,70,229,0.5)]">
                      Create Account
                    </Button>

                    <div className="mt-4 text-center">
                      <p className="text-sm text-slate-500">
                        Already have an account?{" "}
                        <button
                          type="button"
                          onClick={() => setAuthMode("login")}
                          className="text-blue-400 hover:text-blue-300 font-medium transition-colors"
                        >
                          Sign In
                        </button>
                      </p>
                    </div>
                  </form>
                )}

                <div className="mt-6 pt-6 border-t border-slate-800">
                  <div className="text-center text-sm text-slate-500">
                    <p>Demo: Sign up with any details, then sign in with the same credentials</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="mt-6 text-center text-slate-500 text-sm"
            >
              <p>Trusted by SBI, HDFC, ICICI & 100+ Financial Institutions</p>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
