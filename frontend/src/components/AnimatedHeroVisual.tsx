import React from 'react';
import { 
  Database, 
  ShieldCheck, 
  Sparkles, 
  Zap, 
  ArrowLeft,
  ArrowRight
} from 'lucide-react';

export const AnimatedHeroVisual: React.FC = () => {
  return (
    <div className="relative w-full max-w-2xl mx-auto rounded-2xl bg-white dark:bg-[#100926] border border-slate-200/90 dark:border-purple-500/30 p-5 sm:p-6 shadow-xl shadow-slate-200/50 dark:shadow-[0_12px_40px_rgba(0,0,0,0.6)] overflow-hidden transition-all duration-300 text-slate-800 dark:text-slate-100">
      
      {/* Lightweight CSS ambient glows */}
      <div 
        className="absolute -top-16 -right-16 w-56 h-56 rounded-full pointer-events-none opacity-40 dark:opacity-100"
        style={{ background: 'radial-gradient(circle, rgba(168, 85, 247, 0.2) 0%, transparent 70%)' }}
      />
      <div 
        className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full pointer-events-none opacity-40 dark:opacity-100"
        style={{ background: 'radial-gradient(circle, rgba(6, 182, 212, 0.16) 0%, transparent 70%)' }}
      />

      {/* ========================================================
          TOP TELEMETRY HEADER BAR
          ======================================================== */}
      <div className="relative z-10 flex items-center justify-between pb-3.5 border-b border-slate-200/80 dark:border-purple-500/20 text-xs font-mono">
        {/* Left: tehran node + Gold High Availability Badge */}
        <div className="flex items-center gap-2">
          <span className="text-slate-800 dark:text-white font-medium text-xs tracking-wider">tehran node</span>
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold text-[#F59E0B] border border-[#F59E0B]/50 bg-[#F59E0B]/10 tracking-wider">
            HIGH AVAILABILITY
          </span>
        </div>

        {/* Right: NEXTMINDS ARCHITECTURE with glowing cyan point */}
        <div className="flex items-center gap-2">
          <span className="font-bold text-slate-700 dark:text-slate-200 tracking-wider text-[11px] sm:text-xs">
            NEXTMINDS ARCHITECTURE
          </span>
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-[#0284C7] dark:bg-[#22D3EE] opacity-75 animate-ping" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0284C7] dark:bg-[#22D3EE] shadow-[0_0_8px_#22D3EE] animate-gentle-pulse" />
          </span>
        </div>
      </div>

      {/* ========================================================
          3-COLUMN INTERNAL ARCHITECTURE GRID
          ======================================================== */}
      <div className="relative z-10 my-4 grid grid-cols-1 md:grid-cols-12 gap-3.5 items-stretch">
        
        {/* --------------------------------------------------------
            LEFT COLUMN (Bento: 4 cols): 2 SVG Topology & Neural Cards
            -------------------------------------------------------- */}
        <div className="md:col-span-4 flex flex-col gap-3 justify-between">
          
          {/* Box 1 (Top): هوش مصنوعی و داده (3-Layer Neural Network SVG) */}
          <div className="p-3 rounded-xl bg-slate-50/90 dark:bg-[#140C30] border border-slate-200/80 dark:border-purple-500/25 relative overflow-hidden flex flex-col justify-between hover-card-glow cursor-pointer transition-colors">
            <div className="flex items-center justify-between text-[11px] font-bold text-slate-800 dark:text-slate-200 font-brand mb-1">
              <span>هوش مصنوعی و داده</span>
              <span className="text-[9px] font-mono text-sky-600 dark:text-cyan-300">AI / ML</span>
            </div>

            {/* Pure SVG 3-Layer Neural Network */}
            <div className="relative h-16 w-full flex items-center justify-center my-1">
              <svg className="w-full h-full" viewBox="0 0 170 65" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Connection lines from input to middle */}
                <g className="animate-gentle-pulse">
                  <line x1="20" y1="12" x2="80" y2="10" stroke="rgba(2, 132, 199, 0.45)" strokeWidth="1.2" />
                  <line x1="20" y1="12" x2="80" y2="26" stroke="rgba(2, 132, 199, 0.35)" strokeWidth="1" />
                  <line x1="20" y1="32" x2="80" y2="26" stroke="rgba(2, 132, 199, 0.45)" strokeWidth="1.2" />
                  <line x1="20" y1="32" x2="80" y2="42" stroke="rgba(2, 132, 199, 0.45)" strokeWidth="1.2" />
                  <line x1="20" y1="52" x2="80" y2="42" stroke="rgba(2, 132, 199, 0.35)" strokeWidth="1" />
                  <line x1="20" y1="52" x2="80" y2="58" stroke="rgba(2, 132, 199, 0.45)" strokeWidth="1.2" />

                  {/* Connection lines from middle to output */}
                  <line x1="80" y1="10" x2="140" y2="32" stroke="rgba(168, 85, 247, 0.55)" strokeWidth="1.2" />
                  <line x1="80" y1="26" x2="140" y2="32" stroke="rgba(168, 85, 247, 0.6)" strokeWidth="1.2" />
                  <line x1="80" y1="42" x2="140" y2="32" stroke="rgba(168, 85, 247, 0.6)" strokeWidth="1.2" />
                  <line x1="80" y1="58" x2="140" y2="32" stroke="rgba(168, 85, 247, 0.55)" strokeWidth="1.2" />
                </g>

                {/* Connector exit line pointing right towards center card */}
                <line x1="140" y1="32" x2="168" y2="32" stroke="#0284C7" strokeWidth="2" strokeDasharray="3 2" />
                <polygon points="168,32 163,29 163,35" fill="#0284C7" />

                {/* Layer 1: Input (3 small cyan circular nodes) */}
                <circle cx="20" cy="12" r="3.5" fill="#0284C7" />
                <circle cx="20" cy="32" r="3.5" fill="#0284C7" />
                <circle cx="20" cy="52" r="3.5" fill="#0284C7" />

                {/* Layer 2: Hidden (4 rounded purple/magenta nodes) */}
                <rect x="76" y="6" width="8" height="8" rx="2" fill="#8B5CF6" />
                <rect x="76" y="22" width="8" height="8" rx="2" fill="#8B5CF6" />
                <rect x="76" y="38" width="8" height="8" rx="2" fill="#8B5CF6" />
                <rect x="76" y="54" width="8" height="8" rx="2" fill="#8B5CF6" />

                {/* Layer 3: Output (1 glowing magenta center node) */}
                <circle cx="140" cy="32" r="5.5" fill="#8B5CF6" stroke="#0284C7" strokeWidth="1.5" className="animate-gentle-pulse" />
              </svg>
            </div>
            
            <div className="flex items-center justify-between text-[10px] text-purple-600 dark:text-purple-300/80 font-mono">
              <span>Deep Inference</span>
              <span className="text-sky-600 dark:text-[#22D3EE] flex items-center gap-0.5">
                Output <ArrowRight className="w-2.5 h-2.5" />
              </span>
            </div>
          </div>

          {/* Box 2 (Bottom): توپولوژی شبکه و داده (Distributed Topology Graph) */}
          <div className="p-3 rounded-xl bg-slate-50/90 dark:bg-[#140C30] border border-slate-200/80 dark:border-purple-500/25 relative overflow-hidden flex flex-col justify-between hover-card-glow cursor-pointer transition-colors">
            <div className="flex items-center justify-between text-[11px] font-bold text-slate-800 dark:text-slate-200 font-brand mb-1">
              <span>توپولوژی شبکه و داده</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-cyan-400" />
            </div>

            {/* Pure SVG Mesh Network Graph */}
            <div className="relative h-14 w-full flex items-center justify-center">
              <svg className="w-full h-full" viewBox="0 0 170 55" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Mesh interconnected links */}
                <g className="animate-gentle-pulse">
                  <path d="M 20 28 L 50 12 L 95 24 L 50 42 Z" stroke="rgba(2, 132, 199, 0.45)" strokeWidth="1.2" />
                  <line x1="50" y1="12" x2="50" y2="42" stroke="rgba(2, 132, 199, 0.35)" strokeWidth="1" />
                  <line x1="95" y1="24" x2="140" y2="14" stroke="rgba(168, 85, 247, 0.55)" strokeWidth="1.2" />
                  <line x1="95" y1="24" x2="140" y2="38" stroke="rgba(168, 85, 247, 0.55)" strokeWidth="1.2" />
                  <line x1="140" y1="14" x2="140" y2="38" stroke="rgba(2, 132, 199, 0.45)" strokeWidth="1" />
                </g>

                {/* Connector exit line to center */}
                <line x1="140" y1="26" x2="168" y2="26" stroke="#0284C7" strokeWidth="2" strokeDasharray="3 2" />
                <polygon points="168,26 163,23 163,29" fill="#0284C7" />

                {/* Nodes */}
                <circle cx="20" cy="28" r="3.5" fill="#0284C7" />
                <circle cx="50" cy="12" r="3.5" fill="#8B5CF6" />
                <circle cx="50" cy="42" r="3.5" fill="#8B5CF6" />
                <circle cx="95" cy="24" r="4.5" fill="#F59E0B" />
                <circle cx="140" cy="14" r="3.5" fill="#0284C7" />
                <circle cx="140" cy="38" r="3.5" fill="#0284C7" />
              </svg>
            </div>

            <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400 font-mono">
              <span>Mesh Synchronized</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-bold">99.98%</span>
            </div>
          </div>

        </div>

        {/* --------------------------------------------------------
            CENTER COLUMN (Bento: 4 cols): Primary Mana Core Card
            Dual-Theme Gradient:
            - Light: from-amber-50/60 via-white to-amber-50/30
            - Dark: from-[#1A1238] via-[#120B29] to-[#0A0618] (Never White in Dark!)
            -------------------------------------------------------- */}
        <div 
          className="md:col-span-4 p-4 rounded-xl bg-gradient-to-b from-amber-50/50 via-white to-amber-50/20 dark:from-[#1A1238] dark:via-[#120B29] dark:to-[#0A0618] border-[1.5px] border-[#F59E0B] flex flex-col items-center justify-between text-center relative overflow-hidden group transition-all duration-300 hover:shadow-[0_0_35px_rgba(245,158,11,0.3)] cursor-pointer"
          style={{ boxShadow: '0 0 25px rgba(245, 158, 11, 0.18)' }}
        >
          {/* Subtle Ambient Behind Core */}
          <div 
            className="absolute inset-0 pointer-events-none opacity-40 dark:opacity-100"
            style={{ background: 'radial-gradient(circle at 50% 30%, rgba(168, 85, 247, 0.22) 0%, transparent 70%)' }}
          />

          {/* 1. Logo Icon Inside Glowing Square Frame with Gradient Border */}
          <div className="relative my-1 shrink-0">
            <div 
              className="w-16 h-16 rounded-2xl p-[1.5px] bg-gradient-to-tr from-[#0284C7] via-[#22D3EE] to-[#F59E0B] shadow-[0_0_18px_rgba(56,189,248,0.35)] flex items-center justify-center"
            >
              <div className="w-full h-full rounded-[14px] bg-white dark:bg-[#0A0518] flex items-center justify-center p-2 relative overflow-hidden shadow-inner">
                <img 
                  src="/logo-transparent.png" 
                  alt="هسته مانا" 
                  className="w-11 h-11 object-contain filter drop-shadow-[0_0_8px_rgba(56,189,248,0.5)]" 
                />
              </div>
            </div>
          </div>

          {/* 2. Headline */}
          <div className="my-1.5">
            <h4 className="font-brand font-extrabold text-base text-slate-900 dark:text-white tracking-tight transition-colors">
              هسته یکپارچگی مانا
            </h4>
          </div>
          
          {/* 3. English Status: Operational Status & pipeline in cyan */}
          <div className="space-y-1 my-1">
            <div className="text-[10px] font-mono text-slate-600 dark:text-slate-300">
              Operational Status
            </div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-sky-50 dark:bg-cyan-950/80 border border-sky-300 dark:border-cyan-500/40 text-[10px] font-mono text-sky-700 dark:text-[#22D3EE]">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-600 dark:bg-[#22D3EE]" />
              <span>pipeline: synchronized</span>
            </div>
          </div>

          {/* 4. Bottom Gold Text: تراز پایایی ۹۹.۹٪ */}
          <div className="mt-2 pt-2.5 border-t border-slate-200 dark:border-purple-500/25 w-full flex items-center justify-center gap-1.5 text-xs font-bold text-[#D97706] dark:text-[#F59E0B] font-brand">
            <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span>تراز پایایی ۹۹.۹٪</span>
          </div>
        </div>

        {/* --------------------------------------------------------
            RIGHT COLUMN (Bento: 4 cols): 3 Small Vertical Module Boxes
            -------------------------------------------------------- */}
        <div className="md:col-span-4 flex flex-col gap-2.5 justify-between">
          
          {/* Box 1: تحلیل داده / هوش تجاری */}
          <div className="p-2.5 px-3 rounded-xl bg-slate-50/90 dark:bg-[#140C30] border border-slate-200/80 dark:border-purple-500/25 flex flex-col justify-between hover-card-glow cursor-pointer transition-colors">
            <div className="flex items-center justify-between mb-1.5">
              <div className="text-start">
                <div className="text-[11px] font-bold text-slate-800 dark:text-white font-brand">تحلیل داده</div>
                <div className="text-[9px] text-slate-500 dark:text-slate-400 font-body">داشبوردهای هوش تجاری</div>
              </div>
              <div className="p-1.5 rounded-lg bg-sky-100 dark:bg-cyan-500/15 text-sky-600 dark:text-[#22D3EE] border border-sky-200 dark:border-cyan-500/30">
                <Database className="w-3.5 h-3.5" />
              </div>
            </div>
            {/* Gradient progress bar */}
            <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div className="w-4/5 h-full rounded-full bg-gradient-to-r from-[#0284C7] to-[#10B981]" />
            </div>
          </div>

          {/* Box 2: پردازش بلادرنگ (Real-Time + Wave Line + 15 Vertical Bars) */}
          <div className="p-2.5 px-3 rounded-xl bg-slate-50/90 dark:bg-[#140C30] border border-slate-200/80 dark:border-purple-500/25 flex flex-col justify-between hover-card-glow cursor-pointer transition-colors">
            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="text-[#D97706] dark:text-[#F59E0B] font-bold flex items-center gap-1">
                <Zap className="w-3 h-3 text-[#F59E0B]" />
                Real-Time
              </span>
              <span className="text-sky-700 dark:text-cyan-300 text-[9px]">1.8k ops/s</span>
            </div>

            {/* SVG Wave Line */}
            <div className="h-3 w-full my-0.5">
              <svg className="w-full h-full" viewBox="0 0 100 12" fill="none" preserveAspectRatio="none">
                <path d="M0 6 Q 15 0, 30 6 T 60 6 T 90 6 T 100 6" stroke="#0284C7" strokeWidth="1.2" fill="none" />
              </svg>
            </div>

            {/* Vertical Bar Chart with 15 Short and Tall Bars (Blue & Emerald Gradient) */}
            <div className="flex items-end justify-between gap-[2px] h-6 w-full pt-1">
              {[35, 55, 45, 80, 65, 90, 75, 100, 70, 85, 60, 95, 50, 78, 62].map((heightVal, idx) => (
                <div
                  key={idx}
                  className="flex-1 rounded-t-sm"
                  style={{
                    height: `${heightVal}%`,
                    background: idx % 2 === 0 
                      ? 'linear-gradient(to top, #0284C7, #10B981)' 
                      : 'linear-gradient(to top, #2563EB, #06B6D4)'
                  }}
                />
              ))}
            </div>
          </div>

          {/* Box 3: سرعت پردازش / اتصال و امنیت */}
          <div className="p-2.5 px-3 rounded-xl bg-slate-50/90 dark:bg-[#140C30] border border-slate-200/80 dark:border-purple-500/25 flex items-center justify-between hover-card-glow cursor-pointer transition-colors">
            <div className="text-start space-y-1">
              <div className="text-[11px] font-bold text-slate-800 dark:text-white font-brand">اتصال پردازشی امن</div>
              <div className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-sky-100 dark:bg-purple-900/60 text-sky-800 dark:text-purple-200 text-[9px] font-mono border border-sky-200 dark:border-purple-500/30">
                <ShieldCheck className="w-2.5 h-2.5 text-emerald-600 dark:text-emerald-400" />
                <span>یکپارچه‌سازی امن</span>
              </div>
            </div>
            {/* Gold connector link to center card */}
            <div className="flex items-center text-[#D97706] dark:text-[#F59E0B]">
              <span className="w-4 h-[1.5px] bg-[#F59E0B]" />
              <ArrowLeft className="w-3.5 h-3.5 -mr-1" />
            </div>
          </div>

        </div>

      </div>

      {/* ========================================================
          BOTTOM ROW: 3 Horizontal Stat Metric Cards
          ======================================================== */}
      <div className="relative z-10 pt-3 border-t border-slate-200/80 dark:border-purple-500/20 grid grid-cols-3 gap-2.5 text-center">
        
        {/* Stat 1 (Left): Large Gold 40% Optimization */}
        <div className="p-2.5 rounded-xl bg-slate-50/90 dark:bg-[#140C30] border border-slate-200/80 dark:border-purple-500/20 hover-card-glow cursor-pointer transition-colors">
          <div className="text-base sm:text-lg font-black text-[#D97706] dark:text-[#F59E0B] font-mono leading-tight">
            ۴۰٪ بهینه‌سازی
          </div>
          <div className="text-[10px] text-slate-600 dark:text-slate-300 font-body mt-0.5">
            کاهش اصطکاک فرآیندی
          </div>
        </div>

        {/* Stat 2 (Center): Large Cyan < 25ms */}
        <div className="p-2.5 rounded-xl bg-slate-50/90 dark:bg-[#140C30] border border-slate-200/80 dark:border-purple-500/20 hover-card-glow cursor-pointer transition-colors">
          <div className="text-base sm:text-lg font-black text-sky-600 dark:text-[#22D3EE] font-mono leading-tight" dir="ltr">
            &lt; ۲۵ ms
          </div>
          <div className="text-[10px] text-slate-600 dark:text-slate-300 font-body mt-0.5">
            سرعت پردازش داده
          </div>
        </div>

        {/* Stat 3 (Right): Large Slate/White 151 Systems */}
        <div className="p-2.5 rounded-xl bg-slate-50/90 dark:bg-[#140C30] border border-slate-200/80 dark:border-purple-500/20 hover-card-glow cursor-pointer transition-colors">
          <div className="text-base sm:text-lg font-black text-slate-900 dark:text-white font-mono leading-tight">
            ۱۵۱ سامانه
          </div>
          <div className="text-[10px] text-slate-600 dark:text-slate-300 font-body mt-0.5">
            راهکارهای عملیاتی
          </div>
        </div>

      </div>

    </div>
  );
};
