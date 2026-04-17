import React, { useState } from 'react';
import { 
  Search, Move, RotateCw, Maximize, Save, Play, 
  Gamepad2, Box, Layers, Monitor, Scissors, 
  MousePointer2, Video, Zap, Clipboard, CodeXml, CornerDownRight, Focus, PlusCircle
} from 'lucide-react';

const UnityCheatsheet = () => {
  const [filter, setFilter] = useState('');

  const shortcuts = [
    // Herramientas de Transformación (Esenciales)
    { cat: "Herramientas", key: "Q", desc: "Mano (Pan)", icon: <MousePointer2 size={14} /> },
    { cat: "Herramientas", key: "W", desc: "Mover objeto", icon: <Move size={14} /> },
    { cat: "Herramientas", key: "E", desc: "Rotar objeto", icon: <RotateCw size={14} /> },
    { cat: "Herramientas", key: "R", desc: "Escalar objeto", icon: <Maximize size={14} /> },
    { cat: "Herramientas", key: "T", desc: "Rect Tool (UI/2D)", icon: <Box size={14} /> },
    { cat: "Herramientas", key: "Y", desc: "Herramienta Transformación Universal (Multi)", icon: <Zap size={14} /> },
    { cat: "Herramientas", key: "V (Hold)", desc: "Vertex Snapping (Ajuste vértices)", icon: <Zap size={14} /> },
    { cat: "Herramientas", key: "Z / Shift + Z", desc: "Alternar Pivot/Center (Eje / Centro)", icon: <Zap size={14} /> },
    { cat: "Herramientas", key: "X / Shift + X", desc: "Alternar Local/Global (Espacio)", icon: <Zap size={14} /> },

    // Navegación de Escena y Cámara
    { cat: "Navegación", key: "F", desc: "Enfocar selección (Focus)", icon: <Focus size={14} /> },
    { cat: "Navegación", key: "Shift + F", desc: "Seguir objeto seleccionado (Lock Focus)", icon: <Focus size={14} /> },
    { cat: "Navegación", key: "Alt + Clic Izq", desc: "Orbitar cámara (Alrededor)", icon: <RotateCw size={14} /> },
    { cat: "Navegación", key: "Alt + Clic Der", desc: "Zoom de cámara (Suave)", icon: <Search size={14} /> },
    { cat: "Navegación", key: "Alt + Clic Medio", desc: "Panorámica Cámara Scene", icon: <MousePointer2 size={14} /> },
    { cat: "Navegación", key: "Clic Der + WASD", desc: "Vuelo modo FPS (Scene View)", icon: <Gamepad2 size={14} /> },
    { cat: "Navegación", key: "Q / E (Vuelo)", desc: "Bajar / Subir cámara (Modo Vuelo)", icon: <Gamepad2 size={14} /> },

    // Edición y Objetos (Hierarchy & Project)
    { cat: "Edición", key: "Ctrl + D", desc: "Duplicar seleccionado", icon: <Layers size={14} /> },
    { cat: "Edición", key: "Ctrl + C", desc: "Copiar seleccionado", icon: <Clipboard size={14} /> },
    { cat: "Edición", key: "Ctrl + V", desc: "Pegar seleccionado", icon: <Clipboard size={14} /> },
    { cat: "Edición", key: "Ctrl + X", desc: "Cortar seleccionado", icon: <Scissors size={14} /> },
    { cat: "Edición", key: "F2", desc: "Renombrar objeto seleccionado", icon: <Layers size={14} /> },
    { cat: "Edición", key: "Del", desc: "Eliminar seleccionado", icon: <Scissors size={14} /> },
    { cat: "Edición", key: "Ctrl + Shift + N", desc: "Crear Empty GameObject (Padre)", icon: <PlusCircle size={14} /> },
    { cat: "Edición", key: "Ctrl + Alt + N", desc: "Crear Empty GameObject (Hijo)", icon: <PlusCircle size={14} /> },
    { cat: "Edición", key: "P", desc: "Alternar visibilidad objeto (Unity 6+)", icon: <Zap size={14} /> },

    // Ventanas (Editor Layout)
    { cat: "Ventanas", key: "Ctrl + 1", desc: "Abrir Scene View", icon: <Monitor size={14} /> },
    { cat: "Ventanas", key: "Ctrl + 2", desc: "Abrir Game View", icon: <Monitor size={14} /> },
    { cat: "Ventanas", key: "Ctrl + 3", desc: "Abrir Inspector Window", icon: <Monitor size={14} /> },
    { cat: "Ventanas", key: "Ctrl + 4", desc: "Abrir Hierarchy Window", icon: <Monitor size={14} /> },
    { cat: "Ventanas", key: "Ctrl + 5", desc: "Abrir Project Window", icon: <Monitor size={14} /> },
    { cat: "Ventanas", key: "Ctrl + 6", desc: "Abrir Animation Window", icon: <Monitor size={14} /> },
    { cat: "Ventanas", key: "Ctrl + 7", desc: "Abrir Profiler Window", icon: <Monitor size={14} /> },
    { cat: "Ventanas", key: "Ctrl + Shift + C", desc: "Abrir Consola Window", icon: <Monitor size={14} /> },
    { cat: "Ventanas", key: "Ctrl + Shift + P", desc: "Package Manager", icon: <Monitor size={14} /> },

    // Playback y Ejecución
    { cat: "Play Mode", key: "Ctrl + P", desc: "Alternar Play / Stop (Entrar modo juego)", icon: <Play size={14} /> },
    { cat: "Play Mode", key: "Ctrl + Shift + P", desc: "Pausar / Continuar juego", icon: <Play size={14} /> },
    { cat: "Play Mode", key: "Ctrl + Alt + P", desc: "Avanzar un frame (Step)", icon: <Play size={14} /> },
    { cat: "Play Mode", key: "Ctrl + B", desc: "Build & Run Proyecto", icon: <Monitor size={14} /> },

    // Edición de Código (Integración IDE)
    { cat: "Edición Código", key: "Ctrl + Alt + R", desc: "Refactorizar seleccionado (External IDE)", icon: <CodeXml size={14} /> },
    { cat: "Edición Código", key: "Alt + G", desc: "Ir a definición (Go to definition)", icon: <CornerDownRight size={14} /> },
  ];

  const filtered = shortcuts.filter(s => 
    s.desc.toLowerCase().includes(filter.toLowerCase()) || 
    s.cat.toLowerCase().includes(filter.toLowerCase()) ||
    s.key.toLowerCase().includes(filter.toLowerCase())
  );

  const categories = [...new Set(shortcuts.map(s => s.cat))];

  return (
    <div className="flex flex-col h-full space-y-8 font-sans text-slate-900 bg-white p-6 md:p-8">
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h3 className="text-3xl font-black text-slate-950 tracking-tighter flex items-center gap-3">
            <span className="bg-black text-white px-2 py-0.5 rounded-lg font-mono italic text-sm shadow-md">UNITY 6.3</span>
            Master shortcuts
          </h3>
          <p className="text-slate-500 text-base mt-1">Guía rápida y completa para potenciar tu productividad</p>
        </div>
        <div className="relative">
          <Search className="absolute left-4 top-3.5 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Busca por tecla (ej: Ctrl), acción (ej: Play)..." 
            className="pl-12 pr-6 py-3.5 border border-slate-200 rounded-3xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all w-full md:w-[450px] shadow-sm bg-white"
            onChange={(e) => setFilter(e.target.value)}
          />
        </div>
      </div>

      {/* Shortcuts List grouped by Category */}
      <div className="flex-1 overflow-y-auto pr-3 space-y-10">
        {categories.map(category => {
          const catShortcuts = filtered.filter(s => s.cat === category);
          if (catShortcuts.length === 0) return null;

          return (
            <div key={category} className="space-y-4">
              <h4 className="text-xs font-black text-indigo-600 uppercase tracking-widest border-b border-indigo-100 pb-2.5 px-1 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                {category}
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {catShortcuts.map((s, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-slate-50/70 border border-slate-100 rounded-2xl hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-500/5 transition-all group hover:-translate-y-1">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-white rounded-xl text-slate-400 group-hover:text-indigo-500 group-hover:bg-indigo-50 transition-colors shadow-inner">
                        {s.icon}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-800 leading-tight">{s.desc}</p>
                      </div>
                    </div>
                    <kbd className="px-3 py-2 bg-white text-slate-600 rounded-xl font-mono text-[10px] font-black border border-slate-200 shadow-sm whitespace-nowrap ml-4">
                      {s.key}
                    </kbd>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
        
        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 text-slate-400">
            <Search size={50} className="mb-5 opacity-20" />
            <p className="italic text-base">No hay coincidencias para tu búsqueda...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default UnityCheatsheet;