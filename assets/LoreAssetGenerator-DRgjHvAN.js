var e=`import React, { useState } from 'react';\r
import { Sparkles, Sword, Map, User, RefreshCw, Copy, BookOpen, Quote, ShieldCheck } from 'lucide-react';\r
\r
const LoreAssetGenerator = () => {\r
  const [assetType, setAssetType] = useState('personaje');\r
  const [generatedData, setGeneratedData] = useState(null);\r
  const [isAnimating, setIsAnimating] = useState(false);\r
\r
  // --- Motor de Sílabas y Fragmentos (Combinatoria) ---\r
  const lexicon = {\r
    silabas: ["aer", "bel", "cor", "drak", "el", "fae", "gor", "hel", "ira", "jun", "ka", "lyr", "mor", "nox", "op", "pyr", "qua", "rhun", "sol", "tha", "ul", "vyr", "wyn", "xar", "yul", "zen"],\r
    adjetivos: ["Maldito", "Ancestral", "Olvidado", "Radiante", "Gélido", "Etereo", "Corrupto", "Sagrado", "Cenizo", "Vibrante"],\r
    verbosLore: ["fue forjado en", "nació de", "custodia el secreto de", "traicionó a", "emergió de", "busca venganza por", "alimenta su poder con"],\r
    lugaresLore: ["las forjas de obsidiana", "un susurro del vacío", "el último sueño de un dios", "las cenizas de un imperio", "una grieta en el tiempo", "la sangre de los caídos"],\r
    consecuencias: ["y ahora vaga sin descanso.", "lo que cambió el destino del mundo.", "aunque el precio fue su propia cordura.", "esperando a quien sea digno de reclamarlo.", "marcando el inicio de una nueva era."]\r
  };\r
\r
  const generateProceduralName = () => {\r
    const numSilabas = Math.floor(Math.random() * 2) + 2; // 2 o 3 sílabas\r
    let name = "";\r
    for(let i = 0; i < numSilabas; i++) {\r
      name += lexicon.silabas[Math.floor(Math.random() * lexicon.silabas.length)];\r
    }\r
    return name.charAt(0).toUpperCase() + name.slice(1);\r
  };\r
\r
  const generateProceduralLore = (nombre) => {\r
    const v = lexicon.verbosLore[Math.floor(Math.random() * lexicon.verbosLore.length)];\r
    const l = lexicon.lugaresLore[Math.floor(Math.random() * lexicon.lugaresLore.length)];\r
    const c = lexicon.consecuencias[Math.floor(Math.random() * lexicon.consecuencias.length)];\r
    const adj = lexicon.adjetivos[Math.floor(Math.random() * lexicon.adjetivos.length)];\r
\r
    return \`\${nombre}, también conocido como el \${adj}, \${v} \${l} \${c}\`;\r
  };\r
\r
  const generateAsset = () => {\r
    setIsAnimating(true);\r
    \r
    setTimeout(() => {\r
      const nombreBase = generateProceduralName();\r
      const rareza = ["Común", "Poco Frecuente", "Raro", "Épico", "Legendario", "Reliquia Unica"][Math.floor(Math.random() * 6)];\r
      \r
      const nuevoAsset = {\r
        nombre: assetType === 'item' ? \`\${lexicon.adjetivos[Math.floor(Math.random() * lexicon.adjetivos.length)]} \${nombreBase}\` : nombreBase,\r
        titulo: \`\${lexicon.adjetivos[Math.floor(Math.random() * lexicon.adjetivos.length)]} de \${generateProceduralName()}\`,\r
        lore: generateProceduralLore(nombreBase),\r
        stats: {\r
          rareza,\r
          poder: Math.floor(Math.random() * 500) + 1,\r
          durabilidad: Math.floor(Math.random() * 100) + "%"\r
        }\r
      };\r
      \r
      setGeneratedData(nuevoAsset);\r
      setIsAnimating(false);\r
    }, 300);\r
  };\r
\r
  return (\r
    <div className="w-full h-full bg-slate-50 flex flex-col md:flex-row rounded-[2rem] border border-slate-200 overflow-hidden shadow-sm font-sans antialiased">\r
      \r
      {/* PANEL DE CONFIGURACIÓN */}\r
      <div className="flex-[0.7] p-10 bg-white border-r border-slate-100 flex flex-col">\r
        <div className="flex items-center gap-3 mb-12">\r
          <div className="p-2 bg-indigo-600 rounded-xl">\r
            <Sparkles size={20} className="text-white" />\r
          </div>\r
          <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-800">Infinity Lore Engine</span>\r
        </div>\r
\r
        <h2 className="text-xl font-black text-slate-900 mb-8 uppercase tracking-tighter italic">Tipo de Prefab</h2>\r
        \r
        <div className="space-y-3 flex-1">\r
          {[\r
            { id: 'personaje', label: 'NPC / Héroe', icon: <User size={18}/> },\r
            { id: 'item', label: 'Item / Arma', icon: <Sword size={18}/> },\r
            { id: 'locacion', label: 'Bioma / Punto', icon: <Map size={18}/> }\r
          ].map((t) => (\r
            <button\r
              key={t.id}\r
              onClick={() => setAssetType(t.id)}\r
              className={\`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all font-bold \${\r
                assetType === t.id \r
                ? 'border-indigo-600 bg-indigo-50 text-indigo-700' \r
                : 'border-slate-50 bg-slate-50 text-slate-400 hover:border-slate-200'\r
              }\`}\r
            >\r
              {t.icon}\r
              <span>{t.label}</span>\r
            </button>\r
          ))}\r
        </div>\r
\r
        <button \r
          onClick={generateAsset}\r
          disabled={isAnimating}\r
          className="w-full mt-6 bg-indigo-600 text-white p-5 rounded-3xl font-black uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 disabled:opacity-50"\r
        >\r
          {isAnimating ? 'Forjando...' : 'Generar Aleatorio'}\r
        </button>\r
      </div>\r
\r
      {/* PANEL DE RESULTADOS */}\r
      <div className="flex-[1.3] p-12 bg-slate-50/30 relative flex flex-col justify-center items-center">\r
        {generatedData ? (\r
          <div className={\`w-full max-w-lg transition-all duration-500 \${isAnimating ? 'opacity-0 translate-y-4 blur-sm' : 'opacity-100 translate-y-0 blur-0'}\`}>\r
            \r
            <div className="text-center mb-8">\r
              <span className="inline-block px-4 py-1 rounded-full bg-indigo-100 text-indigo-700 text-[10px] font-black uppercase tracking-widest mb-4">\r
                {generatedData.stats.rareza}\r
              </span>\r
              <h1 className="text-6xl font-black text-slate-900 tracking-tighter leading-none mb-2">\r
                {generatedData.nombre}\r
              </h1>\r
              <p className="text-indigo-400 font-bold uppercase tracking-[0.3em] text-[11px]">\r
                {generatedData.titulo}\r
              </p>\r
            </div>\r
\r
            <div className="bg-white p-10 rounded-[3rem] shadow-2xl shadow-indigo-100 border border-slate-100 relative">\r
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-white rounded-2xl shadow-md flex items-center justify-center text-indigo-600 border border-slate-100">\r
                <BookOpen size={20} />\r
              </div>\r
              \r
              <p className="text-slate-600 text-xl leading-relaxed italic font-medium">\r
                "{generatedData.lore}"\r
              </p>\r
\r
              <div className="mt-10 grid grid-cols-2 gap-4">\r
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">\r
                  <span className="text-[9px] font-black text-slate-400 uppercase block mb-1">Poder Base</span>\r
                  <span className="text-xl font-black text-slate-800">{generatedData.stats.poder} pts</span>\r
                </div>\r
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">\r
                  <span className="text-[9px] font-black text-slate-400 uppercase block mb-1">Estabilidad</span>\r
                  <span className="text-xl font-black text-slate-800">{generatedData.stats.durabilidad}</span>\r
                </div>\r
              </div>\r
            </div>\r
\r
            <button \r
              onClick={() => {\r
                navigator.clipboard.writeText(\`\${generatedData.nombre}\\n\${generatedData.lore}\`);\r
                alert("Lore copiado.");\r
              }}\r
              className="mt-8 mx-auto flex items-center gap-2 text-slate-400 hover:text-indigo-600 font-bold text-xs transition-colors"\r
            >\r
              <Copy size={14} /> COPIAR FICHA TÉCNICA\r
            </button>\r
\r
          </div>\r
        ) : (\r
          <div className="text-center opacity-20">\r
            <RefreshCw size={80} className="mx-auto mb-4 animate-[spin_10s_linear_infinite]" />\r
            <p className="font-black uppercase tracking-[0.5em]">LORE ENGINE READY</p>\r
          </div>\r
        )}\r
      </div>\r
    </div>\r
  );\r
};\r
\r
export default LoreAssetGenerator;`;export{e as default};