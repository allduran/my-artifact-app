var e=`import React, { useState, useEffect } from 'react';\r
import { \r
  Monitor, Smartphone, Laptop, Tv, \r
  Maximize2, ArrowRightLeft, Copy, Check, Info\r
} from 'lucide-react';\r
\r
const AspectRatioCalculator = () => {\r
  const [baseW, setBaseW] = useState(1920);\r
  const [baseH, setBaseH] = useState(1080);\r
  const [copied, setCopied] = useState(null);\r
\r
  // Formatos comunes para Unity/Photoshop\r
  const presets = [\r
    { name: 'Full HD', w: 1920, h: 1080, icon: <Tv size={16} /> },\r
    { name: '4K Ultra HD', w: 3840, h: 2160, icon: <Maximize2 size={16} /> },\r
    { name: 'iPhone 15 Pro', w: 1179, h: 2556, icon: <Smartphone size={16} /> },\r
    { name: 'Ultrawide 21:9', w: 3440, h: 1440, icon: <Monitor size={16} /> },\r
    { name: 'MacBook Air', w: 2560, h: 1600, icon: <Laptop size={16} /> },\r
  ];\r
\r
  // Cálculo del máximo común divisor para el ratio\r
  const getGCD = (a, b) => (b === 0 ? a : getGCD(b, a % b));\r
  const gcd = getGCD(baseW, baseH);\r
  const ratioW = baseW / gcd;\r
  const ratioH = baseH / gcd;\r
\r
  const scales = [\r
    { label: 'Escalado 0.5x (Draft)', factor: 0.5 },\r
    { label: 'Escalado 0.75x (Performance)', factor: 0.75 },\r
    { label: 'Escalado 1.5x (Super Res)', factor: 1.5 },\r
    { label: 'Escalado 2.0x (Retina/4K)', factor: 2 },\r
  ];\r
\r
  const handleCopy = (text, id) => {\r
    navigator.clipboard.writeText(text);\r
    setCopied(id);\r
    setTimeout(() => setCopied(null), 2000);\r
  };\r
\r
  return (\r
    <div className="w-full max-w-5xl mx-auto p-6 space-y-6 font-sans antialiased text-slate-900 bg-slate-50/50 min-h-screen">\r
      \r
      {/* HEADER */}\r
      <header className="flex flex-col md:flex-row md:items-center justify-between bg-white border border-slate-200 p-8 rounded-[2.5rem] shadow-sm gap-4">\r
        <div>\r
          <h1 className="text-2xl font-black tracking-tight text-slate-800">Resolution & Ratio Master</h1>\r
          <p className="text-sm text-slate-400 font-medium">Configuración técnica para Unity y Diseño</p>\r
        </div>\r
        <div className="flex items-center gap-3 bg-indigo-50 border border-indigo-100 px-6 py-3 rounded-2xl">\r
          <span className="text-xs font-black uppercase tracking-widest text-indigo-600">Ratio Actual</span>\r
          <span className="text-xl font-mono font-black text-indigo-700">{ratioW}:{ratioH}</span>\r
        </div>\r
      </header>\r
\r
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">\r
        \r
        {/* ENTRADA DE DATOS */}\r
        <section className="lg:col-span-4 space-y-6">\r
          <div className="bg-white border border-slate-200 p-8 rounded-[2.5rem] shadow-sm">\r
            <h2 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 mb-6 flex items-center gap-2">\r
              <ArrowRightLeft size={14} /> Resolución Base\r
            </h2>\r
            \r
            <div className="space-y-4">\r
              <div>\r
                <label className="text-[10px] font-bold uppercase text-slate-400 ml-2">Width (px)</label>\r
                <input \r
                  type="number" \r
                  value={baseW}\r
                  onChange={(e) => setBaseW(Number(e.target.value))}\r
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-4 px-6 text-xl font-bold focus:outline-none focus:border-indigo-500 transition-all"\r
                />\r
              </div>\r
              <div>\r
                <label className="text-[10px] font-bold uppercase text-slate-400 ml-2">Height (px)</label>\r
                <input \r
                  type="number" \r
                  value={baseH}\r
                  onChange={(e) => setBaseH(Number(e.target.value))}\r
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-4 px-6 text-xl font-bold focus:outline-none focus:border-indigo-500 transition-all"\r
                />\r
              </div>\r
            </div>\r
\r
            <div className="mt-8 pt-6 border-t border-slate-100 grid grid-cols-1 gap-2">\r
              <span className="text-[10px] font-bold uppercase text-slate-400 mb-2">Presets rápidos</span>\r
              {presets.map((p) => (\r
                <button \r
                  key={p.name}\r
                  onClick={() => { setBaseW(p.w); setBaseH(p.h); }}\r
                  className="flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:bg-indigo-50 hover:border-indigo-100 transition-all group"\r
                >\r
                  <div className="flex items-center gap-3">\r
                    <span className="text-slate-400 group-hover:text-indigo-500">{p.icon}</span>\r
                    <span className="text-xs font-bold text-slate-600">{p.name}</span>\r
                  </div>\r
                  <span className="text-[10px] font-mono text-slate-400">{p.w}x{p.h}</span>\r
                </button>\r
              ))}\r
            </div>\r
          </div>\r
        </section>\r
\r
        {/* RESULTADOS Y ESCALADOS */}\r
        <section className="lg:col-span-8 space-y-6">\r
          <div className="bg-white border border-slate-200 p-8 rounded-[2.5rem] shadow-sm flex flex-col h-full">\r
            <h2 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 mb-8 flex items-center gap-2">\r
              <Maximize2 size={14} /> Escalados Automáticos\r
            </h2>\r
\r
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">\r
              {scales.map((s, idx) => {\r
                const targetW = Math.round(baseW * s.factor);\r
                const targetH = Math.round(baseH * s.factor);\r
                const resString = \`\${targetW} x \${targetH}\`;\r
                \r
                return (\r
                  <div key={idx} className="p-6 rounded-[2rem] border-2 border-slate-50 bg-slate-50/30 hover:border-indigo-100 transition-all group">\r
                    <div className="flex justify-between items-start mb-4">\r
                      <span className="text-[10px] font-black uppercase tracking-widest text-indigo-500 bg-indigo-50 px-3 py-1 rounded-full">\r
                        {s.label}\r
                      </span>\r
                      <button \r
                        onClick={() => handleCopy(resString, idx)}\r
                        className="text-slate-300 hover:text-indigo-600 transition-colors"\r
                      >\r
                        {copied === idx ? <Check size={18} className="text-emerald-500" /> : <Copy size={18} />}\r
                      </button>\r
                    </div>\r
                    <div className="text-2xl font-mono font-black text-slate-800 tracking-tighter">\r
                      {resString}\r
                    </div>\r
                    <p className="text-[10px] font-bold text-slate-400 mt-2 uppercase tracking-tight italic">\r
                      Total: {(targetW * targetH / 1000000).toFixed(2)} Megapíxeles\r
                    </p>\r
                  </div>\r
                );\r
              })}\r
            </div>\r
\r
            {/* INFO PANEL */}\r
            <div className="mt-auto pt-8 flex items-start gap-4 text-slate-500 bg-slate-900 rounded-[2rem] p-6 mt-8">\r
              <div className="bg-indigo-500 p-2 rounded-xl text-white">\r
                <Info size={20} />\r
              </div>\r
              <div className="space-y-1">\r
                <p className="text-xs font-bold text-white uppercase tracking-widest">Consejo para Unity</p>\r
                <p className="text-[11px] leading-relaxed opacity-80 text-indigo-100">\r
                  Usa estos valores en el componente <strong>Camera</strong> o para configurar el <strong>Game View</strong>. \r
                  Para UI responsiva, mantén siempre el ratio {ratioW}:{ratioH} para evitar deformaciones en los Canvas Scalers.\r
                </p>\r
              </div>\r
            </div>\r
          </div>\r
        </section>\r
\r
      </div>\r
    </div>\r
  );\r
};\r
\r
export default AspectRatioCalculator;`;export{e as default};