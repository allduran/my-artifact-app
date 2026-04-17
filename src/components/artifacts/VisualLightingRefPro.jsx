import React, { useState } from 'react';
import { Sun, RotateCcw, MonitorPlay, Zap, Palette, Circle } from 'lucide-react';

const VisualLightingRefPro = () => {
  const [sphereColor, setSphereColor] = useState('#555555'); 
  const [mainColor, setMainColor] = useState('#f8dfb1'); 
  const [mainIntensity, setMainIntensity] = useState(80);
  const [mainAngle, setMainAngle] = useState(45); 

  const [floorColor, setFloorColor] = useState('#e01a1a'); 
  const [rimIntensity, setRimIntensity] = useState(70);
  const [rimLightOn, setRimLightOn] = useState(true);

  // --- Lógica de Ángulos Opuestos ---
  // La luz principal viene de mainAngle.
  // El rebote (bounce) viene del lado contrario: (angle + 180).
  const bounceAngle = (mainAngle + 180) % 360;

  const sphereStyle = {
    backgroundColor: sphereColor,
    backgroundImage: `
      /* 1. KEY LIGHT: Luz principal direccional */
      linear-gradient(${mainAngle + 180}deg, ${mainColor}${Math.round(mainIntensity * 2.5).toString(16).padStart(2, '0')} 0%, transparent 60%),
      
      /* 2. BOUNCE LIGHT: Ahora es LINEAL y OPUESTO a la luz principal */
      ${rimLightOn ? `linear-gradient(${mainAngle}deg, ${floorColor}${Math.round(rimIntensity * 1.8).toString(16).padStart(2, '0')} 0%, transparent 40%)` : 'none'},
      
      /* 3. AMBIENT OCCLUSION: Sombra base para dar volumen */
      radial-gradient(circle at center, transparent 40%, rgba(0,0,0,0.5) 100%)
    `,
    boxShadow: `
      inset 0 10px 20px rgba(255,255,255,0.05), 
      inset 0 -15px 30px rgba(0,0,0,0.3)
    `,
  };

  return (
    <div className="w-full h-full bg-slate-50 flex flex-col md:flex-row rounded-[2rem] border border-slate-200 overflow-hidden shadow-sm font-sans">
      
      {/* VISUALIZADOR */}
      <div className="flex-[1.2] p-10 bg-white flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-slate-100 relative">
        <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-20" />
        
        <div className="flex items-center gap-3 self-start mb-10 p-2 bg-indigo-50 border border-indigo-100 rounded-2xl relative z-10">
          <Zap size={20} className="text-indigo-600" />
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-800">Physically Based Ref v5</span>
        </div>

        <div className="relative flex flex-col items-center">
          {/* Esfera con Rebote Direccional */}
          <div 
            style={sphereStyle} 
            className="w-64 h-64 rounded-full border border-black/5 shadow-2xl transition-all duration-300"
          />
          
          {/* Suelo y Sombra de contacto */}
          <div className="mt-6 flex flex-col items-center">
             <div className="w-32 h-2 bg-black/20 rounded-full blur-sm" />
             <div style={{ backgroundColor: floorColor }} className="w-56 h-1 mt-4 rounded-full opacity-40 blur-[1px]" />
          </div>
        </div>
      </div>

      {/* CONTROLES */}
      <div className="flex-1 p-10 bg-white overflow-y-auto">
        <h2 className="text-xl font-black text-slate-800 mb-8 uppercase tracking-tighter">Estudio de Rebote</h2>
        
        <div className="space-y-8">
          {/* Selector de Color Esfera */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Color Objeto</span>
            <input type="color" value={sphereColor} onChange={(e) => setSphereColor(e.target.value)} className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-none"/>
          </div>

          {/* Key Light */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-[11px] font-black uppercase tracking-widest text-slate-400">Key Light</h3>
              <input type="color" value={mainColor} onChange={(e) => setMainColor(e.target.value)} className="w-6 h-6 rounded-full cursor-pointer bg-transparent border-none"/>
            </div>
            <input type="range" min="0" max="360" value={mainAngle} onChange={(e) => setMainAngle(Number(e.target.value))} className="w-full h-1.5 bg-slate-200 rounded-full appearance-none accent-indigo-600"/>
            <div className="text-[9px] font-bold text-slate-400 text-right uppercase tracking-tighter">Ángulo: {mainAngle}°</div>
          </div>

          {/* Floor / Bounce */}
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <div className="flex items-center justify-between">
              <h3 className="text-[11px] font-black uppercase tracking-widest text-slate-400">Color Suelo (Bounce)</h3>
              <input type="color" value={floorColor} onChange={(e) => setFloorColor(e.target.value)} className="w-6 h-6 rounded-full cursor-pointer bg-transparent border-none"/>
            </div>
            <div className="flex items-center gap-4">
              <input type="range" min="0" max="100" value={rimIntensity} onChange={(e) => setRimIntensity(Number(e.target.value))} className="flex-1 h-1.5 bg-slate-200 rounded-full appearance-none accent-rose-500"/>
              <button onClick={() => setRimLightOn(!rimLightOn)} className={`w-10 h-5 rounded-full transition-all ${rimLightOn ? 'bg-emerald-500' : 'bg-slate-300'}`}>
                <div className={`w-3 h-3 bg-white rounded-full transition-all mx-1 ${rimLightOn ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
            </div>
          </div>

          <div className="mt-10 p-5 bg-indigo-900 rounded-3xl text-[11px] text-indigo-200 leading-relaxed italic">
            "Fíjate cómo el rebote se desplaza al lado oscuro. Si la luz principal viene desde arriba a la derecha, el suelo refleja el color hacia la base inferior izquierda de la esfera."
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisualLightingRefPro;