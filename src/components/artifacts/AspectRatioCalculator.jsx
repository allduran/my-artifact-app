import React, { useState, useEffect } from 'react';
import { 
  Monitor, Smartphone, Laptop, Tv, 
  Maximize2, ArrowRightLeft, Copy, Check, Info
} from 'lucide-react';

const AspectRatioCalculator = () => {
  const [baseW, setBaseW] = useState(1920);
  const [baseH, setBaseH] = useState(1080);
  const [copied, setCopied] = useState(null);

  // Formatos comunes para Unity/Photoshop
  const presets = [
    { name: 'Full HD', w: 1920, h: 1080, icon: <Tv size={16} /> },
    { name: '4K Ultra HD', w: 3840, h: 2160, icon: <Maximize2 size={16} /> },
    { name: 'iPhone 15 Pro', w: 1179, h: 2556, icon: <Smartphone size={16} /> },
    { name: 'Ultrawide 21:9', w: 3440, h: 1440, icon: <Monitor size={16} /> },
    { name: 'MacBook Air', w: 2560, h: 1600, icon: <Laptop size={16} /> },
  ];

  // Cálculo del máximo común divisor para el ratio
  const getGCD = (a, b) => (b === 0 ? a : getGCD(b, a % b));
  const gcd = getGCD(baseW, baseH);
  const ratioW = baseW / gcd;
  const ratioH = baseH / gcd;

  const scales = [
    { label: 'Escalado 0.5x (Draft)', factor: 0.5 },
    { label: 'Escalado 0.75x (Performance)', factor: 0.75 },
    { label: 'Escalado 1.5x (Super Res)', factor: 1.5 },
    { label: 'Escalado 2.0x (Retina/4K)', factor: 2 },
  ];

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="w-full max-w-5xl mx-auto p-6 space-y-6 font-sans antialiased text-slate-900 bg-slate-50/50 min-h-screen">
      
      {/* HEADER */}
      <header className="flex flex-col md:flex-row md:items-center justify-between bg-white border border-slate-200 p-8 rounded-[2.5rem] shadow-sm gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-800">Resolution & Ratio Master</h1>
          <p className="text-sm text-slate-400 font-medium">Configuración técnica para Unity y Diseño</p>
        </div>
        <div className="flex items-center gap-3 bg-indigo-50 border border-indigo-100 px-6 py-3 rounded-2xl">
          <span className="text-xs font-black uppercase tracking-widest text-indigo-600">Ratio Actual</span>
          <span className="text-xl font-mono font-black text-indigo-700">{ratioW}:{ratioH}</span>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* ENTRADA DE DATOS */}
        <section className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-slate-200 p-8 rounded-[2.5rem] shadow-sm">
            <h2 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 mb-6 flex items-center gap-2">
              <ArrowRightLeft size={14} /> Resolución Base
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-bold uppercase text-slate-400 ml-2">Width (px)</label>
                <input 
                  type="number" 
                  value={baseW}
                  onChange={(e) => setBaseW(Number(e.target.value))}
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-4 px-6 text-xl font-bold focus:outline-none focus:border-indigo-500 transition-all"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase text-slate-400 ml-2">Height (px)</label>
                <input 
                  type="number" 
                  value={baseH}
                  onChange={(e) => setBaseH(Number(e.target.value))}
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-4 px-6 text-xl font-bold focus:outline-none focus:border-indigo-500 transition-all"
                />
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 grid grid-cols-1 gap-2">
              <span className="text-[10px] font-bold uppercase text-slate-400 mb-2">Presets rápidos</span>
              {presets.map((p) => (
                <button 
                  key={p.name}
                  onClick={() => { setBaseW(p.w); setBaseH(p.h); }}
                  className="flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:bg-indigo-50 hover:border-indigo-100 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-slate-400 group-hover:text-indigo-500">{p.icon}</span>
                    <span className="text-xs font-bold text-slate-600">{p.name}</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">{p.w}x{p.h}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* RESULTADOS Y ESCALADOS */}
        <section className="lg:col-span-8 space-y-6">
          <div className="bg-white border border-slate-200 p-8 rounded-[2.5rem] shadow-sm flex flex-col h-full">
            <h2 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 mb-8 flex items-center gap-2">
              <Maximize2 size={14} /> Escalados Automáticos
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {scales.map((s, idx) => {
                const targetW = Math.round(baseW * s.factor);
                const targetH = Math.round(baseH * s.factor);
                const resString = `${targetW} x ${targetH}`;
                
                return (
                  <div key={idx} className="p-6 rounded-[2rem] border-2 border-slate-50 bg-slate-50/30 hover:border-indigo-100 transition-all group">
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-[10px] font-black uppercase tracking-widest text-indigo-500 bg-indigo-50 px-3 py-1 rounded-full">
                        {s.label}
                      </span>
                      <button 
                        onClick={() => handleCopy(resString, idx)}
                        className="text-slate-300 hover:text-indigo-600 transition-colors"
                      >
                        {copied === idx ? <Check size={18} className="text-emerald-500" /> : <Copy size={18} />}
                      </button>
                    </div>
                    <div className="text-2xl font-mono font-black text-slate-800 tracking-tighter">
                      {resString}
                    </div>
                    <p className="text-[10px] font-bold text-slate-400 mt-2 uppercase tracking-tight italic">
                      Total: {(targetW * targetH / 1000000).toFixed(2)} Megapíxeles
                    </p>
                  </div>
                );
              })}
            </div>

            {/* INFO PANEL */}
            <div className="mt-auto pt-8 flex items-start gap-4 text-slate-500 bg-slate-900 rounded-[2rem] p-6 mt-8">
              <div className="bg-indigo-500 p-2 rounded-xl text-white">
                <Info size={20} />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-bold text-white uppercase tracking-widest">Consejo para Unity</p>
                <p className="text-[11px] leading-relaxed opacity-80 text-indigo-100">
                  Usa estos valores en el componente <strong>Camera</strong> o para configurar el <strong>Game View</strong>. 
                  Para UI responsiva, mantén siempre el ratio {ratioW}:{ratioH} para evitar deformaciones en los Canvas Scalers.
                </p>
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default AspectRatioCalculator;