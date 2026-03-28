import React, { useState, useEffect, useCallback, useRef, useLayoutEffect } from 'react';
import { AnimatePresence, motion, useMotionValue, useTransform, animate } from 'motion/react';
import { QRCodeSVG } from 'qrcode.react';
import { GoogleGenAI } from "@google/genai";
import { 
  ChevronLeft, ChevronRight, ShieldAlert, 
  BrickWall, DollarSign, WifiOff, Cpu, 
  Cloud, TabletSmartphone, ToggleRight, QrCode,
  Network, Zap, Lightbulb, Lock, ServerOff,
  Signal, Wifi, Battery, Search, Loader2, AlertCircle,
  Router, Home, Hammer, Radio, Server, Activity, X,
  ArrowLeft, Video, Phone, MoreVertical, Smile, Paperclip, Camera, Mic, Check
} from 'lucide-react';
import { Counter } from './components/Counter';

// --- Reusable Animation Variants ---
const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const fadeUpItem = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } }
};

// --- Slide Components ---

const Slide1 = () => {
  const [wifiState, setWifiState] = useState('searching'); // 'searching', 'connecting', 'failed'

  useEffect(() => {
    let t1: NodeJS.Timeout, t2: NodeJS.Timeout;
    const runCycle = () => {
      setWifiState('searching');
      t1 = setTimeout(() => setWifiState('connecting'), 1500);
      t2 = setTimeout(() => setWifiState('failed'), 4000);
    };
    runCycle();
    const interval = setInterval(runCycle, 8000); // Loop every 8 seconds
    return () => { clearTimeout(t1); clearTimeout(t2); clearInterval(interval); };
  }, []);

  return (
    <div 
      className="flex flex-col md:flex-row items-center justify-center h-full space-y-12 md:space-y-0 md:space-x-20 w-full max-w-6xl mx-auto px-8"
      style={{ perspective: '2000px' }}
    >
      {/* 3D iPhone */}
      <motion.div
        initial={{ y: 600, rotateX: 40, rotateY: -30, rotateZ: -10, scale: 0.6 }}
        animate={{ y: 0, rotateX: 10, rotateY: -15, rotateZ: 0, scale: 1 }}
        transition={{ type: "spring", damping: 20, stiffness: 80, duration: 2 }}
        className="relative w-[280px] md:w-[320px] h-[580px] md:h-[650px] bg-slate-950 rounded-[3.5rem] border-[12px] border-slate-800 shadow-[30px_30px_60px_rgba(0,0,0,0.8),-10px_-10px_30px_rgba(255,255,255,0.05)] overflow-hidden flex flex-col shrink-0"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Dynamic Island */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-8 bg-black rounded-full z-30 flex items-center justify-between px-3">
          <div className="w-2 h-2 rounded-full bg-green-900/50" />
        </div>

        {/* Status Bar */}
        <div className="w-full h-12 flex items-center justify-between px-6 pt-2 text-white/80 text-xs font-medium z-20">
          <span>9:41</span>
          <div className="flex items-center space-x-2">
            <Signal className="w-4 h-4" />
            {wifiState === 'searching' && <Wifi className="w-4 h-4 opacity-50 animate-pulse" />}
            {wifiState === 'connecting' && <Wifi className="w-4 h-4 text-yellow-400 animate-pulse" />}
            {wifiState === 'failed' && <WifiOff className="w-4 h-4 text-red-500" />}
            <Battery className="w-5 h-5" />
          </div>
        </div>

        {/* App UI */}
        <div className="flex-1 flex flex-col items-center justify-center p-6 relative">
          {/* Background glow */}
          <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 to-slate-950" />

          <motion.div
            animate={wifiState === 'failed' ? { x: [-5, 5, -5, 5, 0] } : {}}
            transition={{ duration: 0.4 }}
            className="relative z-10 flex flex-col items-center w-full"
          >
            <div className="w-24 h-24 rounded-full bg-slate-900 border border-white/10 flex items-center justify-center mb-8 shadow-lg relative">
              {wifiState === 'searching' && <Search className="w-10 h-10 text-white/50 animate-pulse" />}
              {wifiState === 'connecting' && <Loader2 className="w-10 h-10 text-blue-400 animate-spin" />}
              {wifiState === 'failed' && <WifiOff className="w-10 h-10 text-red-500" />}

              {/* Ripple effect when connecting */}
              {wifiState === 'connecting' && (
                <motion.div
                  animate={{ scale: [1, 2], opacity: [0.5, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className="absolute inset-0 rounded-full border border-blue-400"
                />
              )}
            </div>

            <h3 className="text-xl font-semibold text-white mb-2 text-center">
              {wifiState === 'searching' && 'Looking for Home...'}
              {wifiState === 'connecting' && 'Connecting to Wi-Fi...'}
              {wifiState === 'failed' && 'Connection Failed'}
            </h3>

            <p className="text-sm text-center text-white/50 h-10">
              {wifiState === 'searching' && 'Scanning local network'}
              {wifiState === 'connecting' && 'Authenticating...'}
              {wifiState === 'failed' && <span className="text-red-400 font-medium">Unable to join network</span>}
            </p>

            {/* Mock Smart Home Controls (Disabled state) */}
            <div className="w-full mt-8 space-y-3 opacity-30 grayscale transition-all duration-1000">
              <div className="w-full h-16 bg-white/5 rounded-2xl border border-white/10 flex items-center px-4">
                <div className="w-10 h-10 rounded-full bg-white/10 mr-4" />
                <div className="flex-1 h-4 bg-white/10 rounded-full" />
              </div>
              <div className="w-full h-16 bg-white/5 rounded-2xl border border-white/10 flex items-center px-4">
                <div className="w-10 h-10 rounded-full bg-white/10 mr-4" />
                <div className="flex-1 h-4 bg-white/10 rounded-full" />
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Title Text */}
      <div className="flex flex-col items-center md:items-start max-w-xl text-center md:text-left z-10">
        <div className="h-12 mb-4">
        </div>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-5xl md:text-7xl font-light text-white/90 tracking-wide leading-tight"
        >
          <span className="text-[#39FF14] font-bold tracking-widest drop-shadow-[0_0_15px_rgba(57,255,20,0.5)]">NEXUS</span><br/>
          The Offline-First<br/>Smart Home.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="text-xl text-white/50 mt-6 font-light"
        >
          When the internet drops, your home shouldn't.
        </motion.p>
      </div>
    </div>
  );
};

const Slide2_1 = () => {
  const [animKey, setAnimKey] = useState(0);
  const [isBroken, setIsBroken] = useState(false);

  useEffect(() => {
    let tStrike: NodeJS.Timeout;
    const runCycle = () => {
      setIsBroken(false);
      tStrike = setTimeout(() => setIsBroken(true), 4000); // Hammer strikes at 4s
    };
    runCycle();
    const interval = setInterval(() => {
      setAnimKey(k => k + 1);
      runCycle();
    }, 8000); // Loop every 8 seconds
    return () => { clearTimeout(tStrike); clearInterval(interval); };
  }, []);

  const nodes = [
    { top: '20%', left: '15%', icon: Lightbulb },
    { top: '20%', left: '85%', icon: Lock },
    { top: '80%', left: '15%', icon: Zap },
    { top: '80%', left: '85%', icon: Home },
    { top: '10%', left: '50%', icon: ShieldAlert },
    { top: '90%', left: '50%', icon: Network },
  ];

  return (
    <div className="flex flex-col items-center justify-center h-full w-full max-w-6xl mx-auto px-8 relative">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center z-10 mb-16"
      >
        <h2 className="text-5xl md:text-7xl font-black text-white tracking-tight mb-4">
          The <span className="text-[#00FFFF] drop-shadow-[0_0_15px_rgba(0,255,255,0.5)]">KNX</span> Barrier
        </h2>
        <p className="text-2xl text-white/60 font-light">Requires destructive pre-installation & complex wiring.</p>
      </motion.div>

      <div key={animKey} className="relative w-full max-w-4xl h-[400px] flex items-center justify-center">
        {/* Animated Wires */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" style={{ filter: isBroken ? 'none' : 'drop-shadow(0 0 5px rgba(0,255,255,0.5))' }}>
          {nodes.map((node, i) => (
            <motion.line
              key={`line-${i}`}
              x1="50%" y1="50%"
              x2={node.left} y2={node.top}
              stroke={isBroken ? "#EF4444" : "#00FFFF"}
              strokeWidth={isBroken ? "1" : "2"}
              strokeDasharray={isBroken ? "5 15" : "10 10"}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={
                isBroken 
                  ? { opacity: [0.6, 0.2, 0.4, 0.1], pathLength: 1 } 
                  : { pathLength: 1, opacity: 0.6 }
              }
              transition={
                isBroken
                  ? { duration: 0.5, repeat: Infinity, repeatType: "reverse" }
                  : { duration: 1.5, delay: 0.5 + i * 0.1, ease: "easeInOut" }
              }
            />
          ))}
        </svg>

        {/* Central KNX Hub (Bricks) */}
        <div className="absolute z-20 flex flex-col items-center justify-center gap-1">
          {[1, 2, 3, 4].map((brick, i) => {
            // Pre-calculate scatter trajectories for the shatter effect
            const scatterX = i % 2 === 0 ? -60 - (i*20) : 60 + (i*20);
            const scatterY = i < 2 ? -50 - (i*15) : 50 + (i*15);
            const scatterRot = i % 2 === 0 ? -45 - (i*25) : 45 + (i*25);

            return (
              <motion.div 
                key={`brick-${i}`}
                initial={{ scale: 0, opacity: 0 }}
                animate={
                  isBroken 
                    ? { x: scatterX, y: scatterY, rotate: scatterRot, opacity: 0, scale: 0.5 }
                    : { scale: 1, opacity: 1, x: 0, y: 0, rotate: 0 }
                }
                transition={
                  isBroken
                    ? { duration: 0.6, ease: "easeOut" }
                    : { type: "spring", bounce: 0.5, delay: i * 0.1 }
                }
                className={`w-32 h-10 bg-slate-900 border-2 flex items-center justify-center rounded-sm shadow-lg
                  ${isBroken ? 'border-red-500 shadow-red-500/20' : 'border-[#00FFFF] shadow-[0_0_15px_rgba(0,255,255,0.3)]'}`}
              >
                <div className="w-full flex justify-between px-3 items-center opacity-50">
                  <div className="w-2 h-2 rounded-full bg-white/50" />
                  <div className="w-12 h-1.5 bg-white/20 rounded-full" />
                  <div className="w-2 h-2 rounded-full bg-white/50" />
                </div>
              </motion.div>
            );
          })}
          {/* Overlay Text */}
          <motion.div 
            animate={isBroken ? { opacity: 0, scale: 0 } : { opacity: 1, scale: 1 }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            <span className="font-mono text-[#00FFFF] font-black text-2xl tracking-widest bg-slate-900/90 px-3 py-1 rounded backdrop-blur-md border border-[#00FFFF]/30">KNX</span>
          </motion.div>
        </div>

        {/* Nodes */}
        {nodes.map((node, i) => (
          <div 
            key={`node-${i}`}
            className="absolute z-10 flex items-center justify-center w-0 h-0"
            style={{ top: node.top, left: node.left }}
          >
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={
                isBroken
                  ? { scale: 0.9, opacity: 0.5, borderColor: 'rgba(239,68,68,0.3)' }
                  : { scale: 1, opacity: 1, borderColor: 'rgba(0,255,255,0.3)' }
              }
              transition={
                isBroken
                  ? { duration: 0.3 }
                  : { delay: 2 + i * 0.1 }
              }
              className={`shrink-0 p-4 rounded-full border-2 shadow-lg bg-slate-900
                ${isBroken ? 'shadow-red-500/10' : 'shadow-[0_0_15px_rgba(0,255,255,0.2)]'}`}
            >
              <node.icon className={`w-8 h-8 transition-colors duration-300 ${isBroken ? 'text-red-500/50' : 'text-[#00FFFF]'}`} />
            </motion.div>
          </div>
        ))}

        {/* Hammer / Construction overlay */}
        <motion.div
          initial={{ opacity: 0, rotate: 45, x: 150, y: -150 }}
          animate={{ 
            opacity: [0, 1, 1, 0], 
            rotate: [45, 60, -45, -60], 
            x: [150, 100, 0, -50],
            y: [-150, -100, 0, 50]
          }}
          transition={{ 
            duration: 1, 
            delay: 3.2, 
            times: [0, 0.2, 0.8, 1],
            ease: "easeInOut"
          }}
          className="absolute z-30 text-[#FF3333] drop-shadow-[0_0_30px_rgba(255,51,51,0.8)]"
          style={{ top: '50%', left: '50%', marginTop: '-48px', marginLeft: '-48px' }}
        >
          <Hammer className="w-24 h-24" />
        </motion.div>
        
        {/* Impact Flash */}
        <AnimatePresence>
          {isBroken && (
            <motion.div
              initial={{ opacity: 1, scale: 0.5 }}
              animate={{ opacity: 0, scale: 2.5 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="absolute z-20 w-40 h-40 bg-white rounded-full pointer-events-none mix-blend-overlay"
              style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const Slide2_2 = () => {
  const [animKey, setAnimKey] = useState(0);
  const [showDollar, setShowDollar] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimKey(k => k + 1);
      setShowDollar(false);
    }, 8000); // Loop every 8 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-full w-full max-w-5xl mx-auto px-8 space-y-12">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h2 className="text-5xl md:text-7xl font-black text-white tracking-tight mb-4">
          The <span className="text-[#FF3333] drop-shadow-[0_0_15px_rgba(255,51,51,0.5)]">Cost</span> Barrier
        </h2>
        <p className="text-2xl text-white/60 font-light">Traditional Smart Homes are a luxury, not a standard.</p>
      </motion.div>

      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3, type: "spring" }}
        className="bg-red-950/30 border border-red-500/30 p-12 md:p-16 rounded-[3rem] shadow-[0_0_100px_rgba(255,51,51,0.15)] relative overflow-hidden w-full text-center"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-red-500/10 to-transparent" />
        <h3 className="text-2xl md:text-3xl text-red-400 font-mono mb-6 uppercase tracking-widest">Average Installation</h3>
        <div key={animKey} className="flex flex-row items-center justify-center text-2xl sm:text-4xl md:text-[80px] font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-red-200 drop-shadow-[0_0_30px_rgba(255,51,51,0.5)] whitespace-nowrap flex-nowrap h-[120px]">
          <AnimatePresence mode="wait">
            {!showDollar ? (
              <motion.span
                key="counter"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, y: -20 }}
                className="shrink-0"
              >
                <Counter 
                  value={150000} 
                  onComplete={() => setTimeout(() => setShowDollar(true), 500)} 
                />
              </motion.span>
            ) : (
              <motion.span
                key="dollars"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="shrink-0 text-red-500 drop-shadow-[0_0_20px_rgba(255,51,51,0.8)]"
              >
                $$$$$
              </motion.span>
            )}
          </AnimatePresence>
        </div>
        
        <motion.div 
          key={animKey}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.5 }}
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-left relative z-10"
        >
          {[
            { label: "Hardware Markup", val: <Counter value={300} suffix="%" /> },
            { label: "Wiring Labor", val: "$$$" },
            { label: "Programming Fees", val: "Recurring" }
          ].map((item, i) => (
            <div key={`cost-${i}`} className="bg-black/50 p-6 rounded-2xl border border-red-500/20 backdrop-blur-md">
              <div className="text-red-400 font-bold text-3xl mb-1">{item.val}</div>
              <div className="text-white/50 text-sm uppercase tracking-wider">{item.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

const Slide2_3 = () => {
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    let t: NodeJS.Timeout;
    const runCycle = () => {
      setIsOffline(false);
      t = setTimeout(() => setIsOffline(true), 3500); // Stays online longer to show data flow
    };
    runCycle();
    const interval = setInterval(runCycle, 8000); // Loop every 8 seconds
    return () => { clearTimeout(t); clearInterval(interval); };
  }, []);

  // Increased number of devices arranged in a circle
  const devices = [
    { angle: 0, icon: Lightbulb, label: 'Lights' },
    { angle: 45, icon: Lock, label: 'Locks' },
    { angle: 90, icon: TabletSmartphone, label: 'Phones' },
    { angle: 135, icon: Home, label: 'Climate' },
    { angle: 180, icon: Zap, label: 'Energy' },
    { angle: 225, icon: ShieldAlert, label: 'Security' },
    { angle: 270, icon: Network, label: 'Sensors' },
    { angle: 315, icon: ServerOff, label: 'Media' },
  ];

  return (
    <div className="relative flex flex-col items-center justify-center h-full w-full max-w-6xl mx-auto px-8">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute top-8 text-center z-30 w-full"
      >
        <h2 className="text-5xl md:text-6xl font-black text-white tracking-tight mb-2">
          The <span className="text-[#8A2BE2] drop-shadow-[0_0_15px_rgba(138,43,226,0.5)]">Cloud</span> Barrier
        </h2>
        <p className="text-xl text-white/60 font-light">When the internet drops, your home dies.</p>
      </motion.div>

      <div className="relative w-full max-w-4xl h-[600px] flex items-center justify-center mt-24">
        {/* Router / Cloud */}
        <motion.div 
          animate={isOffline ? { scale: [1, 0.95, 1], filter: 'grayscale(100%)' } : { scale: 1 }}
          transition={isOffline ? { duration: 0.5, repeat: Infinity } : { duration: 0.5 }}
          className={`absolute z-20 flex items-center justify-center w-40 h-40 rounded-full border-2 transition-all duration-500 backdrop-blur-md
            ${isOffline 
              ? 'bg-red-950/20 border-red-500/50 shadow-[0_0_50px_rgba(255,0,0,0.2)]' 
              : 'bg-[#0a192f]/50 border-[#3b82f6]/50 shadow-[0_0_50px_rgba(59,130,246,0.3)]'}`}
        >
          {/* Inner glowing ring */}
          <div className={`absolute inset-2 rounded-full border ${isOffline ? 'border-red-500/20' : 'border-[#3b82f6]/20'}`} />
          {isOffline ? <WifiOff className="w-16 h-16 text-red-500" /> : <Router className="w-16 h-16 text-[#3b82f6]" />}
        </motion.div>

        {/* Devices & Connections */}
        {devices.map((device, i) => {
          const rad = (device.angle * Math.PI) / 180;
          const radius = 220; // Distance from center
          const x = Math.cos(rad) * radius;
          const y = Math.sin(rad) * radius;

          return (
            <React.Fragment key={`device-${i}`}>
              {/* Connection Lines (Base) */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                <line
                  x1="50%" y1="50%"
                  x2={`calc(50% + ${x}px)`} y2={`calc(50% + ${y}px)`}
                  stroke={isOffline ? "#333" : "#1e3a8a"} // Darker blue when online, dark gray when offline
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  className="opacity-40"
                />
              </svg>

              {/* Data Packets (Online) */}
              {!isOffline && (
                <motion.div
                  className="absolute w-full h-full pointer-events-none flex items-center justify-center origin-center z-10"
                  style={{ transform: `rotate(${device.angle}deg)` }}
                >
                  <motion.div 
                    initial={{ x: 80, opacity: 0 }}
                    animate={{ x: radius - 40, opacity: [0, 1, 1, 0] }}
                    transition={{ 
                      repeat: Infinity, 
                      duration: 1.5,
                      delay: i * 0.2, // Staggered delays for a continuous flow look
                      ease: "linear"
                    }}
                    className="w-6 h-1.5 rounded-full absolute bg-[#00FFFF] shadow-[0_0_15px_#00FFFF]"
                  />
                </motion.div>
              )}

              {/* Failed Data Packets (Offline) */}
              {isOffline && (
                <motion.div
                  className="absolute w-full h-full pointer-events-none flex items-center justify-center origin-center z-10"
                  style={{ transform: `rotate(${device.angle}deg)` }}
                >
                  <motion.div 
                    initial={{ x: 80, opacity: 0 }}
                    animate={{ 
                      x: [80, 120, 120, 110], // Travels a bit, gets stuck, bounces back slightly
                      opacity: [0, 1, 0.5, 0],
                      backgroundColor: ['#ef4444', '#ef4444', '#7f1d1d', '#000']
                    }}
                    transition={{ 
                      repeat: Infinity, 
                      duration: 1, 
                      delay: Math.random() * 1.5,
                      times: [0, 0.4, 0.8, 1]
                    }}
                    className="w-4 h-1.5 rounded-full absolute shadow-[0_0_8px_#ef4444]"
                  />
                  {/* "Signal Lost" ripple effect at the point of failure */}
                  <motion.div
                    initial={{ x: 120, opacity: 0, scale: 0 }}
                    animate={{ opacity: [0, 0.8, 0], scale: [0, 2] }}
                    transition={{ repeat: Infinity, duration: 1, delay: Math.random() * 1.5 + 0.4 }}
                    className="absolute w-4 h-4 rounded-full border border-red-500"
                  />
                </motion.div>
              )}

              {/* Device Node */}
              <div 
                className="absolute top-1/2 left-1/2 z-20 flex items-center justify-center w-0 h-0" 
                style={{ transform: `translate(${x}px, ${y}px)` }}
              >
                <motion.div
                  className={`shrink-0 p-4 rounded-2xl border transition-all duration-700 backdrop-blur-sm flex flex-col items-center justify-center gap-2
                    ${isOffline 
                      ? 'bg-slate-900/50 border-slate-800 opacity-40 grayscale' 
                      : 'bg-[#0a192f]/80 border-[#3b82f6]/30 shadow-[0_0_20px_rgba(59,130,246,0.15)]'}`}
                  style={{ width: '72px', height: '72px' }}
                >
                  <device.icon className={`w-7 h-7 transition-colors duration-700 stroke-[1.5px] ${isOffline ? 'text-slate-600' : 'text-[#3b82f6]'}`} />
                </motion.div>
              </div>
            </React.Fragment>
          );
        })}

        {/* Offline Alert Text */}
        <AnimatePresence>
          {isOffline && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5, y: 0 }}
              animate={{ opacity: 1, scale: 1, y: 140 }}
              exit={{ opacity: 0, scale: 0.8, y: 100 }}
              className="absolute z-40 bg-red-950/90 border border-red-500 text-red-400 px-8 py-4 rounded-full font-bold tracking-widest flex items-center space-x-4 shadow-[0_0_40px_rgba(239,68,68,0.6)] backdrop-blur-md"
            >
              <ShieldAlert className="w-8 h-8 animate-pulse" />
              <span className="text-lg">CONNECTION LOST</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const AnimatedInfinity = ({ className, glowColor = "#8A2BE2" }: { className?: string, glowColor?: string }) => {
  const infinityPath = "M 50 25 C 65 10, 85 10, 85 25 C 85 40, 65 40, 50 25 C 35 10, 15 10, 15 25 C 15 40, 35 40, 50 25 Z";
  
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 100 50" className="w-full h-full overflow-visible">
        {/* Glow */}
        <motion.path
          d={infinityPath}
          fill="none"
          stroke={glowColor}
          strokeWidth="6"
          strokeLinecap="round"
          className="opacity-40 blur-md"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />
        {/* Core */}
        <motion.path
          d={infinityPath}
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />
        {/* Moving Dot */}
        <circle r="4" fill="white" style={{ filter: `drop-shadow(0 0 10px ${glowColor})` }}>
          <animateMotion
            dur="3s"
            repeatCount="indefinite"
            path={infinityPath}
          />
        </circle>
      </svg>
    </div>
  );
};

const Slide6_5 = () => {
  const [msgStatus, setMsgStatus] = useState<'sending' | 'error'>('sending');

  useEffect(() => {
    const timer = setTimeout(() => setMsgStatus('error'), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-slate-950 relative overflow-hidden">
      {/* Massive 1kb Background Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.span 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 0.05, scale: 1 }}
          transition={{ duration: 2 }}
          className="text-[40vw] font-black text-white select-none"
        >
          1kb
        </motion.span>
      </div>

      <div 
        className="flex flex-col md:flex-row items-center justify-center h-full space-y-12 md:space-y-0 md:space-x-20 w-full max-w-6xl mx-auto px-8 relative z-10"
        style={{ perspective: '2000px' }}
      >
        {/* 3D iPhone (Reusing Slide1 style) */}
        <motion.div
          initial={{ y: 600, rotateX: 40, rotateY: -30, rotateZ: -10, scale: 0.6 }}
          animate={{ y: 0, rotateX: 10, rotateY: -15, rotateZ: 0, scale: 1 }}
          transition={{ type: "spring", damping: 20, stiffness: 80, duration: 2 }}
          className="relative w-[280px] md:w-[320px] h-[580px] md:h-[650px] bg-slate-950 rounded-[3.5rem] border-[12px] border-slate-800 shadow-[30px_30px_60px_rgba(0,0,0,0.8),-10px_-10px_30px_rgba(255,255,255,0.05)] overflow-hidden flex flex-col shrink-0"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Dynamic Island */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-8 bg-black rounded-full z-30 flex items-center justify-between px-3">
            <div className="w-2 h-2 rounded-full bg-green-900/50" />
          </div>

          {/* Status Bar */}
          <div className="w-full h-12 flex items-center justify-between px-6 pt-2 text-white/80 text-xs font-medium z-20">
            <span>9:41</span>
            <div className="flex items-center space-x-2">
              <Signal className="w-4 h-4" />
              <WifiOff className="w-4 h-4 text-red-500 animate-pulse" />
              <Battery className="w-5 h-5" />
            </div>
          </div>

          {/* WhatsApp UI */}
          <div className="flex-1 bg-[#0b141a] flex flex-col relative z-10 overflow-hidden">
            {/* WhatsApp Background Pattern (Doodle) */}
            <div 
              className="absolute inset-0 opacity-[0.03] pointer-events-none"
              style={{ 
                backgroundImage: `url('https://picsum.photos/seed/whatsapp/800/1200')`,
                backgroundSize: 'cover'
              }}
            />

            {/* Header */}
            <div className="bg-[#202c33] p-2 pt-6 flex items-center space-x-2 border-b border-white/5 relative z-20">
              <ArrowLeft className="w-5 h-5 text-[#8696a0] ml-1" />
              <div className="w-9 h-9 rounded-full bg-slate-700 flex items-center justify-center overflow-hidden border border-white/10">
                <div className="bg-slate-600 w-full h-full flex items-center justify-center">
                  <motion.div
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600"
                  >
                    <span className="text-white font-bold text-xs">O</span>
                  </motion.div>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-white font-medium text-sm truncate">Omar</div>
                <div className="text-[#8696a0] text-[10px] truncate">
                  {msgStatus === 'sending' ? 'online' : 'last seen today at 10:45 PM'}
                </div>
              </div>
              <div className="flex items-center space-x-4 pr-2">
                <Video className="w-5 h-5 text-[#8696a0]" />
                <Phone className="w-4 h-4 text-[#8696a0]" />
                <MoreVertical className="w-5 h-5 text-[#8696a0]" />
              </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 p-4 space-y-4 relative z-20 overflow-y-auto">
              <div className="flex justify-center mb-6">
                <span className="bg-[#182229] text-[#8696a0] text-[10px] px-3 py-1 rounded-lg uppercase tracking-wider shadow-sm">Today</span>
              </div>

              <div className="relative max-w-[85%] mb-2">
                <div className="bg-[#202c33] text-[#e9edef] p-2 px-3 rounded-lg rounded-tl-none text-xs shadow-md relative">
                  {/* Bubble Tail */}
                  <svg className="absolute top-0 -left-[8px] text-[#202c33]" width="8" height="13" viewBox="0 0 8 13">
                    <path fill="currentColor" d="M1.533 3.568 8 0v13L0 4.8a1.533 1.533 0 0 1 1.533-1.232Z" />
                  </svg>
                  Hey, are you coming?
                  <div className="text-[9px] text-[#8696a0] text-right mt-1">10:40 PM</div>
                </div>
              </div>

              <div className="relative max-w-[85%] ml-auto mb-2">
                <div className="bg-[#005c4b] text-[#e9edef] p-2 px-3 rounded-lg text-xs shadow-md relative">
                  <span>Yeah, just leaving now.</span>
                  <div className="flex items-center justify-end mt-1 space-x-1">
                    <span className="text-[9px] text-white/50">10:42 PM</span>
                    <div className="flex -space-x-1">
                      <Check className="w-3 h-3 text-[#53bdeb]" />
                      <Check className="w-3 h-3 text-[#53bdeb]" />
                    </div>
                  </div>
                </div>
              </div>
              
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 }}
                className="relative max-w-[85%] ml-auto mb-2"
              >
                <div className="bg-[#005c4b] text-[#e9edef] p-2 px-3 rounded-lg rounded-tr-none text-xs shadow-md relative">
                  {/* Bubble Tail */}
                  <svg className="absolute top-0 -right-[8px] text-[#005c4b]" width="8" height="13" viewBox="0 0 8 13">
                    <path fill="currentColor" d="M6.467 3.568 0 0v13l8-8.2a1.533 1.533 0 0 0-1.533-1.232Z" />
                  </svg>
                  <span>where are you?</span>
                  <div className="flex items-center justify-end mt-1 space-x-1">
                    <span className="text-[9px] text-white/50">10:45 PM</span>
                    <AnimatePresence mode="wait">
                      {msgStatus === 'sending' ? (
                        <motion.div
                          key="sending"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                        >
                          <Loader2 className="w-3 h-3 text-white/50 animate-spin" />
                        </motion.div>
                      ) : (
                        <motion.div
                          key="error"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="flex items-center"
                        >
                          <AlertCircle className="w-3 h-3 text-red-500" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>

              {msgStatus === 'error' && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-[#182229] border border-red-500/20 text-red-400 p-2 rounded-lg text-[10px] text-center shadow-lg"
                >
                  <span className="flex items-center justify-center space-x-1">
                    <AlertCircle className="w-3 h-3" />
                    <span>Message not sent. Tap to retry.</span>
                  </span>
                </motion.div>
              )}
            </div>

            {/* Input Area */}
            <div className="bg-[#202c33] p-2 flex items-center space-x-2 relative z-20">
              <div className="flex-1 bg-[#2a3942] h-10 rounded-full px-3 flex items-center space-x-3">
                <Smile className="w-6 h-6 text-[#8696a0]" />
                <div className="flex-1 text-[#8696a0] text-xs">Type a message</div>
                <Paperclip className="w-5 h-5 text-[#8696a0] -rotate-45" />
                <Camera className="w-6 h-6 text-[#8696a0]" />
              </div>
              <div className="w-11 h-11 rounded-full bg-[#00a884] flex items-center justify-center shadow-lg">
                <Mic className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Content Side */}
        <div className="flex flex-col space-y-6 max-w-md">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
              The <span className="text-[#00a884]">1KB</span> Superpower
            </h2>
            <p className="text-xl text-white/60 mt-4 leading-relaxed">
              While cloud systems demand high-speed internet, NEXUS uses micro-payloads under 1KB—smaller than a text message. It executes commands instantly, even on throttled connections.
            </p>
          </motion.div>

        </div>
      </div>
    </div>
  );
};


const Slide3 = () => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const handleSlideKeyDown = (e: any) => {
      if (e.detail.key === 'ArrowRight' || e.detail.key === ' ') {
        if (step < 4) {
          setStep(prev => prev + 1);
          e.preventDefault();
        }
      } else if (e.detail.key === 'ArrowLeft') {
        if (step > 0) {
          setStep(prev => prev - 1);
          e.preventDefault();
        }
      }
    };
    window.addEventListener('slide-keydown', handleSlideKeyDown);
    return () => window.removeEventListener('slide-keydown', handleSlideKeyDown);
  }, [step]);

  return (
    <div className="flex flex-col items-center justify-center h-full w-full max-w-7xl mx-auto px-4 md:px-8 relative">
      <motion.div 
        layoutId="nexus-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12 z-10"
      >
        <h2 className="text-5xl md:text-7xl font-black text-white tracking-tight mb-4">
          The <span className="text-[#39FF14] drop-shadow-[0_0_15px_rgba(57,255,20,0.5)]">NEXUS</span> Protocol
        </h2>
        <p className="text-2xl text-white/60 font-light">One protocol to rule them all.</p>
      </motion.div>

      <div className="relative w-full h-[600px]">
        <AnimatePresence>
          {step === 0 && (
            <motion.div 
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, filter: 'blur(10px)', scale: 0.95 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full h-full absolute inset-0"
            >
              
              {/* Left: Dense Device Swarm */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="relative bg-slate-900/40 border border-white/5 rounded-3xl p-8 flex flex-col items-center justify-between overflow-hidden backdrop-blur-xl h-full shadow-2xl group"
              >
                {/* Background Glow */}
                <div className="absolute -inset-24 bg-[#00FFFF]/5 blur-[80px] rounded-full group-hover:bg-[#00FFFF]/10 transition-colors duration-500" />
                
                <div className="text-center z-10 mb-4">
                  <h3 className="text-[#00FFFF] text-5xl font-black drop-shadow-[0_0_20px_rgba(0,255,255,0.6)] leading-tight"><Counter value={25} /></h3>
                  <div className="flex flex-col">
                    <span className="text-white/60 text-[10px] uppercase tracking-[0.2em] font-bold">Up to <Counter value={25} /> Devices</span>
                    <span className="text-[#00FFFF]/60 text-[9px] uppercase tracking-[0.1em] font-medium mt-1">At the same time</span>
                  </div>
                </div>
                <div className="relative w-full flex-1 flex items-center justify-center mt-4">
                  {/* Signal Waves */}
                  {Array.from({ length: 3 }).map((_, i) => (
                    <motion.div 
                      key={`signal-${i}`}
                      initial={{ scale: 0.5, opacity: 0.4 }}
                      animate={{ scale: 3, opacity: 0 }}
                      transition={{ repeat: Infinity, duration: 3, delay: i * 1, ease: "easeOut" }}
                      className="absolute w-12 h-12 rounded-full border border-[#00FFFF]/30"
                    />
                  ))}

                  {/* Central Hub */}
                  <motion.div 
                    animate={{ boxShadow: ['0 0 20px rgba(0,255,255,0.2)', '0 0 40px rgba(0,255,255,0.4)', '0 0 20px rgba(0,255,255,0.2)'] }}
                    transition={{ repeat: Infinity, duration: 3 }}
                    className="absolute w-14 h-14 bg-slate-900/80 rounded-full border-2 border-[#00FFFF] flex items-center justify-center z-20"
                  >
                    <Cpu className="w-7 h-7 text-[#00FFFF]" />
                  </motion.div>

                  {/* Dense Swarm of 60+ Nodes */}
                  {Array.from({ length: 60 }).map((_, i) => {
                    const angle = (i * 360) / 20;
                    const rad = (angle * Math.PI) / 180;
                    const radius = 65 + (i % 3) * 25 + (Math.sin(i) * 5); 
                    const x = Math.cos(rad) * radius;
                    const y = Math.sin(rad) * radius;

                    return (
                      <React.Fragment key={`node-${i}`}>
                        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                          <line
                            x1="50%" y1="50%"
                            x2={`calc(50% + ${x}px)`} y2={`calc(50% + ${y}px)`}
                            stroke="#00FFFF"
                            strokeWidth="0.3"
                            className="opacity-[0.05]"
                          />
                        </svg>
                        <div className="absolute top-1/2 left-1/2 flex items-center justify-center w-0 h-0 z-10" style={{ transform: `translate(${x}px, ${y}px)` }}>
                          <motion.div
                            className="w-1.5 h-1.5 bg-[#00FFFF] rounded-full shadow-[0_0_5px_#00FFFF]"
                            animate={{ 
                              scale: [1, 1.5, 1],
                              opacity: [0.1, 0.7, 0.1],
                              x: [0, Math.sin(i) * 3, 0],
                              y: [0, Math.cos(i) * 3, 0]
                            }}
                            transition={{
                              repeat: Infinity,
                              duration: 2 + Math.random() * 3,
                              delay: Math.random() * 5,
                            }}
                          />
                        </div>
                      </React.Fragment>
                    )
                  })}
                </div>
              </motion.div>

              {/* Center: 1ms Latency */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="relative bg-slate-900/40 border border-white/5 rounded-3xl p-8 flex flex-col items-center justify-between overflow-hidden backdrop-blur-xl h-full shadow-2xl group"
              >
                <div className="absolute inset-0 opacity-[0.05] pointer-events-none">
                  <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <defs>
                      <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                        <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#39FF14" strokeWidth="0.1"/>
                      </pattern>
                    </defs>
                    <rect width="100" height="100" fill="url(#grid)" />
                  </svg>
                </div>

                <div className="absolute -inset-24 bg-[#39FF14]/5 blur-[80px] rounded-full group-hover:bg-[#39FF14]/10 transition-colors duration-500" />

                <div className="text-center z-10 mb-4">
                  <h3 className="text-[#39FF14] text-6xl font-black drop-shadow-[0_0_20px_rgba(57,255,20,0.6)]"><Counter value={1} suffix="ms" /></h3>
                  <p className="text-white/40 text-xs uppercase tracking-[0.3em] font-bold mt-2">Latency</p>
                </div>
                <div className="relative w-full flex-1 flex flex-col items-center justify-between py-10">
                  <motion.div 
                    whileHover={{ scale: 1.05 }}
                    className="w-16 h-16 bg-slate-900/80 rounded-2xl border border-[#39FF14]/30 flex items-center justify-center z-20 shadow-[0_0_30px_rgba(57,255,20,0.15)] backdrop-blur-md relative group/hub"
                  >
                    <div className="absolute inset-0 bg-[#39FF14]/5 rounded-2xl opacity-0 group-hover/hub:opacity-100 transition-opacity" />
                    <Cpu className="w-8 h-8 text-[#39FF14] drop-shadow-[0_0_8px_rgba(57,255,20,0.5)]" />
                  </motion.div>
                  
                  <div className="flex-1 w-[2px] bg-gradient-to-b from-[#39FF14]/40 via-[#39FF14]/10 to-[#39FF14]/40 my-6 relative overflow-visible">
                      <motion.div 
                        animate={{ top: ['-10%', '110%'], opacity: [0, 1, 1, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut", repeatDelay: 0.5 }}
                        className="absolute left-1/2 -translate-x-1/2 w-4 h-12 flex flex-col items-center"
                      >
                        <div className="w-full h-full bg-gradient-to-b from-transparent via-[#39FF14] to-transparent blur-[2px]" />
                        <div className="w-2 h-2 bg-white rounded-full shadow-[0_0_15px_#39FF14] absolute top-1/2 -translate-y-1/2" />
                      </motion.div>

                      <motion.div 
                        animate={{ bottom: ['-10%', '110%'], opacity: [0, 1, 1, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut", delay: 0.75, repeatDelay: 0.5 }}
                        className="absolute left-1/2 -translate-x-1/2 w-4 h-12 flex flex-col items-center rotate-180"
                      >
                        <div className="w-full h-full bg-gradient-to-b from-transparent via-[#39FF14] to-transparent blur-[2px]" />
                        <div className="w-2 h-2 bg-white rounded-full shadow-[0_0_15px_#39FF14] absolute top-1/2 -translate-y-1/2" />
                      </motion.div>
                  </div>

                  <motion.div 
                    animate={{ scale: [0.8, 1.4, 0.8], opacity: [0, 0.3, 0] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                    className="absolute top-24 w-20 h-20 rounded-full border border-[#39FF14]/20 z-10"
                  />
                  <motion.div 
                    animate={{ scale: [0.8, 1.4, 0.8], opacity: [0, 0.3, 0] }}
                    transition={{ repeat: Infinity, duration: 2, delay: 1, ease: "easeInOut" }}
                    className="absolute bottom-24 w-20 h-20 rounded-full border border-[#39FF14]/20 z-10"
                  />

                  <motion.div 
                    whileHover={{ scale: 1.05 }}
                    className="w-16 h-16 bg-slate-900/80 rounded-2xl border border-[#39FF14]/30 flex items-center justify-center z-20 shadow-[0_0_30px_rgba(57,255,20,0.15)] backdrop-blur-md relative group/device"
                  >
                    <div className="absolute inset-0 bg-[#39FF14]/5 rounded-2xl opacity-0 group-hover/device:opacity-100 transition-opacity" />
                    <Lightbulb className="w-8 h-8 text-[#39FF14] drop-shadow-[0_0_8px_rgba(57,255,20,0.5)]" />
                  </motion.div>
                </div>
              </motion.div>

              {/* Right: Unlimited Range */}
              <motion.div 
                layoutId="morph-container"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="relative bg-slate-900/40 border border-white/5 rounded-3xl p-8 flex flex-col items-center justify-between overflow-hidden backdrop-blur-xl h-full shadow-2xl group cursor-pointer"
              >
                <div className="absolute -inset-24 bg-[#8A2BE2]/5 blur-[80px] rounded-full group-hover:bg-[#8A2BE2]/10 transition-colors duration-500" />

                <motion.div layoutId="morph-text-container" className="text-center z-10 mb-4">
                  <motion.h3 layoutId="morph-title" className="text-[#8A2BE2] text-6xl font-black drop-shadow-[0_0_20px_rgba(138,43,226,0.6)]">
                    <Counter value={30} suffix="m" />
                  </motion.h3>
                  <motion.div layoutId="morph-subtitle" className="flex flex-col mt-2">
                    <span className="text-white/60 text-[10px] uppercase tracking-[0.2em] font-bold">Open Range</span>
                    <span className="text-[#8A2BE2]/60 text-[9px] uppercase tracking-[0.1em] font-medium mt-1">Hub to Device Distance</span>
                  </motion.div>
                </motion.div>
                
                <div className="relative w-full flex-1 flex items-center justify-center mt-8">

                  {/* Coverage Circle - Radar effect */}
                  <div className="absolute w-64 h-64 border border-[#8A2BE2]/20 rounded-full bg-gradient-to-br from-[#8A2BE2]/10 to-transparent backdrop-blur-[2px]" />
                  <div className="absolute w-64 h-64 border border-dashed border-[#8A2BE2]/30 rounded-full animate-[spin_120s_linear_infinite]" />
                  
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="absolute w-32 h-[1px] bg-gradient-to-r from-transparent to-[#8A2BE2] origin-left left-1/2 top-1/2 z-10"
                  />

                  <div className="relative z-20 flex flex-col items-center">
                    <motion.div 
                      whileHover={{ scale: 1.1 }}
                      className="w-16 h-16 bg-slate-900/90 rounded-full border border-[#8A2BE2]/40 flex items-center justify-center shadow-[0_0_40px_rgba(138,43,226,0.2)] backdrop-blur-md"
                    >
                      <Radio className="w-8 h-8 text-[#8A2BE2] drop-shadow-[0_0_10px_rgba(138,43,226,0.6)]" />
                    </motion.div>
                    <span className="text-[9px] text-[#8A2BE2]/60 mt-2 font-black tracking-[0.3em] uppercase">HUB</span>
                  </div>

                  <div className="absolute right-2 top-1/2 -translate-y-1/2 flex flex-col items-center z-20">
                    <motion.div 
                      whileHover={{ scale: 1.1 }}
                      className="w-12 h-12 bg-slate-800/90 rounded-2xl border border-white/10 flex items-center justify-center shadow-2xl backdrop-blur-md"
                    >
                      <Lightbulb className="w-6 h-6 text-white/70" />
                    </motion.div>
                    <span className="text-[8px] text-white/30 mt-1 font-black tracking-[0.2em] uppercase">DEVICE</span>
                  </div>

                  <div className="absolute left-1/2 top-1/2 w-24 h-[1px] bg-gradient-to-r from-[#8A2BE2]/40 to-transparent origin-left flex items-center">
                    <motion.div 
                      animate={{ left: ['0%', '100%'], opacity: [0, 1, 0] }}
                      transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut", repeatDelay: 0.5 }}
                      className="absolute w-4 h-4 -translate-y-1/2 flex items-center justify-center"
                    >
                       <div className="w-full h-full bg-[#8A2BE2] rounded-full blur-md opacity-40 absolute" />
                       <div className="w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_10px_#8A2BE2] relative z-10" />
                    </motion.div>
                  </div>

                  {Array.from({ length: 3 }).map((_, i) => (
                    <motion.div 
                      key={`pulse-${i}`}
                      initial={{ scale: 0.2, opacity: 0 }}
                      animate={{ scale: 2.2, opacity: [0, 0.2, 0] }}
                      transition={{ repeat: Infinity, duration: 6, delay: i * 2, ease: "easeOut" }}
                      className="absolute w-32 h-32 rounded-full border border-[#8A2BE2]/10"
                    />
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {step >= 1 && (
            <>
              <motion.div 
                key="morph-fullscreen"
                layoutId="morph-container"
                initial={false}
                animate={{
                  left: step >= 2 ? '2rem' : '0rem',
                  right: step >= 2 ? 'auto' : '0rem',
                  top: step >= 2 ? '50%' : '0rem',
                  bottom: step >= 2 ? 'auto' : '0rem',
                  y: step >= 2 ? '-50%' : '0%',
                  width: step >= 2 ? '350px' : '100%',
                  height: step >= 2 ? '400px' : '100%',
                  borderRadius: step >= 2 ? '2rem' : '3rem',
                  padding: step >= 2 ? '2rem' : '3rem',
                }}
                transition={{ duration: 0.8, type: "spring", bounce: 0.2 }}
                className="absolute bg-slate-900/80 border border-[#8A2BE2]/30 flex flex-col items-center justify-center overflow-hidden backdrop-blur-2xl shadow-[0_0_100px_rgba(138,43,226,0.3)] z-50"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(138,43,226,0.15)_0%,transparent_70%)]" />
                
                <motion.div layoutId="morph-text-container" className="text-center z-10 mb-8">
                  <motion.h3 
                    layoutId="morph-title" 
                    className={`text-[#8A2BE2] font-black drop-shadow-[0_0_40px_rgba(138,43,226,0.8)] tracking-tighter uppercase transition-all duration-700 ${
                      step >= 2 ? 'text-5xl' : 'text-7xl md:text-9xl'
                    }`}
                  >
                    Scalability
                    <br />
                    <span className="text-white">Unlimited</span>
                  </motion.h3>
                  <motion.div layoutId="morph-subtitle" className="flex flex-col mt-6">
                    <motion.span 
                      animate={{ fontSize: step >= 2 ? '1rem' : '1.5rem' }}
                      className="text-white/60 font-light tracking-widest"
                    >
                      Grow without boundaries.
                    </motion.span>
                  </motion.div>
                </motion.div>

                <motion.div 
                  layoutId="morph-infinity" 
                  className={`relative z-20 transition-all duration-700 ${
                    step >= 2 ? 'w-32 h-16 mt-8' : 'w-64 h-32 md:w-96 md:h-48'
                  }`}
                >
                  <AnimatedInfinity glowColor="#8A2BE2" />
                </motion.div>

                {/* Background particles for the morphed state */}
                {Array.from({ length: 20 }).map((_, i) => (
                  <motion.div
                    key={`particle-${i}`}
                    className="absolute w-2 h-2 bg-[#8A2BE2] rounded-full"
                    initial={{ 
                      x: Math.random() * window.innerWidth - window.innerWidth / 2, 
                      y: Math.random() * window.innerHeight - window.innerHeight / 2,
                      opacity: 0,
                      scale: 0
                    }}
                    animate={{ 
                      y: [null, Math.random() * -200 - 100],
                      opacity: [0, 0.5, 0],
                      scale: [0, 1.5, 0]
                    }}
                    transition={{
                      duration: 3 + Math.random() * 2,
                      repeat: Infinity,
                      delay: Math.random() * 2,
                      ease: "easeOut"
                    }}
                  />
                ))}
              </motion.div>

              {step >= 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="absolute right-0 top-0 bottom-0 w-[calc(100%-400px)] flex flex-col items-center justify-center z-40"
                >
                  <div className="relative w-full h-[400px] flex items-center justify-between px-12">
                    
                    {/* Connecting lines */}
                    {/* Hub to Node 1 */}
                    <div className="absolute left-[128px] right-[calc(50%+32px)] top-1/2 -translate-y-1/2 h-1 bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        key={`line1-${step}`}
                        className={`absolute top-1/2 -translate-y-1/2 w-24 h-1 bg-gradient-to-r from-transparent ${step === 4 ? 'via-[#39FF14] to-transparent shadow-[0_0_15px_#39FF14]' : 'via-[#8A2BE2] to-transparent shadow-[0_0_15px_#8A2BE2]'}`}
                        initial={{ left: '-30%', opacity: 0 }}
                        animate={{ left: '100%', opacity: [0, 1, 1, 0] }}
                        transition={{ 
                          duration: step === 4 ? 0.8 : 1.6, 
                          repeat: Infinity, 
                          repeatDelay: step === 4 ? 0.8 : 0,
                          ease: "linear" 
                        }}
                      />
                    </div>
                    {/* Distance Indicator 1 */}
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: step >= 2 ? 1 : 0, y: step >= 2 ? 0 : 10 }}
                      className="absolute left-[calc(25%+48px)] top-[calc(50%-30px)] -translate-x-1/2 text-white/50 text-xs font-mono tracking-widest"
                    >
                      30 METERS
                    </motion.div>

                    {/* Node 1 to Node 2 */}
                    <div className="absolute left-[calc(50%+32px)] right-[112px] top-1/2 -translate-y-1/2 h-1 bg-white/5 rounded-full overflow-hidden">
                      {step === 4 && (
                        <motion.div 
                          key={`line2-${step}`}
                          className="absolute top-1/2 -translate-y-1/2 w-24 h-1 bg-gradient-to-r from-transparent via-[#39FF14] to-transparent shadow-[0_0_15px_#39FF14]"
                          initial={{ left: '-30%', opacity: 0 }}
                          animate={{ left: '100%', opacity: [0, 1, 1, 0] }}
                          transition={{ 
                            duration: 0.8, 
                            repeat: Infinity, 
                            repeatDelay: 0.8,
                            delay: 0.8,
                            ease: "linear" 
                          }}
                        />
                      )}
                    </div>
                    {/* Distance Indicator 2 */}
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: step >= 3 ? 1 : 0, y: step >= 3 ? 0 : 10 }}
                      className="absolute left-[calc(75%-40px)] top-[calc(50%-30px)] -translate-x-1/2 text-white/50 text-xs font-mono tracking-widest"
                    >
                      30 METERS
                    </motion.div>

                    {/* Hub to Node 2 (Failing) */}
                    {step === 3 && (
                      <div className="absolute left-[128px] right-[112px] top-1/2 -translate-y-1/2 h-[150px] pointer-events-none">
                        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" className="overflow-visible">
                          <path 
                            d="M 0,50 Q 50,-50 100,50" 
                            fill="none" 
                            stroke="rgba(138,43,226,0.2)" 
                            strokeWidth="1" 
                            strokeDasharray="2 2"
                          />
                          <motion.path 
                            d="M 0,50 Q 50,-50 100,50" 
                            fill="none" 
                            stroke="#8A2BE2" 
                            strokeWidth="2"
                            initial={{ pathLength: 0, opacity: 1 }}
                            animate={{ pathLength: 0.5, opacity: [1, 1, 0] }}
                            transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
                          />
                        </svg>
                        <motion.div 
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="absolute left-[calc(50%-8px)] top-[-10px] flex flex-col items-center -translate-x-1/2 -translate-y-1/2"
                        >
                          <motion.div 
                            animate={{ scale: [1, 1.2, 1], opacity: [0.8, 1, 0.8] }}
                            transition={{ repeat: Infinity, duration: 1.6 }}
                            className="w-8 h-8 rounded-full bg-red-500/20 border border-red-500 flex items-center justify-center backdrop-blur-sm shadow-[0_0_15px_rgba(239,68,68,0.5)]"
                          >
                            <X className="w-5 h-5 text-red-500" />
                          </motion.div>
                          <motion.span 
                            animate={{ opacity: [1, 0.5, 1] }}
                            transition={{ repeat: Infinity, duration: 0.8 }}
                            className="text-red-500 text-[10px] font-bold mt-2 uppercase tracking-wider whitespace-nowrap drop-shadow-[0_0_5px_rgba(239,68,68,0.8)]"
                          >
                            Out of Range
                          </motion.span>
                        </motion.div>
                      </div>
                    )}

                    {/* Hub */}
                    <div className="relative z-10 flex flex-col items-center">
                      <div className="relative">
                        <motion.div 
                          key={`hub-pulse-${step}`}
                          animate={{ scale: [1, 1.5, 2], opacity: [0.5, 0, 0] }}
                          transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
                          className={`absolute inset-0 rounded-full border-2 ${step === 4 ? 'border-[#39FF14]' : 'border-[#8A2BE2]'}`}
                        />
                        <div className={`w-20 h-20 bg-slate-900/90 rounded-full border ${step === 4 ? 'border-[#39FF14]/40 shadow-[0_0_40px_rgba(57,255,20,0.4)]' : 'border-[#8A2BE2]/40 shadow-[0_0_40px_rgba(138,43,226,0.4)]'} flex items-center justify-center backdrop-blur-md relative z-10 transition-colors duration-500`}>
                          <Radio className={`w-10 h-10 transition-colors duration-500 ${step === 4 ? 'text-[#39FF14]' : 'text-[#8A2BE2]'}`} />
                        </div>
                      </div>
                      <span className="absolute top-full mt-4 text-xs text-[#8A2BE2]/60 font-black tracking-[0.3em] uppercase">HUB</span>
                    </div>

                    {/* Bulb 1 */}
                    <div className="relative z-10 flex flex-col items-center">
                      <div className="relative">
                        {step === 4 && (
                          <motion.div 
                            key={`node1-pulse-${step}`}
                            animate={{ scale: [1, 1.5, 2], opacity: [0.5, 0, 0] }}
                            transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut", delay: 0.8 }}
                            className="absolute inset-0 rounded-2xl border-2 border-[#39FF14]"
                          />
                        )}
                        <motion.div 
                          animate={{ 
                            borderColor: step >= 2 ? 'rgba(57,255,20,0.5)' : 'rgba(255,255,255,0.1)',
                            boxShadow: step >= 2 ? '0 0 30px rgba(57,255,20,0.2)' : 'none'
                          }}
                          className="w-16 h-16 bg-slate-800/90 rounded-2xl border flex items-center justify-center backdrop-blur-md transition-all duration-500 relative z-10"
                        >
                          <Lightbulb className={`w-8 h-8 transition-colors duration-500 ${step >= 2 ? 'text-[#39FF14] drop-shadow-[0_0_8px_rgba(57,255,20,0.8)]' : 'text-white/30'}`} />
                        </motion.div>
                      </div>
                      <span className="absolute top-full mt-4 text-[10px] text-white/40 font-black tracking-[0.2em] uppercase whitespace-nowrap">NODE 1</span>
                    </div>

                    {/* Bulb 2 */}
                    <div className="relative z-10 flex flex-col items-center">
                      <div className="relative">
                        {step === 4 && (
                          <motion.div 
                            key={`node2-pulse-${step}`}
                            animate={{ scale: [1, 1.5, 2], opacity: [0.5, 0, 0] }}
                            transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut", delay: 1.6 }}
                            className="absolute inset-0 rounded-2xl border-2 border-[#39FF14]"
                          />
                        )}
                        <motion.div 
                          animate={{ 
                            borderColor: step === 4 ? 'rgba(57,255,20,0.5)' : 'rgba(255,255,255,0.1)',
                            boxShadow: step === 4 ? '0 0 30px rgba(57,255,20,0.2)' : 'none'
                          }}
                          className="w-16 h-16 bg-slate-800/90 rounded-2xl border flex items-center justify-center backdrop-blur-md transition-all duration-500 relative z-10"
                        >
                          <Lightbulb className={`w-8 h-8 transition-colors duration-500 ${step === 4 ? 'text-[#39FF14] drop-shadow-[0_0_8px_rgba(57,255,20,0.8)]' : 'text-white/30'}`} />
                        </motion.div>
                      </div>
                      <span className="absolute top-full mt-4 text-[10px] text-white/40 font-black tracking-[0.2em] uppercase whitespace-nowrap">NODE 2</span>
                    </div>

                  </div>

                  {/* Bottom Text */}
                  <div className="h-24 mt-8 flex items-center justify-center">
                    <AnimatePresence mode="wait">
                      {step === 4 && (
                        <motion.div 
                          key="success-text"
                          initial={{ opacity: 0, y: 20, scale: 0.9 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -20 }}
                          className="text-center"
                        >
                          <h4 className="text-3xl md:text-5xl font-black text-white tracking-tight">
                            Self-Healing MESH: <br/>
                            <span className="text-[#39FF14] drop-shadow-[0_0_15px_rgba(57,255,20,0.5)]">Unlimited Range.</span>
                          </h4>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              )}
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

import { OfflineCard, OnlineCard, HybridCard } from './Slide4Cards';

const Slide4 = () => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const handleSlideKeyDown = (e: any) => {
      if (e.detail.key === 'ArrowRight' || e.detail.key === ' ') {
        if (step < 3) {
          setStep(prev => prev + 1);
          e.preventDefault();
        }
      } else if (e.detail.key === 'ArrowLeft') {
        if (step > 0) {
          setStep(prev => prev - 1);
          e.preventDefault();
        }
      }
    };

    window.addEventListener('slide-keydown', handleSlideKeyDown);
    return () => window.removeEventListener('slide-keydown', handleSlideKeyDown);
  }, [step]);

  return (
    <div className="flex flex-col items-center justify-center h-full w-full max-w-7xl mx-auto px-8 space-y-12">
      <motion.h2 
        layout
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl md:text-5xl font-light text-white tracking-widest uppercase"
      >
        Operational <span className="text-[#8A2BE2] font-bold">Modes</span>
      </motion.h2>

      <div className="relative w-full h-[700px] flex items-center justify-center">
        <AnimatePresence mode="popLayout">
          {step === 0 && (
            <motion.div 
              key="grid"
              initial={{ opacity: 0, filter: 'blur(10px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, filter: 'blur(10px)' }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full h-full absolute"
            >
              <OfflineCard isExpanded={false} onClick={() => setStep(1)} />
              <OnlineCard isExpanded={false} onClick={() => setStep(2)} />
              <HybridCard isExpanded={false} onClick={() => setStep(3)} />
            </motion.div>
          )}

          {step === 1 && (
            <motion.div 
              key="offline-expanded"
              initial={{ opacity: 0, filter: 'blur(10px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, filter: 'blur(10px)' }}
              transition={{ duration: 0.4 }}
              className="w-full max-w-5xl h-[650px] z-10 absolute"
            >
              <OfflineCard isExpanded={true} onClick={() => setStep(0)} />
            </motion.div>
          )}

          {step === 2 && (
            <motion.div 
              key="online-expanded"
              initial={{ opacity: 0, filter: 'blur(10px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, filter: 'blur(10px)' }}
              transition={{ duration: 0.4 }}
              className="w-full max-w-5xl h-[650px] z-10 absolute"
            >
              <OnlineCard isExpanded={true} onClick={() => setStep(0)} />
            </motion.div>
          )}

          {step === 3 && (
            <motion.div 
              key="hybrid-expanded"
              initial={{ opacity: 0, filter: 'blur(10px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, filter: 'blur(10px)' }}
              transition={{ duration: 0.4 }}
              className="w-full max-w-5xl h-[650px] z-10 absolute"
            >
              <HybridCard isExpanded={true} onClick={() => setStep(0)} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const Slide6 = () => {
  const [step, setStep] = useState(0);
  const [lamps, setLamps] = useState([false, false, false, false, false]);
  const [signalToHub, setSignalToHub] = useState(false);
  const [signalToLamps, setSignalToLamps] = useState(false);
  const [targetLamps, setTargetLamps] = useState<number[]>([]);

  const keyRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);
  const lampRefs = useRef<(HTMLDivElement | null)[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  const [coords, setCoords] = useState<{
    key: { x: number; y: number };
    hub: { x: number; y: number };
    lamps: { x: number; y: number }[];
  } | null>(null);

  const updateCoords = useCallback(() => {
    if (!containerRef.current || !keyRef.current || !hubRef.current) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const keyRect = keyRef.current.getBoundingClientRect();
    const hubRect = hubRef.current.getBoundingClientRect();

    const getCenter = (rect: DOMRect) => ({
      x: rect.left - containerRect.left + rect.width / 2,
      y: rect.top - containerRect.top + rect.height / 2,
    });

    const newCoords = {
      key: getCenter(keyRect),
      hub: getCenter(hubRect),
      lamps: lampRefs.current.slice(0, 5).map((lamp) => {
        if (!lamp) return { x: 0, y: 0 };
        return getCenter(lamp.getBoundingClientRect());
      }),
    };

    setCoords(newCoords);
  }, []);

  useLayoutEffect(() => {
    // Initial calculation
    const timer = setTimeout(updateCoords, 100);

    const observer = new ResizeObserver(() => {
      updateCoords();
    });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    window.addEventListener('resize', updateCoords);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
      window.removeEventListener('resize', updateCoords);
    };
  }, [updateCoords]);

  const handlePress = useCallback(() => {
    if (signalToHub || signalToLamps) return;

    const nextStep = (step % 4) + 1;
    
    // Determine target lamps for the animation based on what's about to happen
    let targets: number[] = [];
    if (nextStep === 1) targets = [0]; // Turn ON Lamp 1
    else if (nextStep === 2) targets = [0]; // Turn OFF Lamp 1
    else if (nextStep === 3) targets = [0, 1, 2, 3, 4]; // Turn ON ALL
    else if (nextStep === 4) targets = [1, 2, 3, 4]; // Turn OFF 4 (leave 1)
    
    setTargetLamps(targets);
    setSignalToHub(true);

    setTimeout(() => {
      setSignalToHub(false);
      setSignalToLamps(true);

      setTimeout(() => {
        setSignalToLamps(false);
        setStep(nextStep);
        
        let newLamps = [...lamps];
        if (nextStep === 1) newLamps = [true, false, false, false, false];
        else if (nextStep === 2) newLamps = [false, false, false, false, false];
        else if (nextStep === 3) newLamps = [true, true, true, true, true];
        else if (nextStep === 4) newLamps = [true, false, false, false, false];
        setLamps(newLamps);
      }, 800);
    }, 800);
  }, [step, signalToHub, signalToLamps, lamps]);

  useEffect(() => {
    const handleSlideKeyDown = (e: any) => {
      if (e.detail.key === 'ArrowUp') {
        handlePress();
        e.preventDefault();
      }
    };

    window.addEventListener('slide-keydown', handleSlideKeyDown);
    return () => window.removeEventListener('slide-keydown', handleSlideKeyDown);
  }, [handlePress]);

  return (
    <div className="flex flex-col items-center justify-center h-full space-y-12 text-center max-w-6xl mx-auto px-8 relative">
      <div className="absolute top-10 left-1/2 -translate-x-1/2 text-center space-y-2">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-black text-white tracking-tight"
        >
          The <span className="text-[#39FF14] drop-shadow-[0_0_15px_rgba(57,255,20,0.5)]">Free Key</span>
        </motion.h2>
        <p className="text-white/40 font-mono text-sm uppercase tracking-widest">Interactive Logic Demo</p>
      </div>

      <div ref={containerRef} className="relative w-full h-[500px] flex items-center justify-between px-12">
        {/* Signal Lines SVG */}
        {coords && (
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-20 overflow-visible">
            {/* Key to Hub Path */}
            <path 
              d={`M ${coords.key.x} ${coords.key.y} L ${coords.hub.x} ${coords.hub.y}`} 
              stroke={signalToHub ? "#39FF14" : "white"} 
              strokeWidth={signalToHub ? "4" : "1"} 
              strokeDasharray="4 4" 
              className={`${signalToHub ? 'opacity-70' : 'opacity-10'} transition-all duration-300`} 
            />
            {signalToHub && (
              <motion.g key="key-to-hub">
                {/* Main Ball */}
                <motion.circle 
                  animate={{ 
                    cx: [coords.key.x, coords.hub.x],
                    cy: [coords.key.y, coords.hub.y]
                  }}
                  transition={{ duration: 0.8, ease: "linear" }}
                  r="14" 
                  fill="#39FF14" 
                  className="shadow-[0_0_50px_#39FF14]" 
                />
                {/* Outer Glow */}
                <motion.circle 
                  animate={{ 
                    cx: [coords.key.x, coords.hub.x],
                    cy: [coords.key.y, coords.hub.y]
                  }}
                  transition={{ duration: 0.8, ease: "linear" }}
                  r="30" 
                  fill="#39FF14" 
                  className="opacity-40 blur-2xl" 
                />
                {/* Trail */}
                {[0.04, 0.08, 0.12].map((delay, i) => (
                  <motion.circle 
                    key={`trail-${i}`} 
                    animate={{ 
                      cx: [coords.key.x, coords.hub.x],
                      cy: [coords.key.y, coords.hub.y]
                    }}
                    transition={{ duration: 0.8, ease: "linear", delay }}
                    r={10 - i * 2} 
                    fill="#39FF14" 
                    className="opacity-50" 
                  />
                ))}
              </motion.g>
            )}

            {/* Hub to Lamps */}
            {coords.lamps.map((lampCoord, i) => {
              const isTargeted = targetLamps.includes(i);
              return (
                <g key={`lamp-path-${i}`}>
                  <path 
                    d={`M ${coords.hub.x} ${coords.hub.y} L ${lampCoord.x} ${lampCoord.y}`} 
                    stroke={signalToLamps && isTargeted ? "#00FFFF" : "white"} 
                    strokeWidth={signalToLamps && isTargeted ? "4" : "1"} 
                    strokeDasharray="4 4" 
                    className={`${signalToLamps && isTargeted ? 'opacity-70' : 'opacity-10'} transition-all duration-300`} 
                  />
                  {signalToLamps && isTargeted && (
                    <motion.g key={`hub-to-lamp-${i}`}>
                      {/* Main Ball */}
                      <motion.circle 
                        animate={{ 
                          cx: [coords.hub.x, lampCoord.x],
                          cy: [coords.hub.y, lampCoord.y]
                        }}
                        transition={{ duration: 0.8, ease: "linear" }}
                        r="12" 
                        fill="#00FFFF" 
                        className="shadow-[0_0_40px_#00FFFF]" 
                      />
                      {/* Outer Glow */}
                      <motion.circle 
                        animate={{ 
                          cx: [coords.hub.x, lampCoord.x],
                          cy: [coords.hub.y, lampCoord.y]
                        }}
                        transition={{ duration: 0.8, ease: "linear" }}
                        r="24" 
                        fill="#00FFFF" 
                        className="opacity-40 blur-xl" 
                      />
                      {/* Trail */}
                      <motion.circle 
                        animate={{ 
                          cx: [coords.hub.x, lampCoord.x],
                          cy: [coords.hub.y, lampCoord.y]
                        }}
                        transition={{ duration: 0.8, ease: "linear", delay: 0.04 }}
                        r="6" 
                        fill="#00FFFF" 
                        className="opacity-50" 
                      />
                    </motion.g>
                  )}
                </g>
              );
            })}
          </svg>
        )}

        {/* The Free Key (Trigger) */}
        <div className="flex flex-col items-center space-y-4 z-10">
          <motion.div
            ref={keyRef}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handlePress}
            className="relative cursor-pointer group"
          >
            <div className="absolute inset-0 bg-[#39FF14]/20 rounded-3xl blur-2xl group-hover:bg-[#39FF14]/40 transition-colors" />
            <motion.div 
              animate={signalToHub ? { scale: [1, 1.1, 1], boxShadow: '0 0 40px rgba(57,255,20,0.6)' } : {}}
              className={`relative bg-slate-900 border-2 ${signalToHub ? 'border-[#39FF14]' : 'border-white/10'} p-8 rounded-3xl transition-all duration-300`}
            >
              <ToggleRight className={`w-16 h-16 ${signalToHub ? 'text-[#39FF14]' : 'text-white/40'}`} />
            </motion.div>
          </motion.div>
          <span className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em]">Free Key</span>
        </div>

        {/* Central Hub */}
        <div className="relative flex flex-col items-center space-y-4 z-10">
          <motion.div 
            ref={hubRef}
            animate={signalToHub ? { scale: [1, 1.2, 1], borderColor: '#39FF14' } : {}}
            className={`w-24 h-24 bg-slate-800 rounded-full border-2 ${signalToLamps ? 'border-[#00FFFF] shadow-[0_0_40px_rgba(0,255,255,0.4)]' : 'border-white/10'} flex items-center justify-center transition-all duration-300`}
          >
            <Cpu className={`w-12 h-12 ${signalToLamps ? 'text-[#00FFFF]' : signalToHub ? 'text-[#39FF14]' : 'text-white/40'}`} />
          </motion.div>
          <span className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em]">NEXUS HUB</span>
        </div>

        {/* Lamps (Devices) */}
        <div className="flex flex-col space-y-4 z-10">
          {lamps.map((isOn, i) => (
            <motion.div
              key={`lamp-${i}`}
              ref={(el) => { lampRefs.current[i] = el; }}
              animate={{ 
                scale: isOn ? 1.1 : 1,
                borderColor: isOn ? 'rgba(255,255,0,0.5)' : 'rgba(255,255,255,0.1)',
                boxShadow: isOn ? '0 0 20px rgba(255,255,0,0.3)' : 'none'
              }}
              className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-all duration-500 ${isOn ? 'bg-yellow-400/20' : 'bg-slate-900'}`}
            >
              <motion.div
                animate={isOn && signalToLamps ? { scale: [1, 1.5, 1], opacity: [1, 0.5, 1] } : {}}
                transition={{ duration: 0.4 }}
              >
                <Lightbulb className={`w-6 h-6 ${isOn ? 'text-yellow-400' : 'text-white/20'}`} />
              </motion.div>
            </motion.div>
          ))}
          <span className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em] text-center">Devices</span>
        </div>
      </div>

      <div className="bg-white/5 backdrop-blur-md border border-white/10 px-8 py-4 rounded-2xl">
        <p className="text-white/60 text-lg font-light">
          {step === 0 && "Next: Turn ON 1 Lamp"}
          {step === 1 && "Next: Turn OFF 1 Lamp"}
          {step === 2 && "Next: Turn ON ALL 5 Lamps"}
          {step === 3 && "Next: Turn OFF 4 Lamps (1 remains)"}
          {step === 4 && "Next: Reset Sequence"}
        </p>
      </div>
    </div>
  );
};


const Slide8 = () => (
  <div className="flex flex-col items-center justify-center h-full bg-slate-950 w-full absolute inset-0 z-10 overflow-hidden">
    <motion.div
      initial={{ scale: 0.8, opacity: 0, filter: 'blur(20px)' }}
      animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
      transition={{ type: "spring", stiffness: 50, damping: 20 }}
      className="text-center space-y-8 px-8 relative z-10"
    >
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
      >
        <h2 className="text-6xl md:text-[220px] font-black text-transparent bg-clip-text bg-gradient-to-b from-[#39FF14] to-[#39FF14]/30 leading-none tracking-tighter whitespace-nowrap">
          <Counter value={10000} /> <span className="text-3xl md:text-8xl text-[#39FF14]/80 ml-4 tracking-normal">EGP</span>
        </h2>
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="inline-block border-t border-white/10 pt-12"
      >
        <p className="text-2xl md:text-5xl text-white/90 font-light tracking-[0.2em] uppercase">
          Complete <span className="text-[#39FF14] font-bold">Smart Home</span> Transformation.
        </p>
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ delay: 2, duration: 1.5, ease: "easeInOut" }}
          className="h-1 bg-gradient-to-r from-transparent via-[#39FF14] to-transparent mt-4"
        />
      </motion.div>
    </motion.div>
  </div>
);

const Slide9 = () => {
  return (
    <div className="relative flex flex-row items-center justify-between h-full w-full max-w-5xl mx-auto px-8 py-10 overflow-hidden">
      {/* Left Column: Metrics & Founder */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex flex-col justify-between h-full w-1/2 pr-8 z-10"
      >
        <div className="space-y-6">
          <h2 className="text-5xl font-black text-white tracking-tighter">
            NEXUS <span className="text-indigo-400">Advantage</span>
          </h2>
          <div className="space-y-4">
            {[
              { val: "100%", label: "Offline Reliability" },
              { val: "< 1ms", label: "Latency" },
              { val: "10,000 EGP", label: "Starting Price" }
            ].map((item, i) => (
              <motion.div 
                key={`metric-${i}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                className="group flex flex-col border-b border-white/10 pb-3"
              >
                <div className="text-4xl font-bold text-indigo-100 tracking-tight group-hover:text-indigo-300 transition-colors duration-300">{item.val}</div>
                <div className="text-indigo-300/60 text-[10px] uppercase tracking-[0.2em] font-medium mt-1">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-8"
        >
          <h3 className="text-xl font-bold text-white">Youssef Amr</h3>
          <p className="text-indigo-300 font-medium text-xs uppercase tracking-widest mt-1">Founder & Full-Stack Engineer</p>
        </motion.div>
      </motion.div>

      {/* Right Column: 3D Phone */}
      <motion.div 
        initial={{ y: 600, rotateX: 40, rotateY: -30, rotateZ: -10, scale: 0.6 }}
        animate={{ y: 0, rotateX: 0, rotateY: 0, rotateZ: 0, scale: 1 }}
        transition={{ type: "spring", damping: 20, stiffness: 80, duration: 2 }}
        className="flex flex-col items-center justify-center w-1/2 h-full z-10 perspective-[1000px]"
      >
        {/* Mock 3D Phone Frame */}
        <motion.div 
          whileHover={{ rotateY: 10, scale: 1.05 }}
          className="relative w-64 h-[480px] bg-slate-900 rounded-[3rem] border-[8px] border-indigo-900/50 shadow-2xl flex flex-col items-center justify-center p-4 transform-style-3d"
        >
          {/* Screen */}
          <div className="w-full h-full bg-indigo-50 rounded-[2rem] flex items-center justify-center p-4">
            <QRCodeSVG 
              value="https://www.linkedin.com/in/yossief-amr-720696239/" 
              size={200}
              level="H"
              bgColor="#eef2ff"
              fgColor="#312e81"
            />
          </div>
          {/* Phone Notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-slate-900 rounded-b-2xl" />
        </motion.div>
        <motion.h3 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="text-sm font-light text-indigo-200/60 mt-6 tracking-[0.3em] uppercase"
        >
          LinkedIn to connect
        </motion.h3>
      </motion.div>
    </div>
  );
};

const GlobalBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 select-none">
      {/* Subtle Grid of Dots */}
      <div 
        className="absolute inset-0 opacity-[0.03]" 
        style={{ 
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', 
          backgroundSize: '40px 40px' 
        }} 
      />

      {/* Slow Moving Ambient Glows */}
      <motion.div 
        animate={{ 
          x: [0, 100, 0], 
          y: [0, 50, 0],
          opacity: [0.05, 0.1, 0.05]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] bg-[#39FF14] blur-[150px] rounded-full"
      />
      <motion.div 
        animate={{ 
          x: [0, -100, 0], 
          y: [0, -50, 0],
          opacity: [0.05, 0.1, 0.05]
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute -bottom-[20%] -right-[10%] w-[60%] h-[60%] bg-[#00FFFF] blur-[150px] rounded-full"
      />

      {/* Random Data Pulses */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.15]">
        {[...Array(6)].map((_, i) => (
          <motion.circle
            key={`bg-pulse-${i}`}
            r="1"
            fill="#39FF14"
            initial={{ 
              cx: `${Math.random() * 100}%`, 
              cy: `${Math.random() * 100}%`,
              opacity: 0 
            }}
            animate={{ 
              cx: [`${Math.random() * 100}%`, `${Math.random() * 100}%`],
              cy: [`${Math.random() * 100}%`, `${Math.random() * 100}%`],
              opacity: [0, 1, 0],
              scale: [0, 2, 0]
            }}
            transition={{ 
              duration: Math.random() * 10 + 10, 
              repeat: Infinity, 
              delay: Math.random() * 5,
              ease: "linear"
            }}
          />
        ))}
      </svg>
    </div>
  );
};

const Slide1_5 = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full w-full relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-blue-950/10 to-slate-950" />
      
      {/* Dynamic Grid Background */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <pattern id="grid-1-5" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.1"/>
          </pattern>
          <rect width="100" height="100" fill="url(#grid-1-5)" />
        </svg>
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <motion.div
          initial={{ scale: 0.5, opacity: 0, filter: 'blur(20px)' }}
          animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
          transition={{ 
            type: "spring", 
            stiffness: 40, 
            damping: 15,
            duration: 1.5 
          }}
          className="relative flex flex-col items-center justify-center w-[200px] h-[200px] md:w-[300px] md:h-[300px] mt-[-4rem]"
        >
          {/* Radial Progress Circle */}
          <div className="absolute inset-0 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90 overflow-visible">
              {/* Background Track */}
              <circle
                cx="50%"
                cy="50%"
                r="45%"
                fill="none"
                stroke="white"
                strokeWidth="2"
                className="opacity-5"
              />
              {/* Progress Ring */}
              <motion.circle
                cx="50%"
                cy="50%"
                r="45%"
                fill="none"
                stroke="url(#grad-95)"
                strokeWidth="6"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ 
                  pathLength: 0.95,
                  strokeWidth: [6, 8, 6],
                  opacity: [0.8, 1, 0.8]
                }}
                transition={{ 
                  pathLength: { delay: 0.5, duration: 2, ease: "easeOut" },
                  strokeWidth: { repeat: Infinity, duration: 3, ease: "easeInOut" },
                  opacity: { repeat: Infinity, duration: 3, ease: "easeInOut" }
                }}
                style={{ filter: 'drop-shadow(0 0 15px rgba(255,255,255,0.2))' }}
              />
              <defs>
                <linearGradient id="grad-95" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="100%" stopColor="#ff3333" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Main 95% Display */}
          <div className="flex items-center justify-center text-[5rem] md:text-[8rem] font-black text-transparent bg-clip-text bg-gradient-to-br from-white via-white/80 to-white/20 drop-shadow-[0_0_40px_rgba(255,255,255,0.2)] leading-none z-10">
            <Counter value={95} /><span className="text-xl md:text-4xl ml-1 opacity-50">%</span>
          </div>
        </motion.div>

        {/* Subtitle - Moved below the circle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="flex flex-col items-center space-y-4 z-10 mt-12"
        >
          <p className="text-white font-mono text-lg md:text-xl uppercase tracking-[0.8em] text-center">
            Market <span className="text-red-500 font-black">Failure</span> Rate
          </p>
          <div className="h-[1px] w-48 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </motion.div>

        {/* Emerging Barriers Nodes */}
        <div className="flex items-center justify-center gap-8 mt-12 z-10">
          {[
            { label: "KNX", icon: Network, color: "#00FFFF", delay: 1.8, desc: "Complex Infrastructure" },
            { label: "COST", icon: DollarSign, color: "#FF3333", delay: 2.2, desc: "Luxury Pricing" },
            { label: "INTERNET", icon: WifiOff, color: "#8A2BE2", delay: 2.6, desc: "Cloud Dependency" }
          ].map((item, i) => (
            <motion.div
              key={`barrier-${i}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                delay: item.delay,
                type: "spring",
                stiffness: 60,
                damping: 12
              }}
              className="flex flex-col items-center group"
            >
              <div 
                className="w-32 h-32 rounded-[2rem] border-2 flex flex-col items-center justify-center bg-slate-950/90 backdrop-blur-2xl shadow-2xl transition-all duration-500 group-hover:scale-110 relative overflow-hidden"
                style={{ 
                  borderColor: `${item.color}44`,
                  boxShadow: `0 0 40px ${item.color}22`
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <item.icon className="w-10 h-10 mb-2" style={{ color: item.color, filter: `drop-shadow(0 0 10px ${item.color}88)` }} />
                <span className="text-[11px] font-black tracking-[0.2em] uppercase text-white mb-1">{item.label}</span>
                <span className="text-[8px] font-medium tracking-widest uppercase text-white/30">{item.desc}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

const slides = [Slide1, Slide1_5, Slide2_1, Slide2_2, Slide2_3, Slide4, Slide6_5, Slide3, Slide6, Slide8, Slide9];


export default function PresentationApp() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? prev : prev + 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? prev : prev - 1));
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const event = new CustomEvent('slide-keydown', { detail: { key: e.key }, cancelable: true });
      window.dispatchEvent(event);
      if (event.defaultPrevented) return;

      if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  const CurrentSlideComponent = slides[currentSlide];

  return (
    <div className="w-full h-screen bg-slate-950 text-slate-50 overflow-hidden relative font-sans selection:bg-[#00FFFF]/30">
      <GlobalBackground />
      
      {/* Main Slide Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="w-full h-full absolute inset-0"
        >
          <CurrentSlideComponent />
        </motion.div>
      </AnimatePresence>

      {/* Side Navigation Chevrons */}
      <div className="absolute inset-y-0 left-0 w-24 flex items-center justify-start px-4 z-50 opacity-0 hover:opacity-100 transition-opacity duration-300">
        <button 
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className="p-4 rounded-full bg-black/20 hover:bg-black/50 border border-white/10 backdrop-blur-md disabled:opacity-0 transition-all text-white/50 hover:text-white"
        >
          <ChevronLeft className="w-8 h-8" />
        </button>
      </div>
      <div className="absolute inset-y-0 right-0 w-24 flex items-center justify-end px-4 z-50 opacity-0 hover:opacity-100 transition-opacity duration-300">
        <button 
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          className="p-4 rounded-full bg-black/20 hover:bg-black/50 border border-white/10 backdrop-blur-md disabled:opacity-0 transition-all text-white/50 hover:text-white"
        >
          <ChevronRight className="w-8 h-8" />
        </button>
      </div>

      {/* Slide Counter */}
      <div className="absolute bottom-8 right-8 z-50 text-white/30 font-mono text-xs tracking-[0.3em]">
        {String(currentSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
      </div>

      {/* Pulsing Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/5 z-50 overflow-hidden">
        <motion.div 
          className="h-full bg-gradient-to-r from-[#39FF14] via-[#00FFFF] to-[#8A2BE2] relative"
          initial={{ width: 0 }}
          animate={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          <motion.div 
            animate={{ x: ['-100%', '200%'] }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-white/50 to-transparent"
          />
        </motion.div>
      </div>
    </div>
  );
}

