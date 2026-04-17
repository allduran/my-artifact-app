import React, { useState } from 'react';
import { Sparkles, Sword, Map, User, RefreshCw, Copy, BookOpen, Quote, ShieldCheck } from 'lucide-react';

const LoreAssetGenerator = () => {
  const [assetType, setAssetType] = useState('personaje');
  const [generatedData, setGeneratedData] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);

  // --- Motor de Sílabas y Fragmentos (Combinatoria) ---
  const lexicon = {
    silabas: ["aer", "bel", "cor", "drak", "el", "fae", "gor", "hel", "ira", "jun", "ka", "lyr", "mor", "nox", "op", "pyr", "qua", "rhun", "sol", "tha", "ul", "vyr", "wyn", "xar", "yul", "zen"],
    adjetivos: ["Maldito", "Ancestral", "Olvidado", "Radiante", "Gélido", "Etereo", "Corrupto", "Sagrado", "Cenizo", "Vibrante"],
    verbosLore: ["fue forjado en", "nació de", "custodia el secreto de", "traicionó a", "emergió de", "busca venganza por", "alimenta su poder con"],
    lugaresLore: ["las forjas de obsidiana", "un susurro del vacío", "el último sueño de un dios", "las cenizas de un imperio", "una grieta en el tiempo", "la sangre de los caídos"],
    consecuencias: ["y ahora vaga sin descanso.", "lo que cambió el destino del mundo.", "aunque el precio fue su propia cordura.", "esperando a quien sea digno de reclamarlo.", "marcando el inicio de una nueva era."]
  };

  const generateProceduralName = () => {
    const numSilabas = Math.floor(Math.random() * 2) + 2; // 2 o 3 sílabas
    let name = "";
    for(let i = 0; i < numSilabas; i++) {
      name += lexicon.silabas[Math.floor(Math.random() * lexicon.silabas.length)];
    }
    return name.charAt(0).toUpperCase() + name.slice(1);
  };

  const generateProceduralLore = (nombre) => {
    const v = lexicon.verbosLore[Math.floor(Math.random() * lexicon.verbosLore.length)];
    const l = lexicon.lugaresLore[Math.floor(Math.random() * lexicon.lugaresLore.length)];
    const c = lexicon.consecuencias[Math.floor(Math.random() * lexicon.consecuencias.length)];
    const adj = lexicon.adjetivos[Math.floor(Math.random() * lexicon.adjetivos.length)];

    return `${nombre}, también conocido como el ${adj}, ${v} ${l} ${c}`;
  };

  const generateAsset = () => {
    setIsAnimating(true);
    
    setTimeout(() => {
      const nombreBase = generateProceduralName();
      const rareza = ["Común", "Poco Frecuente", "Raro", "Épico", "Legendario", "Reliquia Unica"][Math.floor(Math.random() * 6)];
      
      const nuevoAsset = {
        nombre: assetType === 'item' ? `${lexicon.adjetivos[Math.floor(Math.random() * lexicon.adjetivos.length)]} ${nombreBase}` : nombreBase,
        titulo: `${lexicon.adjetivos[Math.floor(Math.random() * lexicon.adjetivos.length)]} de ${generateProceduralName()}`,
        lore: generateProceduralLore(nombreBase),
        stats: {
          rareza,
          poder: Math.floor(Math.random() * 500) + 1,
          durabilidad: Math.floor(Math.random() * 100) + "%"
        }
      };
      
      setGeneratedData(nuevoAsset);
      setIsAnimating(false);
    }, 300);
  };

  return (
    <div className="w-full h-full bg-slate-50 flex flex-col md:flex-row rounded-[2rem] border border-slate-200 overflow-hidden shadow-sm font-sans antialiased">
      
      {/* PANEL DE CONFIGURACIÓN */}
      <div className="flex-[0.7] p-10 bg-white border-r border-slate-100 flex flex-col">
        <div className="flex items-center gap-3 mb-12">
          <div className="p-2 bg-indigo-600 rounded-xl">
            <Sparkles size={20} className="text-white" />
          </div>
          <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-800">Infinity Lore Engine</span>
        </div>

        <h2 className="text-xl font-black text-slate-900 mb-8 uppercase tracking-tighter italic">Tipo de Prefab</h2>
        
        <div className="space-y-3 flex-1">
          {[
            { id: 'personaje', label: 'NPC / Héroe', icon: <User size={18}/> },
            { id: 'item', label: 'Item / Arma', icon: <Sword size={18}/> },
            { id: 'locacion', label: 'Bioma / Punto', icon: <Map size={18}/> }
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setAssetType(t.id)}
              className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all font-bold ${
                assetType === t.id 
                ? 'border-indigo-600 bg-indigo-50 text-indigo-700' 
                : 'border-slate-50 bg-slate-50 text-slate-400 hover:border-slate-200'
              }`}
            >
              {t.icon}
              <span>{t.label}</span>
            </button>
          ))}
        </div>

        <button 
          onClick={generateAsset}
          disabled={isAnimating}
          className="w-full mt-6 bg-indigo-600 text-white p-5 rounded-3xl font-black uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 disabled:opacity-50"
        >
          {isAnimating ? 'Forjando...' : 'Generar Aleatorio'}
        </button>
      </div>

      {/* PANEL DE RESULTADOS */}
      <div className="flex-[1.3] p-12 bg-slate-50/30 relative flex flex-col justify-center items-center">
        {generatedData ? (
          <div className={`w-full max-w-lg transition-all duration-500 ${isAnimating ? 'opacity-0 translate-y-4 blur-sm' : 'opacity-100 translate-y-0 blur-0'}`}>
            
            <div className="text-center mb-8">
              <span className="inline-block px-4 py-1 rounded-full bg-indigo-100 text-indigo-700 text-[10px] font-black uppercase tracking-widest mb-4">
                {generatedData.stats.rareza}
              </span>
              <h1 className="text-6xl font-black text-slate-900 tracking-tighter leading-none mb-2">
                {generatedData.nombre}
              </h1>
              <p className="text-indigo-400 font-bold uppercase tracking-[0.3em] text-[11px]">
                {generatedData.titulo}
              </p>
            </div>

            <div className="bg-white p-10 rounded-[3rem] shadow-2xl shadow-indigo-100 border border-slate-100 relative">
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-white rounded-2xl shadow-md flex items-center justify-center text-indigo-600 border border-slate-100">
                <BookOpen size={20} />
              </div>
              
              <p className="text-slate-600 text-xl leading-relaxed italic font-medium">
                "{generatedData.lore}"
              </p>

              <div className="mt-10 grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <span className="text-[9px] font-black text-slate-400 uppercase block mb-1">Poder Base</span>
                  <span className="text-xl font-black text-slate-800">{generatedData.stats.poder} pts</span>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <span className="text-[9px] font-black text-slate-400 uppercase block mb-1">Estabilidad</span>
                  <span className="text-xl font-black text-slate-800">{generatedData.stats.durabilidad}</span>
                </div>
              </div>
            </div>

            <button 
              onClick={() => {
                navigator.clipboard.writeText(`${generatedData.nombre}\n${generatedData.lore}`);
                alert("Lore copiado.");
              }}
              className="mt-8 mx-auto flex items-center gap-2 text-slate-400 hover:text-indigo-600 font-bold text-xs transition-colors"
            >
              <Copy size={14} /> COPIAR FICHA TÉCNICA
            </button>

          </div>
        ) : (
          <div className="text-center opacity-20">
            <RefreshCw size={80} className="mx-auto mb-4 animate-[spin_10s_linear_infinite]" />
            <p className="font-black uppercase tracking-[0.5em]">LORE ENGINE READY</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoreAssetGenerator;