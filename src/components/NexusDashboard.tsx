import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { Cpu, Zap, Radio } from 'lucide-react';
import { Counter } from './Counter';

// Data for charts
const historicalData = [
  { name: 'Mon', val: 40 },
  { name: 'Tue', val: 30 },
  { name: 'Wed', val: 60 },
  { name: 'Thu', val: 40 },
  { name: 'Fri', val: 80 },
];

const deviceData = [
  { name: 'Switches', value: 25 },
  { name: 'Sensors', value: 50 },
  { name: 'Other', value: 25 },
];

const COLORS = ['#39FF14', '#00FFFF', '#8A2BE2'];

const stabilityData = Array.from({ length: 20 }, (_, i) => ({
  time: i,
  value: 95 + Math.random() * 5,
}));

export const NexusDashboard = () => {
  return (
    <div className="bg-slate-900/40 border border-white/10 rounded-3xl p-8 backdrop-blur-xl shadow-2xl relative overflow-hidden">
      {/* Circuitry Pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#39FF14 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
      
      <h2 className="text-2xl font-bold text-white mb-6 tracking-widest uppercase text-center">Nexus IoT Dashboard</h2>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-slate-950/50 p-4 rounded-xl border border-blue-500/20 flex flex-col items-center shadow-[0_0_15px_rgba(0,255,255,0.1)]">
          <Cpu className="w-6 h-6 text-[#00FFFF] mb-2" />
          <span className="text-white font-bold text-lg"><Counter value={25} /></span>
          <span className="text-white/50 text-[10px] uppercase">Devices/Hub</span>
        </div>
        <div className="bg-slate-950/50 p-4 rounded-xl border border-green-500/20 flex flex-col items-center shadow-[0_0_15px_rgba(57,255,20,0.1)]">
          <Zap className="w-6 h-6 text-[#39FF14] mb-2" />
          <span className="text-white font-bold text-lg"><Counter value={1} suffix="ms" /></span>
          <span className="text-white/50 text-[10px] uppercase">Latency</span>
        </div>
        <div className="bg-slate-950/50 p-4 rounded-xl border border-purple-500/20 flex flex-col items-center shadow-[0_0_15px_rgba(138,43,226,0.1)]">
          <Radio className="w-6 h-6 text-[#8A2BE2] mb-2" />
          <span className="text-white font-bold text-lg"><Counter value={30} suffix="m" /></span>
          <span className="text-white/50 text-[10px] uppercase">Range</span>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-slate-950/50 p-4 rounded-xl border border-white/5">
          <h4 className="text-white/70 text-[10px] mb-2 uppercase tracking-wider">Historical Performance</h4>
          <ResponsiveContainer width="100%" height={120}>
            <BarChart data={historicalData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="name" hide />
              <YAxis hide />
              <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: 'none', fontSize: '12px' }} />
              <Bar dataKey="val" fill="#39FF14" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-slate-950/50 p-4 rounded-xl border border-white/5 flex flex-col items-center">
          <h4 className="text-white/70 text-[10px] mb-2 uppercase tracking-wider">Device Distribution</h4>
          <ResponsiveContainer width="100%" height={120}>
            <PieChart>
              <Pie data={deviceData} innerRadius={25} outerRadius={45} paddingAngle={5} dataKey="value">
                {deviceData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="col-span-2 bg-slate-950/50 p-4 rounded-xl border border-white/5">
          <h4 className="text-white/70 text-[10px] mb-2 uppercase tracking-wider">Network Stability</h4>
          <ResponsiveContainer width="100%" height={80}>
            <LineChart data={stabilityData}>
              <Line type="monotone" dataKey="value" stroke="#39FF14" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
