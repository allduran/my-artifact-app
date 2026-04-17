var e=`import React, { useState } from 'react';\r
import { \r
  Folder, FolderOpen, FileCode, FileJson, Image, \r
  Box, Music, Terminal, ChevronRight, ChevronDown, \r
  Info, LayoutGrid, HardDrive, Share2\r
} from 'lucide-react';\r
\r
const ProjectArchitect = () => {\r
  const [activeProject, setActiveProject] = useState('unity');\r
  const [expandedFolders, setExpandedFolders] = useState(['Assets', 'src']);\r
\r
  const projectTemplates = {\r
    unity: {\r
      name: "Unity Game Project",\r
      color: "indigo",\r
      root: "Assets",\r
      structure: [\r
        { name: "_Project", type: "folder", desc: "Contenido principal del juego", children: [\r
          { name: "Scenes", type: "folder", desc: "Niveles y pantallas (.unity)" },\r
          { name: "Scripts", type: "folder", desc: "Código C# organizado por sistemas" },\r
          { name: "Prefabs", type: "folder", desc: "Objetos reutilizables configurados" },\r
        ]},\r
        { name: "Art", type: "folder", desc: "Assets visuales", children: [\r
          { name: "Models", type: "folder", desc: "FBX y mallas de Blender" },\r
          { name: "Textures", type: "folder", desc: "Mapas de bits y texturas" },\r
          { name: "Materials", type: "folder", desc: "Configuraciones de Shaders" },\r
        ]},\r
        { name: "Audio", type: "folder", desc: "Música y efectos", children: [\r
          { name: "Music", type: "folder", desc: "Temas de fondo" },\r
          { name: "SFX", type: "folder", desc: "Efectos de sonido cortos" },\r
        ]},\r
        { name: "Plugins", type: "folder", desc: "Librerías externas de la Asset Store" },\r
        { name: "Settings", type: "folder", desc: "Project Settings y URP/HDRP Config" },\r
      ]\r
    },\r
    web: {\r
      name: "React / Vite Web App",\r
      color: "blue",\r
      root: "src",\r
      structure: [\r
        { name: "components", type: "folder", desc: "Componentes UI reutilizables", children: [\r
          { name: "common", type: "folder", desc: "Botones, inputs, modales" },\r
          { name: "layout", type: "folder", desc: "Navbar, Sidebar, Footer" },\r
        ]},\r
        { name: "hooks", type: "folder", desc: "Custom React Hooks" },\r
        { name: "services", type: "folder", desc: "Llamadas a API y lógica de datos" },\r
        { name: "assets", type: "folder", desc: "Imágenes y SVGs", children: [\r
          { name: "images", type: "folder", desc: "Fotos y banners" },\r
          { name: "icons", type: "folder", desc: "Iconografía del sitio" },\r
        ]},\r
        { name: "styles", type: "folder", desc: "CSS Global o temas de Tailwind" },\r
        { name: "App.jsx", type: "file", desc: "Componente raíz" },\r
        { name: "main.jsx", type: "file", desc: "Punto de entrada" },\r
      ]\r
    }\r
  };\r
\r
  const toggleFolder = (name) => {\r
    setExpandedFolders(prev => \r
      prev.includes(name) ? prev.filter(f => f !== name) : [...prev, name]\r
    );\r
  };\r
\r
  const FolderItem = ({ item, level = 0 }) => {\r
    const isExpanded = expandedFolders.includes(item.name);\r
    const hasChildren = item.children && item.children.length > 0;\r
\r
    return (\r
      <div className="select-none">\r
        <div \r
          className={\`flex items-center gap-3 py-2 px-3 rounded-xl transition-all cursor-pointer group \${\r
            item.type === 'folder' ? 'hover:bg-slate-50' : 'hover:bg-indigo-50/30'\r
          }\`}\r
          style={{ marginLeft: \`\${level * 24}px\` }}\r
          onClick={() => item.type === 'folder' && toggleFolder(item.name)}\r
        >\r
          {item.type === 'folder' ? (\r
            <>\r
              {hasChildren ? (\r
                isExpanded ? <ChevronDown size={16} className="text-slate-400" /> : <ChevronRight size={16} className="text-slate-400" />\r
              ) : (\r
                <div className="w-4" />\r
              )}\r
              {isExpanded ? <FolderOpen size={20} className="text-indigo-500 fill-indigo-50" /> : <Folder size={20} className="text-indigo-400 fill-slate-50" />}\r
            </>\r
          ) : (\r
            <>\r
              <div className="w-4" />\r
              <FileCode size={20} className="text-slate-400" />\r
            </>\r
          )}\r
          \r
          <div className="flex-1 flex items-center justify-between">\r
            <span className={\`text-sm font-semibold \${item.type === 'folder' ? 'text-slate-700' : 'text-slate-500 italic'}\`}>\r
              {item.name}\r
            </span>\r
            <span className="text-[11px] text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 bg-white px-2 py-0.5 rounded-full border border-slate-100 shadow-sm">\r
              <Info size={12} /> {item.desc}\r
            </span>\r
          </div>\r
        </div>\r
\r
        {item.type === 'folder' && isExpanded && hasChildren && (\r
          <div>\r
            {item.children.map((child, idx) => (\r
              <FolderItem key={idx} item={child} level={level + 1} />\r
            ))}\r
          </div>\r
        )}\r
      </div>\r
    );\r
  };\r
\r
  const current = projectTemplates[activeProject];\r
\r
  return (\r
    <div className="flex flex-col h-full bg-white font-sans overflow-hidden">\r
      {/* Header */}\r
      <div className="p-8 border-b border-slate-50 space-y-6">\r
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">\r
          <div>\r
            <h3 className="text-3xl font-black text-slate-950 tracking-tighter flex items-center gap-3">\r
              PROJECT <span className="text-indigo-600 italic uppercase">Architect</span>\r
            </h3>\r
            <p className="text-slate-500 font-medium">Estructura de archivos recomendada y organización</p>\r
          </div>\r
          \r
          <div className="flex bg-slate-100 p-1 rounded-2xl border border-slate-200 shadow-inner">\r
            <button \r
              onClick={() => setActiveProject('unity')}\r
              className={\`px-6 py-2.5 rounded-xl text-xs font-black transition-all flex items-center gap-2 \${activeProject === 'unity' ? 'bg-white text-indigo-600 shadow-md' : 'text-slate-500'}\`}\r
            >\r
              <Box size={16} /> UNITY\r
            </button>\r
            <button \r
              onClick={() => setActiveProject('web')}\r
              className={\`px-6 py-2.5 rounded-xl text-xs font-black transition-all flex items-center gap-2 \${activeProject === 'web' ? 'bg-white text-blue-600 shadow-md' : 'text-slate-500'}\`}\r
            >\r
              <LayoutGrid size={16} /> WEB APP\r
            </button>\r
          </div>\r
        </div>\r
      </div>\r
\r
      <div className="flex-1 flex overflow-hidden">\r
        {/* Explorer Pane */}\r
        <div className="flex-1 overflow-y-auto p-8 bg-white border-r border-slate-50">\r
          <div className="max-w-3xl mx-auto">\r
            <div className="mb-6 flex items-center justify-between text-slate-400">\r
              <div className="flex items-center gap-2 uppercase text-[10px] font-black tracking-widest">\r
                <HardDrive size={14} /> Root / {current.root}\r
              </div>\r
              <div className="text-[10px] font-medium italic">Pasa el ratón para ver detalles</div>\r
            </div>\r
            <div className="space-y-1">\r
              {current.structure.map((item, idx) => (\r
                <FolderItem key={idx} item={item} />\r
              ))}\r
            </div>\r
          </div>\r
        </div>\r
\r
        {/* Tip/Legend Sidebar */}\r
        <div className="w-80 bg-slate-50/50 p-8 hidden lg:block overflow-y-auto">\r
          <div className="space-y-8">\r
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">\r
              <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">\r
                <Share2 size={14} className="text-indigo-500" /> Por qué importa\r
              </h4>\r
              <p className="text-[13px] text-slate-600 leading-relaxed italic">\r
                "Mantener una estructura limpia desde el día 1 evita problemas de referencias circulares y facilita la escalabilidad del equipo."\r
              </p>\r
            </div>\r
\r
            <div className="space-y-4">\r
              <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest px-2">Tips Pro</h4>\r
              <div className="space-y-2">\r
                {[\r
                  "Usa guion bajo (_) para carpetas que deban ir arriba.",\r
                  "Nunca guardes assets en la raíz de Assets.",\r
                  "Mantén los nombres en inglés para mayor compatibilidad.",\r
                  "Agrupa por sistemas, no por tipo si el proyecto crece."\r
                ].map((tip, i) => (\r
                  <div key={i} className="flex gap-3 text-[12px] text-slate-500 p-2">\r
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-300 mt-1.5 shrink-0" />\r
                    {tip}\r
                  </div>\r
                ))}\r
              </div>\r
            </div>\r
          </div>\r
        </div>\r
      </div>\r
    </div>\r
  );\r
};\r
\r
export default ProjectArchitect;`;export{e as default};