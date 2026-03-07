import { motion } from "motion/react";
import { Copy, ChevronRight, Star } from "lucide-react";
import { Button } from "./button";

export function HeroSection() {
  return (
    <div className="relative min-h-[90vh] w-full overflow-hidden bg-[#05050f] text-slate-100 flex items-center justify-center font-sans">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Subtle Grid overlay */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
            backgroundSize: '4rem 4rem'
          }}
        />

        {/* Vast center-right orange glow */}
        <div className="absolute top-1/2 left-3/4 -translate-y-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-orange-500/20 rounded-full blur-[120px]" />
        
        {/* Deep blue/purple bottom left glow */}
        <div className="absolute bottom-[-100px] left-[-100px] w-[600px] h-[600px] bg-indigo-600/30 rounded-full blur-[100px]" />

        {/* Distant planet orbs */}
        <div className="absolute top-[20%] right-[10%] w-[150px] h-[150px] rounded-full bg-gradient-to-br from-indigo-500/40 to-black/80 blur-sm shadow-inner" />
        <div className="absolute top-[60%] left-[10%] w-[200px] h-[200px] rounded-full bg-gradient-to-tr from-orange-600/30 to-black/90 blur-sm" />

        {/* Sweeping Light Streaks (SVG curves) */}
        <svg className="absolute inset-0 w-full h-full opacity-60" preserveAspectRatio="none">
          <path d="M-100 600 Q 500 200, 1100 500 T 2000 100" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="2" filter="blur(2px)" />
          <path d="M-50 700 Q 400 300, 900 600 T 1800 200" fill="none" stroke="currentColor" strokeWidth="1" className="text-blue-400 opacity-30" />
        </svg>
      </div>

      {/* Main Content Grid */}
      <div className="max-w-7xl w-full mx-auto px-6 lg:px-12 py-12 lg:py-0 grid lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Typography Block */}
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 space-y-8"
        >
          {/* Top Badge */}
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700 backdrop-blur-md">
            <span className="text-sm font-medium text-blue-200">Trading Program</span>
            <span className="w-1 h-1 rounded-full bg-slate-500" />
            <a href="#" className="text-sm text-slate-300 hover:text-white flex items-center transition-colors">
              Learn how it works <ChevronRight className="w-4 h-4 ml-1" />
            </a>
          </div>

          <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] tracking-tight text-white drop-shadow-lg">
            Manage <span className="text-slate-300 font-light">simulated</span> capital <br className="hidden lg:block"/>
            up to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">{"$600K"}</span>
          </h1>

          {/* Stats Bottom Row */}
          <div className="flex gap-12 pt-8">
            <div>
              <div className="text-2xl font-bold">100%</div>
              <div className="text-sm text-slate-400">profit split up</div>
            </div>
            <div>
              <div className="text-2xl font-bold">1</div>
              <div className="text-sm text-slate-400">minimum wait</div>
            </div>
            <div>
              <div className="text-2xl font-bold">24/7</div>
              <div className="text-sm text-slate-400">live support</div>
            </div>
          </div>
        </motion.div>

        {/* Center: Hand & Phone Flip Animation */}
        <div className="lg:col-span-3 flex justify-center relative perspective-[1200px]">
          {/* The Phone Container */}
          <motion.div
            initial={{ rotateY: 180, scale: 0.7, opacity: 0, z: -200 }}
            animate={{ rotateY: 0, scale: 1, opacity: 1, z: 0 }}
            transition={{
              type: "spring",
              stiffness: 40,
              damping: 15,
              delay: 0.5,
              duration: 1.2
            }}
            className="relative w-[300px] h-[600px] preserve-3d"
          >
            {/* Front of phone */}
            <div 
              className="absolute inset-0 bg-[#0d0f25] rounded-[40px] border-[6px] border-slate-800/80 shadow-[0_0_80px_rgba(59,130,246,0.3)] shadow-blue-500/20 overflow-hidden backface-hidden"
              style={{
                background: 'linear-gradient(to bottom, #10122e, #0a0a1a)',
                boxShadow: 'inset 0 0 20px rgba(255,255,255,0.05), 0 0 80px rgba(59,130,246,0.3)'
              }}
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120px] h-[24px] bg-slate-900 rounded-b-2xl blur-[1px]" />
              
              {/* Phone Glowing Interior Logo */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.2, duration: 1 }}
                  className="relative flex flex-col items-center justify-center"
                >
                  <div className="w-32 h-32 rounded-full border border-blue-400/30 flex items-center justify-center relative bg-blue-500/5 shadow-[0_0_50px_rgba(59,130,246,0.2)]">
                    <div className="w-24 h-24 rounded-full border border-blue-300/20 flex flex-col items-center justify-center gap-1.5 p-4">
                      {/* Abstract staggered bars mimicking reference */}
                      <div className="flex w-full justify-between items-end h-[10px]">
                        <div className="w-[45%] h-[4px] bg-blue-200 rounded-sm shadow-[0_0_8px_#60a5fa]" />
                        <div className="w-[45%] h-[6px] bg-white rounded-sm shadow-[0_0_10px_white]" />
                      </div>
                      <div className="flex w-full justify-between items-center h-[10px]">
                        <div className="w-[40%] h-[6px] bg-white rounded-sm shadow-[0_0_10px_white]" />
                        <div className="w-[50%] h-[4px] bg-blue-400 rounded-sm shadow-[0_0_8px_#60a5fa]" />
                      </div>
                      <div className="flex w-full justify-end items-start h-[10px]">
                        <div className="w-[60%] h-[5px] bg-indigo-300 rounded-sm shadow-[0_0_10px_#818cf8]" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Back of phone (visible during flip) */}
            <div 
              className="absolute inset-0 bg-slate-900 rounded-[40px] border-[6px] border-slate-800 flex items-center justify-center pointer-events-none"
              style={{
                transform: 'rotateY(180deg)',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden'
              }}
            >
              <div className="w-16 h-16 rounded-3xl bg-slate-800 flex items-center justify-center shadow-inner">
                 <Star className="w-8 h-8 text-slate-600" />
              </div>
            </div>

            {/* Simulated Hand Overlay holding phone (absolute positioned over phone) */}
            <svg 
              className="absolute -bottom-[20%] -left-[30%] w-[160%] h-[120%] pointer-events-none z-10 opacity-90 drop-shadow-[5px_-10px_20px_rgba(0,0,0,0.8)]" 
              viewBox="0 0 200 300" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Very abstract minimalist hand silhouette */}
              <path d="M40 300 L90 220 Q110 180, 100 130 Q90 90, 80 50 Q75 30, 95 30 Q115 30, 120 70 Q130 140, 135 200 L185 300" fill="#030308" />
              <path d="M30 180 Q60 180, 70 200 Q80 220, 70 240 Q50 240, 20 230" fill="#030308" />
              <path d="M35 130 Q65 130, 75 145 Q80 160, 65 170 Q45 170, 25 160" fill="#030308" />
            </svg>
          </motion.div>
        </div>

        {/* Right Typography Block */}
        <motion.div 
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="lg:col-span-4 pl-0 lg:pl-12 space-y-8 flex flex-col justify-end h-full pt-16 lg:pt-32"
        >
          <p className="text-slate-300 text-sm leading-relaxed max-w-sm">
            Demonstrate your trading prowess, complete the challenge and receive allocated 
            simulated funds from the firm to participate in the futures market 
            without risking your own capital.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl h-12 px-8 shadow-[0_0_20px_rgba(79,70,229,0.4)] transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(79,70,229,0.6)]">
              Get Funded <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
            <Button variant="outline" className="border-slate-700 bg-slate-900/50 text-slate-200 hover:bg-slate-800 hover:text-white rounded-xl h-12 px-6 backdrop-blur-sm transition-all hover:scale-105">
              Join our Discord
            </Button>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
