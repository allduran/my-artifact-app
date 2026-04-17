import React, { useState } from 'react';
import { 
  Search, Move, RotateCw, Maximize, MousePointer2, 
  Box, Layers, Monitor, Scissors, Video, Zap, 
  BoxSelect, Scaling, Orbit, Cuboid, Magnet, 
  Eye, PenTool, Ghost, PlusCircle, Workflow
} from 'lucide-react';

const BlenderCheatsheet = () => {
  const [filter, setFilter] = useState('');

  const shortcuts = [
    // Transformación Básica
    { cat: "Transformación", key: "G", desc: "Grab / Mover", icon: <Move size={14} /> },
    { cat: "Transformación", key: "R", desc: "Rotar", icon: <RotateCw size={14} /> },
    { cat: "Transformación", key: "S", desc: "Escalar", icon: <Scaling size={14} /> },
    { cat: "Transformación", key: "G + G", desc: "Vertex/Edge Slide (Deslizar)", icon: <Zap size={14} /> },
    { cat: "Transformación", key: "Alt + G/R/S", desc: "Resetear Transformación", icon: <Zap size={14} /> },
    { cat: "Transformación", key: "Ctrl + A", desc: "Aplicar Transformación (Menu)", icon: <PlusCircle size={14} /> },

    // Navegación 3D (Blender 5.0 Optimized)
    { cat: "Navegación", key: "MMB", desc: "Orbitar Vista", icon: <Orbit size={14} /> },
    { cat: "Navegación", key: "Shift + MMB", desc: "Panorámica (Desplazar)", icon: <Move size={14} /> },
    { cat: "Navegación", key: "Ctrl + MMB", desc: "Zoom Fluido", icon: <Search size={14} /> },
    { cat: "Navegación", key: "Numpad .", desc: "Enfocar Selección (Frame Selected)", icon: <Video size={14} /> },
    { cat: "Navegación", key: "~ (Tilde)", desc: "Pie Menu de Vistas rápidas", icon: <Monitor size={14} /> },
    { cat: "Navegación", key: "Shift + ~", desc: "Modo Vuelo / Walk Navigation", icon: <Video size={14} /> },

    // Modo Edición (Modelado)
    { cat: "Modo Edición", key: "Tab", desc: "Alternar Object / Edit Mode", icon: <Box size={14} /> },
    { cat: "Modo Edición", key: "1 / 2 / 3", desc: "Vértices / Aristas / Caras", icon: <BoxSelect size={14} /> },
    { cat: "Modo Edición", key: "E", desc: "Extruir", icon: <PenTool size={14} /> },
    { cat: "Modo Edición", key: "I", desc: "Inset (Insertar cara)", icon: <PenTool size={14} /> },
    { cat: "Modo Edición", key: "Ctrl + B", desc: "Bevel (Biselar)", icon: <Scissors size={14} /> },
    { cat: "Modo Edición", key: "Ctrl + R", desc: "Loop Cut (Corte bucle)", icon: <Scissors size={14} /> },
    { cat: "Modo Edición", key: "K", desc: "Knife Tool (Cuchillo)", icon: <Scissors size={14} /> },
    { cat: "Modo Edición", key: "Alt + Z", desc: "Alternar modo Rayos X", icon: <Ghost size={14} /> },

    // Blender 5.0 Especiales (Geometry Nodes & Workflow)
    { cat: "Workflow 5.0", key: "Shift + A", desc: "Añadir Objeto / Nodo", icon: <PlusCircle size={14} /> },
    { cat: "Workflow 5.0", key: "F3", desc: "Búsqueda Global de Comandos", icon: <Search size={14} /> },
    { cat: "Workflow 5.0", key: "Ctrl + J", desc: "Unir Objetos (Join)", icon: <Workflow size={14} /> },
    { cat: "Workflow 5.0", key: "M", desc: "Mover a Nueva Colección", icon: <Layers size={14} /> },
    { cat: "Workflow 5.0", key: "Ctrl + H", desc: "Menu de Hooks / Asset Browser", icon: <Layers size={14} /> },
    { cat: "Workflow 5.0", key: "Alt + Clic", desc: "Seleccionar Bucle / Loop", icon: <BoxSelect size={14} /> },
    { cat: "Workflow 5.0", key: "Ctrl + Space", desc: "Maximizar Área de Trabajo", icon: <Monitor size={14} /> },
  ];

  const filtered = shortcuts.filter(s => 
    s.desc.toLowerCase().includes(filter.toLowerCase()) || 
    s.cat.toLowerCase().includes(filter.toLowerCase()) ||
    s.key.toLowerCase().includes(filter.toLowerCase())
  );

  const categories = [...new Set(shortcuts.map(s => s.cat))];

  return (
    <div className="flex flex-col h-full bg-white font-sans overflow-hidden">
      {/* Header Fijo */}
      <div className="p-8 pb-4 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-[#EA7619] rounded-2xl flex items-center justify-center text-white shadow-xl shadow-orange-200">
              <Cuboid size={32} strokeWidth={2.5} />
            </div>
            <div>
              <h3 className="text-3xl font-black text-slate-950 tracking-tighter">
                BLENDER <span className="text-[#EA7619] italic font-mono">5.0</span>
              </h3>
              <p className="text-slate-500 font-medium">Next-Gen Modeling Shortcuts</p>
            </div>
          </div>
          <div className="relative">
            <Search className="absolute left-4 top-3.5 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Buscar shortcut de Blender..." 
              className="pl-12 pr-6 py-4 border border-slate-200 rounded-3xl text-sm focus:outline-none focus:ring-2 focus:ring-[#EA7619] transition-all w-full md:w-[400px] shadow-sm bg-slate-50/50"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Lista con Scroll */}
      <div className="flex-1 overflow-y-auto px-8 pb-8 space-y-10">
        {categories.map(category => {
          const catShortcuts = filtered.filter(s => s.cat === category);
          if (catShortcuts.length === 0) return null;

          return (
            <div key={category} className="space-y-5">
              <h4 className="text-[10px] font-black text-[#EA7619] uppercase tracking-[0.3em] border-l-4 border-[#EA7619] pl-4 py-1">
                {category}
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {catShortcuts.map((s, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-3xl hover:border-orange-200 hover:shadow-xl hover:shadow-orange-500/5 transition-all group">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-white rounded-2xl text-slate-400 group-hover:text-[#EA7619] transition-colors shadow-sm">
                        {s.icon}
                      </div>
                      <p className="text-[13px] font-bold text-slate-700 leading-tight">{s.desc}</p>
                    </div>
                    <kbd className="px-3 py-1.5 bg-slate-900 text-orange-100 rounded-xl font-mono text-[10px] font-black border-b-2 border-orange-700 shadow-md">
                      {s.key}
                    </kbd>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BlenderCheatsheet;