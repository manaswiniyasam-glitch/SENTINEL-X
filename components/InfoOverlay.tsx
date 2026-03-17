
import React from 'react';
import { X, Shield, Radio, Activity, BrainCircuit, Lock, Fingerprint, Database } from 'lucide-react';

const InfoOverlay: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-[#020617]/98 backdrop-blur-md">
      <div className="max-w-5xl w-full bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.8)] flex flex-col max-h-[95vh]">
        <header className="p-8 border-b border-slate-800 flex items-center justify-between bg-slate-950/50">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-cyan-600/10 border border-cyan-500/40 rounded-xl">
              <Shield className="text-cyan-400" size={32} />
            </div>
            <div>
              <h2 className="text-3xl font-black text-white uppercase tracking-tighter">Sentinel Defense AI</h2>
              <p className="text-xs text-cyan-600 uppercase tracking-[0.4em] font-mono font-bold">ALPHA_SEC_COMMAND_v2.5.0</p>
            </div>
          </div>
          <button onClick={onClose} className="p-3 hover:bg-slate-800 rounded-full transition-colors">
            <X size={28} className="text-slate-500" />
          </button>
        </header>
        
        <div className="flex-1 overflow-y-auto p-10 space-y-12 custom-scrollbar">
          <section className="space-y-4">
            <h3 className="text-xl font-black text-white border-l-4 border-cyan-500 pl-4 uppercase tracking-widest">Defence Readiness Context</h3>
            <p className="text-slate-400 leading-relaxed text-sm">
              The Sentinel Defense system is a Life Sciences software solution designed for low-connectivity combat and border zones. 
              By utilizing existing defense radio infrastructure (Sub-GHz), it monitors personnel health and environmental hazards in real-time, 
              eliminating the need for soldiers to carry personal mobile devices or laptops.
            </p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Feature icon={<Radio className="text-emerald-500" />} title="RF DECRYPTION" desc="Real-time parsing of encrypted radio packets from soldier sensors via tactical relays." />
            <Feature icon={<Activity className="text-cyan-500" />} title="HYBRID INTEL" desc="Combines rapid local validation with deep neural pattern correlation for maximum reliability." />
            <Feature icon={<BrainCircuit className="text-purple-500" />} title="ZONE HAZARD ID" desc="Identifies invisible biological gradients by correlating anomalies across unit clusters." />
          </div>

          <section className="space-y-6">
            <h3 className="text-xl font-black text-white border-l-4 border-emerald-500 pl-4 uppercase tracking-widest">Security & Compliance Protocols</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-950/50 p-6 rounded-xl border border-slate-800/60 space-y-3">
                <div className="flex items-center gap-2 text-emerald-500"><Lock size={16} /> <span className="text-[11px] font-black uppercase">AES-256-GCM Encryption</span></div>
                <p className="text-xs text-slate-500 leading-relaxed">Conceptual implementation of authenticated encryption for all radio telemetry packets to prevent intercept or spoofing.</p>
              </div>
              <div className="bg-slate-950/50 p-6 rounded-xl border border-slate-800/60 space-y-3">
                <div className="flex items-center gap-2 text-cyan-500"><Fingerprint size={16} /> <span className="text-[11px] font-black uppercase">Data Minimization</span></div>
                <p className="text-xs text-slate-500 leading-relaxed">System design focuses on high-impact vitals summary only, reducing RF footprint and exposure surface during tactical operations.</p>
              </div>
            </div>
          </section>

          <div className="bg-slate-950 border border-slate-800 p-6 rounded-xl">
             <div className="flex items-center gap-3 mb-4"><Database size={18} className="text-slate-600" /><span className="text-xs font-black text-slate-500 uppercase tracking-widest">System Demonstration Disclaimer</span></div>
             <p className="text-[11px] text-slate-600 italic leading-relaxed">All telemetry displayed represents simulated defence radio packet transmissions for prototype demonstration. The application logic reflects a life-saving life sciences solution engineered for the Indian Defence environment.</p>
          </div>
        </div>

        <footer className="p-8 border-t border-slate-800 flex justify-center bg-slate-950/30">
          <button onClick={onClose} className="px-12 py-4 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg font-black uppercase tracking-[0.3em] transition-all shadow-[0_0_30px_rgba(6,182,212,0.2)]">Close Secure Overlay</button>
        </footer>
      </div>
    </div>
  );
};

const Feature = ({ icon, title, desc }: any) => (
  <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-4 hover:border-slate-700 transition-colors">
    <div className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center shadow-inner">{icon}</div>
    <h4 className="font-black text-white uppercase text-xs tracking-widest">{title}</h4>
    <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
  </div>
);

export default InfoOverlay;
