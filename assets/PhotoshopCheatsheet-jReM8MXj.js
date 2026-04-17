var e=`import React, { useState } from 'react';\r
import { Search, Move, Layers, Scissors, Monitor, Zap, PenTool, Type, Wand2, Brush, Eraser, Stamp, Crop, Image, Maximize2, FlipHorizontal, Combine, Copy, PlusCircle } from 'lucide-react';\r
\r
const PhotoshopCheatsheet = () => {\r
  const [filter, setFilter] = useState('');\r
\r
  const shortcuts = [\r
    { cat: "Herramientas", key: "V", desc: "Mover", icon: <Move size={14} /> },\r
    { cat: "Herramientas", key: "L", desc: "Lazo", icon: <PenTool size={14} /> },\r
    { cat: "Herramientas", key: "W", desc: "Varita / Selección rápida", icon: <Wand2 size={14} /> },\r
    { cat: "Herramientas", key: "B", desc: "Pincel", icon: <Brush size={14} /> },\r
    { cat: "Capas", key: "Ctrl + J", desc: "Duplicar Capa", icon: <Copy size={14} /> },\r
    { cat: "Capas", key: "Ctrl + G", desc: "Agrupar Capas", icon: <Layers size={14} /> },\r
    { cat: "Ajustes", key: "Ctrl + T", desc: "Transformación Libre", icon: <Maximize2 size={14} /> },\r
    { cat: "Ajustes", key: "Ctrl + L", desc: "Niveles", icon: <Zap size={14} /> },\r
    { cat: "Navegación", key: "Ctrl + 0", desc: "Encajar en pantalla", icon: <Monitor size={14} /> },\r
  ];\r
\r
  const filtered = shortcuts.filter(s => \r
    s.desc.toLowerCase().includes(filter.toLowerCase()) || \r
    s.key.toLowerCase().includes(filter.toLowerCase())\r
  );\r
\r
  const categories = [...new Set(shortcuts.map(s => s.cat))];\r
\r
  return (\r
    <div className="flex flex-col h-full bg-white font-sans overflow-hidden">\r
      <div className="p-8 pb-4">\r
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">\r
          <div className="flex items-center gap-4">\r
            <div className="w-14 h-14 bg-[#31A8FF] rounded-2xl flex items-center justify-center text-white shadow-xl shadow-blue-200 font-black text-2xl">Ps</div>\r
            <div>\r
              <h3 className="text-3xl font-black text-slate-950 tracking-tighter uppercase">Photoshop <span className="text-[#31A8FF] font-mono">2026</span></h3>\r
              <p className="text-slate-500 font-medium">Digital Imaging Master Shortcuts</p>\r
            </div>\r
          </div>\r
          <div className="relative">\r
            <Search className="absolute left-4 top-3.5 text-slate-400" size={20} />\r
            <input \r
              type="text" \r
              placeholder="Buscar..." \r
              className="pl-12 pr-6 py-4 border border-slate-200 rounded-3xl text-sm focus:outline-none focus:ring-2 focus:ring-[#31A8FF] w-full md:w-[400px] bg-slate-50/50"\r
              onChange={(e) => setFilter(e.target.value)}\r
            />\r
          </div>\r
        </div>\r
      </div>\r
      <div className="flex-1 overflow-y-auto px-8 pb-8 space-y-10">\r
        {categories.map(category => (\r
          <div key={category} className="space-y-5">\r
            <h4 className="text-[10px] font-black text-[#31A8FF] uppercase tracking-[0.3em] border-l-4 border-[#31A8FF] pl-4 py-1">{category}</h4>\r
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">\r
              {filtered.filter(s => s.cat === category).map((s, i) => (\r
                <div key={i} className="flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-3xl hover:border-blue-200 transition-all group">\r
                  <div className="flex items-center gap-4">\r
                    <div className="p-3 bg-white rounded-2xl text-slate-400 group-hover:text-[#31A8FF] shadow-sm">{s.icon}</div>\r
                    <p className="text-[13px] font-bold text-slate-700">{s.desc}</p>\r
                  </div>\r
                  <kbd className="px-3 py-1.5 bg-slate-900 text-blue-100 rounded-xl font-mono text-[10px] font-black border-b-2 border-blue-600">{s.key}</kbd>\r
                </div>\r
              ))}\r
            </div>\r
          </div>\r
        ))}\r
      </div>\r
    </div>\r
  );\r
};\r
\r
export default PhotoshopCheatsheet;`;export{e as default};