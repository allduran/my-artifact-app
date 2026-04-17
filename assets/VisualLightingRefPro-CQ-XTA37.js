var e=`import React, { useState } from 'react';\r
import { Sun, RotateCcw, MonitorPlay, Zap, Palette, Circle } from 'lucide-react';\r
\r
const VisualLightingRefPro = () => {\r
  const [sphereColor, setSphereColor] = useState('#555555'); \r
  const [mainColor, setMainColor] = useState('#f8dfb1'); \r
  const [mainIntensity, setMainIntensity] = useState(80);\r
  const [mainAngle, setMainAngle] = useState(45); \r
\r
  const [floorColor, setFloorColor] = useState('#e01a1a'); \r
  const [rimIntensity, setRimIntensity] = useState(70);\r
  const [rimLightOn, setRimLightOn] = useState(true);\r
\r
  // --- Lógica de Ángulos Opuestos ---\r
  // La luz principal viene de mainAngle.\r
  // El rebote (bounce) viene del lado contrario: (angle + 180).\r
  const bounceAngle = (mainAngle + 180) % 360;\r
\r
  const sphereStyle = {\r
    backgroundColor: sphereColor,\r
    backgroundImage: \`\r
      /* 1. KEY LIGHT: Luz principal direccional */\r
      linear-gradient(\${mainAngle + 180}deg, \${mainColor}\${Math.round(mainIntensity * 2.5).toString(16).padStart(2, '0')} 0%, transparent 60%),\r
      \r
      /* 2. BOUNCE LIGHT: Ahora es LINEAL y OPUESTO a la luz principal */\r
      \${rimLightOn ? \`linear-gradient(\${mainAngle}deg, \${floorColor}\${Math.round(rimIntensity * 1.8).toString(16).padStart(2, '0')} 0%, transparent 40%)\` : 'none'},\r
      \r
      /* 3. AMBIENT OCCLUSION: Sombra base para dar volumen */\r
      radial-gradient(circle at center, transparent 40%, rgba(0,0,0,0.5) 100%)\r
    \`,\r
    boxShadow: \`\r
      inset 0 10px 20px rgba(255,255,255,0.05), \r
      inset 0 -15px 30px rgba(0,0,0,0.3)\r
    \`,\r
  };\r
\r
  return (\r
    <div className="w-full h-full bg-slate-50 flex flex-col md:flex-row rounded-[2rem] border border-slate-200 overflow-hidden shadow-sm font-sans">\r
      \r
      {/* VISUALIZADOR */}\r
      <div className="flex-[1.2] p-10 bg-white flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-slate-100 relative">\r
        <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-20" />\r
        \r
        <div className="flex items-center gap-3 self-start mb-10 p-2 bg-indigo-50 border border-indigo-100 rounded-2xl relative z-10">\r
          <Zap size={20} className="text-indigo-600" />\r
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-800">Physically Based Ref v5</span>\r
        </div>\r
\r
        <div className="relative flex flex-col items-center">\r
          {/* Esfera con Rebote Direccional */}\r
          <div \r
            style={sphereStyle} \r
            className="w-64 h-64 rounded-full border border-black/5 shadow-2xl transition-all duration-300"\r
          />\r
          \r
          {/* Suelo y Sombra de contacto */}\r
          <div className="mt-6 flex flex-col items-center">\r
             <div className="w-32 h-2 bg-black/20 rounded-full blur-sm" />\r
             <div style={{ backgroundColor: floorColor }} className="w-56 h-1 mt-4 rounded-full opacity-40 blur-[1px]" />\r
          </div>\r
        </div>\r
      </div>\r
\r
      {/* CONTROLES */}\r
      <div className="flex-1 p-10 bg-white overflow-y-auto">\r
        <h2 className="text-xl font-black text-slate-800 mb-8 uppercase tracking-tighter">Estudio de Rebote</h2>\r
        \r
        <div className="space-y-8">\r
          {/* Selector de Color Esfera */}\r
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between">\r
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Color Objeto</span>\r
            <input type="color" value={sphereColor} onChange={(e) => setSphereColor(e.target.value)} className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-none"/>\r
          </div>\r
\r
          {/* Key Light */}\r
          <div className="space-y-4">\r
            <div className="flex items-center justify-between">\r
              <h3 className="text-[11px] font-black uppercase tracking-widest text-slate-400">Key Light</h3>\r
              <input type="color" value={mainColor} onChange={(e) => setMainColor(e.target.value)} className="w-6 h-6 rounded-full cursor-pointer bg-transparent border-none"/>\r
            </div>\r
            <input type="range" min="0" max="360" value={mainAngle} onChange={(e) => setMainAngle(Number(e.target.value))} className="w-full h-1.5 bg-slate-200 rounded-full appearance-none accent-indigo-600"/>\r
            <div className="text-[9px] font-bold text-slate-400 text-right uppercase tracking-tighter">Ángulo: {mainAngle}°</div>\r
          </div>\r
\r
          {/* Floor / Bounce */}\r
          <div className="space-y-4 pt-4 border-t border-slate-100">\r
            <div className="flex items-center justify-between">\r
              <h3 className="text-[11px] font-black uppercase tracking-widest text-slate-400">Color Suelo (Bounce)</h3>\r
              <input type="color" value={floorColor} onChange={(e) => setFloorColor(e.target.value)} className="w-6 h-6 rounded-full cursor-pointer bg-transparent border-none"/>\r
            </div>\r
            <div className="flex items-center gap-4">\r
              <input type="range" min="0" max="100" value={rimIntensity} onChange={(e) => setRimIntensity(Number(e.target.value))} className="flex-1 h-1.5 bg-slate-200 rounded-full appearance-none accent-rose-500"/>\r
              <button onClick={() => setRimLightOn(!rimLightOn)} className={\`w-10 h-5 rounded-full transition-all \${rimLightOn ? 'bg-emerald-500' : 'bg-slate-300'}\`}>\r
                <div className={\`w-3 h-3 bg-white rounded-full transition-all mx-1 \${rimLightOn ? 'translate-x-5' : 'translate-x-0'}\`} />\r
              </button>\r
            </div>\r
          </div>\r
\r
          <div className="mt-10 p-5 bg-indigo-900 rounded-3xl text-[11px] text-indigo-200 leading-relaxed italic">\r
            "Fíjate cómo el rebote se desplaza al lado oscuro. Si la luz principal viene desde arriba a la derecha, el suelo refleja el color hacia la base inferior izquierda de la esfera."\r
          </div>\r
        </div>\r
      </div>\r
    </div>\r
  );\r
};\r
\r
export default VisualLightingRefPro;`;export{e as default};