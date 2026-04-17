var e=`import React, { useState, useEffect } from 'react';\r
import { \r
  Palette, Copy, RefreshCw, Check, \r
  Layers, Layout, Eye, Info, Droplets\r
} from 'lucide-react';\r
\r
const ColorLab = () => {\r
  const [baseColor, setBaseColor] = useState('#6366f1');\r
  const [copied, setCopied] = useState(null);\r
\r
  // Funciones simples de utilidad de color (sin librerías externas)\r
  const hexToRgb = (hex) => {\r
    const r = parseInt(hex.slice(1, 3), 16);\r
    const g = parseInt(hex.slice(3, 5), 16);\r
    const b = parseInt(hex.slice(5, 7), 16);\r
    return { r, g, b };\r
  };\r
\r
  const rgbToHex = (r, g, b) => {\r
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase();\r
  };\r
\r
  // Genera variaciones (Tints & Shades)\r
  const generateShades = (hex) => {\r
    const { r, g, b } = hexToRgb(hex);\r
    const steps = [0.9, 0.7, 0.5, 0.3, 0.1, 0, -0.2, -0.4, -0.6, -0.8];\r
    return steps.map(step => {\r
      const nr = Math.round(step > 0 ? r + (255 - r) * step : r * (1 + step));\r
      const ng = Math.round(step > 0 ? g + (255 - g) * step : g * (1 + step));\r
      const nb = Math.round(step > 0 ? b + (255 - b) * step : b * (1 + step));\r
      return rgbToHex(Math.max(0, Math.min(255, nr)), Math.max(0, Math.min(255, ng)), Math.max(0, Math.min(255, nb)));\r
    });\r
  };\r
\r
  const palette = generateShades(baseColor);\r
\r
  const copyToClipboard = (color) => {\r
    navigator.clipboard.writeText(color);\r
    setCopied(color);\r
    setTimeout(() => setCopied(null), 2000);\r
  };\r
\r
  return (\r
    <div className="flex flex-col h-full bg-white font-sans overflow-hidden">\r
      {/* Header */}\r
      <div className="p-8 border-b border-slate-50 space-y-6 bg-slate-50/30">\r
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">\r
          <div className="flex items-center gap-4">\r
            <div \r
              className="w-14 h-14 rounded-2xl shadow-lg flex items-center justify-center text-white transition-all duration-500"\r
              style={{ backgroundColor: baseColor }}\r
            >\r
              <Palette size={28} />\r
            </div>\r
            <div>\r
              <h3 className="text-3xl font-black text-slate-950 tracking-tighter">\r
                COLOR <span className="text-indigo-600 italic uppercase">Lab</span>\r
              </h3>\r
              <p className="text-slate-500 font-medium italic">Generador dinámico de paletas y contrastes</p>\r
            </div>\r
          </div>\r
\r
          <div className="flex items-center gap-3">\r
            <div className="relative">\r
              <input \r
                type="text" \r
                value={baseColor}\r
                onChange={(e) => /^#[0-9A-F]{0,6}$/i.test(e.target.value) && setBaseColor(e.target.value)}\r
                className="pl-4 pr-12 py-3.5 border border-slate-200 rounded-2xl font-mono text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 w-40 shadow-sm"\r
              />\r
              <input \r
                type="color" \r
                value={baseColor}\r
                onChange={(e) => setBaseColor(e.target.value)}\r
                className="absolute right-3 top-3 w-6 h-7 border-none bg-transparent cursor-pointer"\r
              />\r
            </div>\r
            <button \r
              onClick={() => setBaseColor('#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0'))}\r
              className="p-3.5 bg-white border border-slate-200 rounded-2xl text-slate-600 hover:text-indigo-600 hover:shadow-md transition-all"\r
            >\r
              <RefreshCw size={20} />\r
            </button>\r
          </div>\r
        </div>\r
      </div>\r
\r
      <div className="flex-1 flex overflow-hidden">\r
        {/* Main Content */}\r
        <div className="flex-1 overflow-y-auto p-8 space-y-12">\r
          \r
          {/* Palette Generation */}\r
          <section className="space-y-4">\r
            <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">\r
              <Layers size={14} /> Escala de Tonos (Shades & Tints)\r
            </h4>\r
            <div className="grid grid-cols-5 md:grid-cols-10 gap-2">\r
              {palette.map((color, i) => (\r
                <div key={i} className="group relative">\r
                  <button \r
                    onClick={() => copyToClipboard(color)}\r
                    className="w-full aspect-[4/5] rounded-xl shadow-sm transition-transform hover:scale-105 active:scale-95 flex flex-col items-center justify-end p-2 border border-slate-100"\r
                    style={{ backgroundColor: color }}\r
                  >\r
                    <span className={\`text-[9px] font-bold \${i < 5 ? 'text-slate-800' : 'text-white'} opacity-0 group-hover:opacity-100\`}>\r
                      {copied === color ? 'COPIADO' : color}\r
                    </span>\r
                  </button>\r
                  <div className="mt-2 text-center text-[10px] font-mono text-slate-400">\r
                    {100 - (i * 10)}%\r
                  </div>\r
                </div>\r
              ))}\r
            </div>\r
          </section>\r
\r
          {/* UI Preview */}\r
          <section className="space-y-4">\r
            <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">\r
              <Layout size={14} /> UI Mockup Preview\r
            </h4>\r
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">\r
              {/* Light Preview */}\r
              <div className="bg-slate-50 rounded-[32px] p-8 border border-slate-100 space-y-4 shadow-inner">\r
                <div className="flex items-center gap-3">\r
                  <div className="w-8 h-8 rounded-full" style={{ backgroundColor: baseColor }} />\r
                  <div className="h-2 w-24 rounded-full bg-slate-200" />\r
                </div>\r
                <h5 className="text-xl font-bold text-slate-900">Heading Text</h5>\r
                <p className="text-sm text-slate-600 leading-relaxed">\r
                  Prueba de cómo se ve tu color sobre fondo claro. Ideal para interfaces limpias.\r
                </p>\r
                <button \r
                  className="px-6 py-2.5 rounded-xl text-white text-xs font-bold shadow-lg transition-opacity hover:opacity-90"\r
                  style={{ backgroundColor: baseColor }}\r
                >\r
                  Botón Principal\r
                </button>\r
              </div>\r
\r
              {/* Dark Preview */}\r
              <div className="bg-slate-900 rounded-[32px] p-8 space-y-4 shadow-2xl">\r
                <div className="flex items-center gap-3">\r
                  <div className="w-8 h-8 rounded-full" style={{ backgroundColor: baseColor }} />\r
                  <div className="h-2 w-24 rounded-full bg-slate-700" />\r
                </div>\r
                <h5 className="text-xl font-bold text-white">Dark Mode</h5>\r
                <p className="text-sm text-slate-400 leading-relaxed">\r
                  ¿Es legible? El contraste es clave para el modo oscuro en tus aplicaciones.\r
                </p>\r
                <div className="flex gap-2">\r
                  <div className="h-1 flex-1 rounded-full" style={{ backgroundColor: baseColor, opacity: 0.2 }} />\r
                  <div className="h-1 flex-1 rounded-full" style={{ backgroundColor: baseColor, opacity: 0.5 }} />\r
                  <div className="h-1 flex-1 rounded-full" style={{ backgroundColor: baseColor }} />\r
                </div>\r
              </div>\r
            </div>\r
          </section>\r
        </div>\r
\r
        {/* Info Sidebar */}\r
        <div className="w-80 bg-slate-50 border-l border-slate-100 p-8 hidden lg:block overflow-y-auto">\r
          <div className="space-y-8">\r
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">\r
              <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">\r
                <Droplets size={14} className="text-indigo-500" /> Datos Técnicos\r
              </h4>\r
              <div className="space-y-4 text-sm">\r
                <div className="flex justify-between">\r
                  <span className="text-slate-400">HEX:</span>\r
                  <span className="font-mono font-bold text-slate-700 uppercase">{baseColor}</span>\r
                </div>\r
                <div className="flex justify-between">\r
                  <span className="text-slate-400">RGB:</span>\r
                  <span className="font-mono font-bold text-slate-700">\r
                    {hexToRgb(baseColor).r}, {hexToRgb(baseColor).g}, {hexToRgb(baseColor).b}\r
                  </span>\r
                </div>\r
              </div>\r
            </div>\r
\r
            <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100">\r
              <p className="text-[11px] text-indigo-700 leading-relaxed font-medium">\r
                <Info size={14} className="inline mr-1 mb-1" />\r
                Haz clic en cualquier color de la escala para copiar su código Hex al portapapeles automáticamente.\r
              </p>\r
            </div>\r
          </div>\r
        </div>\r
      </div>\r
    </div>\r
  );\r
};\r
\r
export default ColorLab;`;export{e as default};