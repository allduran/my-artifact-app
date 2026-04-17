import React, { useState, useEffect } from 'react';
import { 
  Palette, Copy, RefreshCw, Check, 
  Layers, Layout, Eye, Info, Droplets
} from 'lucide-react';

const ColorLab = () => {
  const [baseColor, setBaseColor] = useState('#6366f1');
  const [copied, setCopied] = useState(null);

  // Funciones simples de utilidad de color (sin librerías externas)
  const hexToRgb = (hex) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return { r, g, b };
  };

  const rgbToHex = (r, g, b) => {
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase();
  };

  // Genera variaciones (Tints & Shades)
  const generateShades = (hex) => {
    const { r, g, b } = hexToRgb(hex);
    const steps = [0.9, 0.7, 0.5, 0.3, 0.1, 0, -0.2, -0.4, -0.6, -0.8];
    return steps.map(step => {
      const nr = Math.round(step > 0 ? r + (255 - r) * step : r * (1 + step));
      const ng = Math.round(step > 0 ? g + (255 - g) * step : g * (1 + step));
      const nb = Math.round(step > 0 ? b + (255 - b) * step : b * (1 + step));
      return rgbToHex(Math.max(0, Math.min(255, nr)), Math.max(0, Math.min(255, ng)), Math.max(0, Math.min(255, nb)));
    });
  };

  const palette = generateShades(baseColor);

  const copyToClipboard = (color) => {
    navigator.clipboard.writeText(color);
    setCopied(color);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="flex flex-col h-full bg-white font-sans overflow-hidden">
      {/* Header */}
      <div className="p-8 border-b border-slate-50 space-y-6 bg-slate-50/30">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div 
              className="w-14 h-14 rounded-2xl shadow-lg flex items-center justify-center text-white transition-all duration-500"
              style={{ backgroundColor: baseColor }}
            >
              <Palette size={28} />
            </div>
            <div>
              <h3 className="text-3xl font-black text-slate-950 tracking-tighter">
                COLOR <span className="text-indigo-600 italic uppercase">Lab</span>
              </h3>
              <p className="text-slate-500 font-medium italic">Generador dinámico de paletas y contrastes</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <input 
                type="text" 
                value={baseColor}
                onChange={(e) => /^#[0-9A-F]{0,6}$/i.test(e.target.value) && setBaseColor(e.target.value)}
                className="pl-4 pr-12 py-3.5 border border-slate-200 rounded-2xl font-mono text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 w-40 shadow-sm"
              />
              <input 
                type="color" 
                value={baseColor}
                onChange={(e) => setBaseColor(e.target.value)}
                className="absolute right-3 top-3 w-6 h-7 border-none bg-transparent cursor-pointer"
              />
            </div>
            <button 
              onClick={() => setBaseColor('#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0'))}
              className="p-3.5 bg-white border border-slate-200 rounded-2xl text-slate-600 hover:text-indigo-600 hover:shadow-md transition-all"
            >
              <RefreshCw size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Main Content */}
        <div className="flex-1 overflow-y-auto p-8 space-y-12">
          
          {/* Palette Generation */}
          <section className="space-y-4">
            <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <Layers size={14} /> Escala de Tonos (Shades & Tints)
            </h4>
            <div className="grid grid-cols-5 md:grid-cols-10 gap-2">
              {palette.map((color, i) => (
                <div key={i} className="group relative">
                  <button 
                    onClick={() => copyToClipboard(color)}
                    className="w-full aspect-[4/5] rounded-xl shadow-sm transition-transform hover:scale-105 active:scale-95 flex flex-col items-center justify-end p-2 border border-slate-100"
                    style={{ backgroundColor: color }}
                  >
                    <span className={`text-[9px] font-bold ${i < 5 ? 'text-slate-800' : 'text-white'} opacity-0 group-hover:opacity-100`}>
                      {copied === color ? 'COPIADO' : color}
                    </span>
                  </button>
                  <div className="mt-2 text-center text-[10px] font-mono text-slate-400">
                    {100 - (i * 10)}%
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* UI Preview */}
          <section className="space-y-4">
            <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <Layout size={14} /> UI Mockup Preview
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Light Preview */}
              <div className="bg-slate-50 rounded-[32px] p-8 border border-slate-100 space-y-4 shadow-inner">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full" style={{ backgroundColor: baseColor }} />
                  <div className="h-2 w-24 rounded-full bg-slate-200" />
                </div>
                <h5 className="text-xl font-bold text-slate-900">Heading Text</h5>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Prueba de cómo se ve tu color sobre fondo claro. Ideal para interfaces limpias.
                </p>
                <button 
                  className="px-6 py-2.5 rounded-xl text-white text-xs font-bold shadow-lg transition-opacity hover:opacity-90"
                  style={{ backgroundColor: baseColor }}
                >
                  Botón Principal
                </button>
              </div>

              {/* Dark Preview */}
              <div className="bg-slate-900 rounded-[32px] p-8 space-y-4 shadow-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full" style={{ backgroundColor: baseColor }} />
                  <div className="h-2 w-24 rounded-full bg-slate-700" />
                </div>
                <h5 className="text-xl font-bold text-white">Dark Mode</h5>
                <p className="text-sm text-slate-400 leading-relaxed">
                  ¿Es legible? El contraste es clave para el modo oscuro en tus aplicaciones.
                </p>
                <div className="flex gap-2">
                  <div className="h-1 flex-1 rounded-full" style={{ backgroundColor: baseColor, opacity: 0.2 }} />
                  <div className="h-1 flex-1 rounded-full" style={{ backgroundColor: baseColor, opacity: 0.5 }} />
                  <div className="h-1 flex-1 rounded-full" style={{ backgroundColor: baseColor }} />
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Info Sidebar */}
        <div className="w-80 bg-slate-50 border-l border-slate-100 p-8 hidden lg:block overflow-y-auto">
          <div className="space-y-8">
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
              <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Droplets size={14} className="text-indigo-500" /> Datos Técnicos
              </h4>
              <div className="space-y-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-400">HEX:</span>
                  <span className="font-mono font-bold text-slate-700 uppercase">{baseColor}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">RGB:</span>
                  <span className="font-mono font-bold text-slate-700">
                    {hexToRgb(baseColor).r}, {hexToRgb(baseColor).g}, {hexToRgb(baseColor).b}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
              <p className="text-[11px] text-indigo-700 leading-relaxed font-medium">
                <Info size={14} className="inline mr-1 mb-1" />
                Haz clic en cualquier color de la escala para copiar su código Hex al portapapeles automáticamente.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ColorLab;