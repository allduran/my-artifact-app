import React, { useState, useEffect, Suspense } from 'react';
import { Code2, Eye, Sparkles, FileCode } from 'lucide-react';
import { ARTIFACTS_LIST } from './artifactsConfig';

function App() {
  const [currentArt, setCurrentArt] = useState(ARTIFACTS_LIST[0]);
  const [activeTab, setActiveTab] = useState('preview');
  const [rawCode, setRawCode] = useState('');
  const [filter, setFilter] = useState('TODOS');

  const categories = ['TODOS', 'GUIAS', 'DISEÑO', 'DEV', 'PRODUCTIVIDAD'];

  const SelectedComponent = currentArt.component;

  useEffect(() => {
    let isMounted = true;
    const loadCode = async () => {
      try {
        const modules = import.meta.glob('./components/artifacts/*.jsx', { query: '?raw', import: 'default' });
        const path = `./components/artifacts/${currentArt.fileName}`;
        if (modules[path]) {
          const codeString = await modules[path]();
          if (isMounted) setRawCode(codeString);
        }
      } catch (err) {
        if (isMounted) setRawCode(`// Error cargando el código: ${err.message}`);
      }
    };
    loadCode();
    return () => { isMounted = false; };
  }, [currentArt.fileName]);

  return (
    <div className="flex h-screen bg-slate-100 font-sans text-slate-900 overflow-hidden">
      
      {/* SIDEBAR - Referencia fija y estable */}
      <aside className="w-72 bg-white border-r border-slate-200 flex flex-col shrink-0">
        <nav className="p-4 space-y-2 overflow-y-auto flex-1">
          <div className="text-[11px] font-black text-slate-400 uppercase tracking-widest px-3 mb-4">
            {filter === 'TODOS' ? 'Mis Artifacts' : `Filtrado: ${filter}`}
          </div>
          {ARTIFACTS_LIST
            .filter(art => filter === 'TODOS' || art.category === filter) // <-- Lógica de filtrado
            .map(art => (
              <button 
                key={art.id}
                onClick={() => { setCurrentArt(art); setActiveTab('preview'); }}
                className={`w-full text-left px-4 py-3.5 rounded-2xl text-sm font-semibold flex items-center gap-3.5 transition-all ${currentArt.id === art.id ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-500/30' : 'hover:bg-slate-50 text-slate-600'}`}
              >
                <FileCode size={18} /> {art.title}
              </button>
          ))}
        </nav>
      </aside>

      {/* VISOR PRINCIPAL - ¡Ocupando todo el espacio derecho! */}
      <main className="flex-1 flex flex-col bg-white overflow-hidden">
        
        {/* Header del Visor */}
        <header className="px-6 h-16 border-b border-slate-100 flex justify-between items-center bg-white">
          <h2 className="font-bold text-lg text-slate-800 tracking-tight">{currentArt.title}</h2>
          {/* NUEVO SELECTOR DE CATEGORÍAS */}
          <div className="hidden lg:flex bg-slate-50 p-1 rounded-xl border border-slate-100">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-black transition-all ${filter === cat ? 'bg-white text-indigo-600 shadow-sm border border-slate-200/50' : 'text-slate-400 hover:text-slate-600'}`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="flex bg-slate-100 p-1 rounded-xl shadow-inner border border-slate-200/50">
            <button onClick={() => setActiveTab('preview')} className={`flex items-center gap-2 px-5 py-2 rounded-lg text-xs font-black transition-all ${activeTab === 'preview' ? 'bg-white text-indigo-600 shadow-md' : 'text-slate-500 hover:text-slate-700'}`}>
              <Eye size={16} /> VISTA PREVIA
            </button>
            <button onClick={() => setActiveTab('code')} className={`flex items-center gap-2 px-5 py-2 rounded-lg text-xs font-black transition-all ${activeTab === 'code' ? 'bg-white text-indigo-600 shadow-md' : 'text-slate-500 hover:text-slate-700'}`}>
              <Code2 size={16} /> CÓDIGO
            </button>
          </div>
        </header>

        {/* Contenido - ¡Pantalla Completa! */}
        <section className="flex-1 overflow-auto bg-slate-50/30">
          {activeTab === 'preview' ? (
            <Suspense fallback={<div className="flex justify-center items-center h-full text-slate-400 animate-pulse font-medium text-sm tracking-widest uppercase">Cargando Artifact...</div>}>
              <SelectedComponent />
            </Suspense>
          ) : (
            <pre className="p-8 bg-[#0d1117] text-blue-100 font-mono text-[12px] leading-relaxed h-full overflow-auto border-t border-slate-800 shadow-inner">
              <code>{rawCode}</code>
            </pre>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;