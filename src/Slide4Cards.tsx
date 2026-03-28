import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, TabletSmartphone, Lightbulb, Cloud } from 'lucide-react';

export const OfflineCard = ({ isExpanded, onClick }: { isExpanded: boolean, onClick?: () => void }) => (
  <motion.div 
    layoutId="card-offline"
    onClick={onClick}
    className={`bg-gradient-to-b from-slate-900/60 to-slate-950/80 backdrop-blur-2xl border border-white/5 p-8 rounded-[2.5rem] flex flex-col items-center text-center relative overflow-hidden group shadow-2xl transition-all duration-500 cursor-pointer ${isExpanded ? 'w-full h-full justify-center' : 'h-full'}`}
  >
    <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-transparent via-[#39FF14]/50 to-transparent" />
    <div className="absolute -right-20 -top-20 w-40 h-40 bg-[#39FF14]/5 blur-[80px] rounded-full group-hover:bg-[#39FF14]/10 transition-colors duration-700" />
    
    {/* Diagram */}
    <motion.div layoutId="diagram-offline" className={`relative w-full max-w-[320px] aspect-square flex items-center justify-center mb-10 ${isExpanded ? 'scale-[1.5] my-20' : ''}`}>
      {/* Local Network Boundary */}
      <div className="absolute w-full h-full border border-[#39FF14]/10 rounded-full bg-[#39FF14]/5" />
      <div className="absolute w-[90%] h-[90%] border border-dashed border-[#39FF14]/20 rounded-full animate-[spin_60s_linear_infinite]" />
      
      <div className="absolute inset-0 w-full h-full">
        {/* SVG Connections and Packets */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 200 200">
          <path 
            d="M 40 160 L 100 100 L 160 160" 
            fill="none" 
            stroke="#39FF14" 
            strokeWidth="1.5" 
            strokeDasharray="6 6" 
            className="opacity-30" 
          />

          <motion.circle r="6" fill="#39FF14" className="shadow-[0_0_20px_#39FF14]">
            <animateMotion 
              path="M 40 160 L 100 100 L 160 160" 
              dur="2.5s" 
              repeatCount="indefinite" 
            />
          </motion.circle>
        </svg>

        {/* Hub (Center) */}
        <div className="absolute left-[50%] top-[50%] -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
          <div className="w-20 h-20 bg-slate-800/90 rounded-3xl border-2 border-[#39FF14] flex items-center justify-center mb-2 shadow-[0_0_40px_rgba(57,255,20,0.2)] group-hover:shadow-[0_0_60px_rgba(57,255,20,0.4)] transition-all duration-500">
            <Cpu className="w-10 h-10 text-[#39FF14]" />
          </div>
          <span className="text-[9px] uppercase tracking-[0.2em] text-[#39FF14] font-black bg-slate-950/50 px-2 py-0.5 rounded backdrop-blur-sm">LOCAL HUB</span>
        </div>

        {/* Phone (Bottom Left) */}
        <div className="absolute left-[20%] top-[80%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
          <div className="w-14 h-14 bg-slate-800/90 rounded-3xl border border-white/10 flex items-center justify-center mb-2 shadow-xl group-hover:border-[#39FF14]/50 transition-all duration-500">
            <TabletSmartphone className="w-7 h-7 text-white/80" />
          </div>
          <span className="text-[9px] uppercase tracking-[0.2em] text-white/50 font-bold bg-slate-950/50 px-2 py-0.5 rounded backdrop-blur-sm">Phone</span>
        </div>

        {/* Device (Bottom Right) */}
        <div className="absolute left-[80%] top-[80%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
          <div className="w-14 h-14 bg-slate-800/90 rounded-3xl border border-white/10 flex items-center justify-center mb-2 shadow-xl group-hover:border-[#39FF14]/50 transition-all duration-500">
            <Lightbulb className="w-7 h-7 text-white/80" />
          </div>
          <span className="text-[9px] uppercase tracking-[0.2em] text-white/50 font-bold bg-slate-950/50 px-2 py-0.5 rounded backdrop-blur-sm">Device</span>
        </div>
      </div>
    </motion.div>

    <motion.h3 layoutId="title-offline" className={`font-bold text-white mb-3 tracking-wide ${isExpanded ? 'text-5xl' : 'text-2xl'}`}>Offline</motion.h3>
    <motion.p layoutId="desc-offline" className={`text-white/60 leading-relaxed px-4 ${isExpanded ? 'text-2xl max-w-3xl' : 'text-sm'}`}>Direct local communication. No external dependencies. Maximum privacy and speed.</motion.p>
  </motion.div>
);

export const OnlineCard = ({ isExpanded, onClick }: { isExpanded: boolean, onClick?: () => void }) => (
  <motion.div 
    layoutId="card-online"
    onClick={onClick}
    className={`bg-gradient-to-b from-slate-900/60 to-slate-950/80 backdrop-blur-2xl border border-white/5 p-8 rounded-[2.5rem] flex flex-col items-center text-center relative overflow-hidden group shadow-2xl transition-all duration-500 cursor-pointer ${isExpanded ? 'w-full h-full justify-center' : 'h-full'}`}
  >
    <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-transparent via-[#00FFFF]/50 to-transparent" />
    <div className="absolute -right-20 -top-20 w-40 h-40 bg-[#00FFFF]/5 blur-[80px] rounded-full group-hover:bg-[#00FFFF]/10 transition-colors duration-700" />
    
    {/* Diagram */}
    <motion.div layoutId="diagram-online" className={`relative w-full max-w-[320px] aspect-square flex items-center justify-center mb-10 ${isExpanded ? 'scale-[1.5] my-20' : ''}`}>
      <div className="absolute inset-0 w-full h-full">
        {/* Connection Path */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 200 200">
          {/* Path: Remote App -> Cloud -> Hub -> Device */}
          <path 
            d="M 40 160 Q 40 20 100 20 L 100 110 L 160 160" 
            fill="none" 
            stroke="#00FFFF" 
            strokeWidth="1" 
            strokeDasharray="4 4" 
            className="opacity-20"
          />
          
          {/* Animated Packet */}
          <motion.circle r="5" fill="#00FFFF" className="shadow-[0_0_20px_#00FFFF]">
            <animateMotion 
              path="M 40 160 Q 40 20 100 20 L 100 110 L 160 160" 
              dur="3s" 
              repeatCount="indefinite" 
            />
          </motion.circle>
        </svg>

        {/* Phone (Remote) */}
        <div className="absolute left-[20%] top-[80%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
          <div className="w-14 h-14 bg-slate-800/90 rounded-2xl border border-white/10 flex items-center justify-center mb-2 shadow-lg group-hover:border-[#00FFFF]/50 transition-all duration-500">
            <TabletSmartphone className="w-7 h-7 text-white/80" />
          </div>
          <span className="text-[9px] uppercase tracking-[0.2em] text-white/50 font-bold bg-slate-950/50 px-2 py-0.5 rounded backdrop-blur-sm">Remote App</span>
        </div>

        {/* Cloud */}
        <div className="absolute left-[50%] top-[10%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
          <div className="w-16 h-16 bg-slate-800 rounded-full border-2 border-[#00FFFF] flex items-center justify-center mb-1 shadow-[0_0_30px_rgba(0,255,255,0.2)] group-hover:shadow-[0_0_50px_rgba(0,255,255,0.4)] transition-all duration-500">
            <Cloud className="w-8 h-8 text-[#00FFFF]" />
          </div>
          <span className="text-[9px] uppercase tracking-[0.25em] text-[#00FFFF] font-black bg-slate-950/50 px-2 py-0.5 rounded backdrop-blur-sm">CLOUD INTERNET</span>
        </div>

        {/* Home Hub (Center) */}
        <div className="absolute left-[50%] top-[55%] -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
          <div className="w-16 h-16 bg-slate-900/90 rounded-2xl border border-white/20 flex items-center justify-center mb-2 shadow-xl group-hover:border-[#00FFFF]/50 transition-all duration-500">
            <Cpu className="w-8 h-8 text-white/90" />
          </div>
          <span className="text-[9px] uppercase tracking-[0.2em] text-white/50 font-bold bg-slate-950/50 px-2 py-0.5 rounded backdrop-blur-sm">Home Hub</span>
        </div>

        {/* Device (Bottom Right) */}
        <div className="absolute left-[80%] top-[80%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
          <div className="w-14 h-14 bg-slate-800/90 rounded-2xl border border-white/10 flex items-center justify-center mb-2 shadow-lg group-hover:border-[#00FFFF]/50 transition-all duration-500">
            <Lightbulb className="w-7 h-7 text-white/80" />
          </div>
          <span className="text-[9px] uppercase tracking-[0.2em] text-white/50 font-bold bg-slate-950/50 px-2 py-0.5 rounded backdrop-blur-sm">Device</span>
        </div>
      </div>
    </motion.div>

    <motion.h3 layoutId="title-online" className={`font-bold text-white mb-3 tracking-wide ${isExpanded ? 'text-5xl' : 'text-2xl'}`}>Online</motion.h3>
    <motion.p layoutId="desc-online" className={`text-white/60 leading-relaxed px-4 ${isExpanded ? 'text-2xl max-w-3xl' : 'text-sm'}`}>Global remote access. Real-time cloud synchronization. Control from anywhere.</motion.p>
  </motion.div>
);

export const HybridCard = ({ isExpanded, onClick }: { isExpanded: boolean, onClick?: () => void }) => (
  <motion.div 
    layoutId="card-hybrid"
    onClick={onClick}
    className={`bg-gradient-to-b from-slate-900/60 to-slate-950/80 backdrop-blur-2xl border border-white/5 p-8 rounded-[2.5rem] flex flex-col items-center text-center relative overflow-hidden group shadow-2xl transition-all duration-500 cursor-pointer ${isExpanded ? 'w-full h-full justify-center' : 'h-full'}`}
  >
    <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-transparent via-[#8A2BE2]/50 to-transparent" />
    <div className="absolute -right-20 -top-20 w-40 h-40 bg-[#8A2BE2]/5 blur-[80px] rounded-full group-hover:bg-[#8A2BE2]/10 transition-colors duration-700" />
    
    {/* Diagram */}
    <motion.div layoutId="diagram-hybrid" className={`relative w-full max-w-[320px] aspect-square flex items-center justify-center mb-10 ${isExpanded ? 'scale-[1.5] my-20' : ''}`}>
      {/* Local Ring */}
      <div className="absolute w-full h-full border-2 border-dashed border-[#8A2BE2]/20 rounded-full animate-[spin_40s_linear_infinite]" />
      
      <div className="absolute inset-0 w-full h-full">
        {/* SVG Connections for Hybrid Paths */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 200 200">
          {/* Path 1: Local Flow (Phone -> Hub -> Device) */}
          <path 
            id="localPath"
            d="M 40 160 L 100 100 L 160 160" 
            fill="none"
            stroke="#8A2BE2" 
            strokeWidth="1.5" 
            strokeDasharray="6 6" 
            className="opacity-30" 
          />
          
          {/* Path 2: Remote Flow (Phone -> Internet -> Hub -> Device) */}
          <path 
            id="remotePath"
            d="M 40 160 Q 40 20 100 20 L 100 100 L 160 160" 
            fill="none" 
            stroke="#00FFFF" 
            strokeWidth="1.5" 
            strokeDasharray="6 6" 
            className="opacity-30" 
          />

          {/* Animated Packets - Sequential Timing */}
          <motion.circle r="6" fill="#8A2BE2" className="shadow-[0_0_20px_#8A2BE2]">
            <animateMotion 
              path="M 40 160 L 100 100 L 160 160" 
              dur="2.5s" 
              begin="0s; remoteAnim.end + 0.5s"
              id="localAnim"
              repeatCount="1"
            />
          </motion.circle>

          <motion.circle r="6" fill="#00FFFF" className="shadow-[0_0_20px_#00FFFF]">
            <animateMotion 
              path="M 40 160 Q 40 20 100 20 L 100 100 L 160 160" 
              dur="3.5s" 
              begin="localAnim.end + 0.5s"
              id="remoteAnim"
              repeatCount="1"
            />
          </motion.circle>
        </svg>

        {/* Hub (Center) */}
        <div className="absolute left-[50%] top-[50%] -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
          <div className="w-20 h-20 bg-slate-800/90 rounded-3xl border-2 border-[#8A2BE2] flex items-center justify-center mb-2 shadow-[0_0_40px_rgba(138,43,226,0.2)] group-hover:shadow-[0_0_60px_rgba(138,43,226,0.4)] transition-all duration-500">
            <Cpu className="w-10 h-10 text-[#8A2BE2]" />
          </div>
          <span className="text-[9px] uppercase tracking-[0.2em] text-[#8A2BE2] font-black bg-slate-950/50 px-2 py-0.5 rounded backdrop-blur-sm">HYBRID CORE</span>
        </div>

        {/* Cloud (Top) */}
        <div className="absolute left-[50%] top-[10%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
          <Cloud className="w-10 h-10 text-[#00FFFF] drop-shadow-[0_0_15px_#00FFFF]" />
          <span className="text-[9px] uppercase tracking-[0.2em] text-[#00FFFF] font-bold mt-1 bg-slate-950/50 px-2 py-0.5 rounded backdrop-blur-sm">Internet</span>
        </div>

        {/* Local Phone (Bottom Left) */}
        <div className="absolute left-[20%] top-[80%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
          <div className="w-14 h-14 bg-slate-800/90 rounded-3xl border border-white/10 flex items-center justify-center mb-2 shadow-xl group-hover:border-[#8A2BE2]/50 transition-all duration-500">
            <TabletSmartphone className="w-7 h-7 text-white/80" />
          </div>
          <span className="text-[9px] uppercase tracking-[0.2em] text-white/50 font-bold bg-slate-950/50 px-2 py-0.5 rounded backdrop-blur-sm">Phone</span>
        </div>

        {/* Local Device (Bottom Right) */}
        <div className="absolute left-[80%] top-[80%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
          <div className="w-14 h-14 bg-slate-800/90 rounded-3xl border border-white/10 flex items-center justify-center mb-2 shadow-xl group-hover:border-[#8A2BE2]/50 transition-all duration-500">
            <Lightbulb className="w-7 h-7 text-white/80" />
          </div>
          <span className="text-[9px] uppercase tracking-[0.2em] text-white/50 font-bold bg-slate-950/50 px-2 py-0.5 rounded backdrop-blur-sm">Device</span>
        </div>

        {/* Sync Waves */}
        <motion.div 
          animate={{ scale: [1, 1.8], opacity: [0.3, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute left-[50%] top-[50%] -translate-x-1/2 -translate-y-1/2 w-20 h-20 border border-[#8A2BE2] rounded-full pointer-events-none"
        />
      </div>
    </motion.div>

    <motion.h3 layoutId="title-hybrid" className={`font-bold text-white mb-3 tracking-wide ${isExpanded ? 'text-5xl' : 'text-2xl'}`}>Hybrid</motion.h3>
    <motion.p layoutId="desc-hybrid" className={`text-white/60 leading-relaxed px-4 ${isExpanded ? 'text-2xl max-w-3xl' : 'text-sm'}`}>Dual-path redundancy. Local speed with cloud resilience. Automatic failover.</motion.p>
  </motion.div>
);
