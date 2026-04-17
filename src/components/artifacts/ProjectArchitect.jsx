import React, { useState } from 'react';
import { 
  Folder, FolderOpen, FileCode, FileJson, Image, 
  Box, Music, Terminal, ChevronRight, ChevronDown, 
  Info, LayoutGrid, HardDrive, Share2
} from 'lucide-react';

const ProjectArchitect = () => {
  const [activeProject, setActiveProject] = useState('unity');
  const [expandedFolders, setExpandedFolders] = useState(['Assets', 'src']);

  const projectTemplates = {
    unity: {
      name: "Unity Game Project",
      color: "indigo",
      root: "Assets",
      structure: [
        { name: "_Project", type: "folder", desc: "Contenido principal del juego", children: [
          { name: "Scenes", type: "folder", desc: "Niveles y pantallas (.unity)" },
          { name: "Scripts", type: "folder", desc: "Código C# organizado por sistemas" },
          { name: "Prefabs", type: "folder", desc: "Objetos reutilizables configurados" },
        ]},
        { name: "Art", type: "folder", desc: "Assets visuales", children: [
          { name: "Models", type: "folder", desc: "FBX y mallas de Blender" },
          { name: "Textures", type: "folder", desc: "Mapas de bits y texturas" },
          { name: "Materials", type: "folder", desc: "Configuraciones de Shaders" },
        ]},
        { name: "Audio", type: "folder", desc: "Música y efectos", children: [
          { name: "Music", type: "folder", desc: "Temas de fondo" },
          { name: "SFX", type: "folder", desc: "Efectos de sonido cortos" },
        ]},
        { name: "Plugins", type: "folder", desc: "Librerías externas de la Asset Store" },
        { name: "Settings", type: "folder", desc: "Project Settings y URP/HDRP Config" },
      ]
    },
    web: {
      name: "React / Vite Web App",
      color: "blue",
      root: "src",
      structure: [
        { name: "components", type: "folder", desc: "Componentes UI reutilizables", children: [
          { name: "common", type: "folder", desc: "Botones, inputs, modales" },
          { name: "layout", type: "folder", desc: "Navbar, Sidebar, Footer" },
        ]},
        { name: "hooks", type: "folder", desc: "Custom React Hooks" },
        { name: "services", type: "folder", desc: "Llamadas a API y lógica de datos" },
        { name: "assets", type: "folder", desc: "Imágenes y SVGs", children: [
          { name: "images", type: "folder", desc: "Fotos y banners" },
          { name: "icons", type: "folder", desc: "Iconografía del sitio" },
        ]},
        { name: "styles", type: "folder", desc: "CSS Global o temas de Tailwind" },
        { name: "App.jsx", type: "file", desc: "Componente raíz" },
        { name: "main.jsx", type: "file", desc: "Punto de entrada" },
      ]
    }
  };

  const toggleFolder = (name) => {
    setExpandedFolders(prev => 
      prev.includes(name) ? prev.filter(f => f !== name) : [...prev, name]
    );
  };

  const FolderItem = ({ item, level = 0 }) => {
    const isExpanded = expandedFolders.includes(item.name);
    const hasChildren = item.children && item.children.length > 0;

    return (
      <div className="select-none">
        <div 
          className={`flex items-center gap-3 py-2 px-3 rounded-xl transition-all cursor-pointer group ${
            item.type === 'folder' ? 'hover:bg-slate-50' : 'hover:bg-indigo-50/30'
          }`}
          style={{ marginLeft: `${level * 24}px` }}
          onClick={() => item.type === 'folder' && toggleFolder(item.name)}
        >
          {item.type === 'folder' ? (
            <>
              {hasChildren ? (
                isExpanded ? <ChevronDown size={16} className="text-slate-400" /> : <ChevronRight size={16} className="text-slate-400" />
              ) : (
                <div className="w-4" />
              )}
              {isExpanded ? <FolderOpen size={20} className="text-indigo-500 fill-indigo-50" /> : <Folder size={20} className="text-indigo-400 fill-slate-50" />}
            </>
          ) : (
            <>
              <div className="w-4" />
              <FileCode size={20} className="text-slate-400" />
            </>
          )}
          
          <div className="flex-1 flex items-center justify-between">
            <span className={`text-sm font-semibold ${item.type === 'folder' ? 'text-slate-700' : 'text-slate-500 italic'}`}>
              {item.name}
            </span>
            <span className="text-[11px] text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 bg-white px-2 py-0.5 rounded-full border border-slate-100 shadow-sm">
              <Info size={12} /> {item.desc}
            </span>
          </div>
        </div>

        {item.type === 'folder' && isExpanded && hasChildren && (
          <div>
            {item.children.map((child, idx) => (
              <FolderItem key={idx} item={child} level={level + 1} />
            ))}
          </div>
        )}
      </div>
    );
  };

  const current = projectTemplates[activeProject];

  return (
    <div className="flex flex-col h-full bg-white font-sans overflow-hidden">
      {/* Header */}
      <div className="p-8 border-b border-slate-50 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h3 className="text-3xl font-black text-slate-950 tracking-tighter flex items-center gap-3">
              PROJECT <span className="text-indigo-600 italic uppercase">Architect</span>
            </h3>
            <p className="text-slate-500 font-medium">Estructura de archivos recomendada y organización</p>
          </div>
          
          <div className="flex bg-slate-100 p-1 rounded-2xl border border-slate-200 shadow-inner">
            <button 
              onClick={() => setActiveProject('unity')}
              className={`px-6 py-2.5 rounded-xl text-xs font-black transition-all flex items-center gap-2 ${activeProject === 'unity' ? 'bg-white text-indigo-600 shadow-md' : 'text-slate-500'}`}
            >
              <Box size={16} /> UNITY
            </button>
            <button 
              onClick={() => setActiveProject('web')}
              className={`px-6 py-2.5 rounded-xl text-xs font-black transition-all flex items-center gap-2 ${activeProject === 'web' ? 'bg-white text-blue-600 shadow-md' : 'text-slate-500'}`}
            >
              <LayoutGrid size={16} /> WEB APP
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Explorer Pane */}
        <div className="flex-1 overflow-y-auto p-8 bg-white border-r border-slate-50">
          <div className="max-w-3xl mx-auto">
            <div className="mb-6 flex items-center justify-between text-slate-400">
              <div className="flex items-center gap-2 uppercase text-[10px] font-black tracking-widest">
                <HardDrive size={14} /> Root / {current.root}
              </div>
              <div className="text-[10px] font-medium italic">Pasa el ratón para ver detalles</div>
            </div>
            <div className="space-y-1">
              {current.structure.map((item, idx) => (
                <FolderItem key={idx} item={item} />
              ))}
            </div>
          </div>
        </div>

        {/* Tip/Legend Sidebar */}
        <div className="w-80 bg-slate-50/50 p-8 hidden lg:block overflow-y-auto">
          <div className="space-y-8">
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
              <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Share2 size={14} className="text-indigo-500" /> Por qué importa
              </h4>
              <p className="text-[13px] text-slate-600 leading-relaxed italic">
                "Mantener una estructura limpia desde el día 1 evita problemas de referencias circulares y facilita la escalabilidad del equipo."
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest px-2">Tips Pro</h4>
              <div className="space-y-2">
                {[
                  "Usa guion bajo (_) para carpetas que deban ir arriba.",
                  "Nunca guardes assets en la raíz de Assets.",
                  "Mantén los nombres en inglés para mayor compatibilidad.",
                  "Agrupa por sistemas, no por tipo si el proyecto crece."
                ].map((tip, i) => (
                  <div key={i} className="flex gap-3 text-[12px] text-slate-500 p-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-300 mt-1.5 shrink-0" />
                    {tip}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectArchitect;