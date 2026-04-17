import React, { useState } from 'react';
import { Search, Move, Layers, Scissors, Monitor, Zap, PenTool, Type, Wand2, Brush, Eraser, Stamp, Crop, Image, Maximize2, FlipHorizontal, Combine, Copy, PlusCircle } from 'lucide-react';

const PhotoshopCheatsheet = () => {
  const [filter, setFilter] = useState('');

  const shortcuts = [
    { cat: "Herramientas", key: "V", desc: "Mover", icon: <Move size={14} /> },
    { cat: "Herramientas", key: "L", desc: "Lazo", icon: <PenTool size={14} /> },
    { cat: "Herramientas", key: "W", desc: "Varita / Selección rápida", icon: <Wand2 size={14} /> },
    { cat: "Herramientas", key: "B", desc: "Pincel", icon: <Brush size={14} /> },
    { cat: "Capas", key: "Ctrl + J", desc: "Duplicar Capa", icon: <Copy size={14} /> },
    { cat: "Capas", key: "Ctrl + G", desc: "Agrupar Capas", icon: <Layers size={14} /> },
    { cat: "Ajustes", key: "Ctrl + T", desc: "Transformación Libre", icon: <Maximize2 size={14} /> },
    { cat: "Ajustes", key: "Ctrl + L", desc: "Niveles", icon: <Zap size={14} /> },
    { cat: "Navegación", key: "Ctrl + 0", desc: "Encajar en pantalla", icon: <Monitor size={14} /> },
  ];

  const filtered = shortcuts.filter(s => 
    s.desc.toLowerCase().includes(filter.toLowerCase()) || 
    s.key.toLowerCase().includes(filter.toLowerCase())
  );

  const categories = [...new Set(shortcuts.map(s => s.cat))];

  return (
    <div className="flex flex-col h-full bg-white font-sans overflow-hidden">
      <div className="p-8 pb-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-[#31A8FF] rounded-2xl flex items-center justify-center text-white shadow-xl shadow-blue-200 font-black text-2xl">Ps</div>
            <div>
              <h3 className="text-3xl font-black text-slate-950 tracking-tighter uppercase">Photoshop <span className="text-[#31A8FF] font-mono">2026</span></h3>
              <p className="text-slate-500 font-medium">Digital Imaging Master Shortcuts</p>
            </div>
          </div>
          <div className="relative">
            <Search className="absolute left-4 top-3.5 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Buscar..." 
              className="pl-12 pr-6 py-4 border border-slate-200 rounded-3xl text-sm focus:outline-none focus:ring-2 focus:ring-[#31A8FF] w-full md:w-[400px] bg-slate-50/50"
              onChange={(e) => setFilter(e.target.value)}
            />
          </div>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-8 pb-8 space-y-10">
        {categories.map(category => (
          <div key={category} className="space-y-5">
            <h4 className="text-[10px] font-black text-[#31A8FF] uppercase tracking-[0.3em] border-l-4 border-[#31A8FF] pl-4 py-1">{category}</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.filter(s => s.cat === category).map((s, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-3xl hover:border-blue-200 transition-all group">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-white rounded-2xl text-slate-400 group-hover:text-[#31A8FF] shadow-sm">{s.icon}</div>
                    <p className="text-[13px] font-bold text-slate-700">{s.desc}</p>
                  </div>
                  <kbd className="px-3 py-1.5 bg-slate-900 text-blue-100 rounded-xl font-mono text-[10px] font-black border-b-2 border-blue-600">{s.key}</kbd>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PhotoshopCheatsheet;