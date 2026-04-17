var e=`import React, { useState, useEffect, useRef, useCallback } from 'react';\r
import { \r
  Play, Pause, RotateCcw, Zap, Target, \r
  Trophy, Coffee, Trash2, Plus, Check\r
} from 'lucide-react';\r
\r
const DeepWorkTracker = () => {\r
  const WORK_TIME = 25 * 60;\r
  const BREAK_TIME = 5 * 60;\r
  \r
  const [timeLeft, setTimeLeft] = useState(WORK_TIME);\r
  const [isActive, setIsActive] = useState(false);\r
  const [mode, setMode] = useState('work');\r
  const [tasks, setTasks] = useState([]);\r
  const [newTask, setNewTask] = useState('');\r
  const timerRef = useRef(null);\r
\r
  const switchMode = useCallback(() => {\r
    setIsActive(false);\r
    const nextMode = mode === 'work' ? 'break' : 'work';\r
    setMode(nextMode);\r
    setTimeLeft(nextMode === 'work' ? WORK_TIME : BREAK_TIME);\r
  }, [mode, WORK_TIME, BREAK_TIME]);\r
\r
  useEffect(() => {\r
    if (isActive && timeLeft > 0) {\r
      timerRef.current = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);\r
    } else if (timeLeft === 0) {\r
      clearInterval(timerRef.current);\r
      switchMode();\r
    }\r
    return () => clearInterval(timerRef.current);\r
  }, [isActive, timeLeft, switchMode]);\r
\r
  const addTask = (e) => {\r
    e.preventDefault();\r
    if (!newTask.trim()) return;\r
    setTasks(prev => [...prev, { id: Date.now(), text: newTask, completed: false }]);\r
    setNewTask('');\r
  };\r
\r
  const toggleTask = (id) => {\r
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));\r
  };\r
\r
  const formatTime = (seconds) => {\r
    const mins = Math.floor(seconds / 60);\r
    const secs = seconds % 60;\r
    return \`\${mins.toString().padStart(2, '0')}:\${secs.toString().padStart(2, '0')}\`;\r
  };\r
\r
  return (\r
    <div className="w-full min-h-screen bg-slate-50 p-4 md:p-8 flex items-start justify-center font-sans antialiased text-slate-900">\r
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-6">\r
        \r
        {/* HEADER: OCUPA TODA LA ANCHURA */}\r
        <header className="lg:col-span-12 flex items-center justify-between bg-white border border-slate-200 p-6 rounded-[2rem] shadow-sm">\r
          <div className="flex items-center gap-3">\r
            <div className="bg-indigo-600 p-2.5 rounded-xl shadow-lg shadow-indigo-100">\r
              <Zap size={20} className="text-white fill-white" />\r
            </div>\r
            <h1 className="text-sm font-black tracking-[0.2em] uppercase text-slate-800">Deep Work Protocol</h1>\r
          </div>\r
          <div className="flex items-center gap-3 bg-slate-50 border border-slate-100 px-5 py-2.5 rounded-2xl">\r
            <Trophy size={18} className="text-amber-500" />\r
            <span className="text-base font-bold text-slate-700">{tasks.filter(t => t.completed).length} XP</span>\r
          </div>\r
        </header>\r
\r
        {/* COLUMNA IZQUIERDA: CONTROL DEL TIEMPO */}\r
        <section className="lg:col-span-5 bg-white border border-slate-200 p-10 rounded-[2.5rem] shadow-sm flex flex-col items-center justify-center min-h-[450px]">\r
          <div className={\`mb-6 px-5 py-2 rounded-full text-[11px] font-black uppercase tracking-[0.3em] shadow-sm transition-colors \${mode === 'work' ? 'bg-indigo-600 text-white' : 'bg-emerald-500 text-white'}\`}>\r
            {mode === 'work' ? 'Enfoque' : 'Descanso'}\r
          </div>\r
          \r
          <div className="text-8xl md:text-9xl font-mono font-black tracking-tighter text-slate-800 mb-10 leading-none">\r
            {formatTime(timeLeft)}\r
          </div>\r
\r
          <div className="flex items-center gap-5 w-full max-w-xs">\r
            <button \r
              onClick={() => setIsActive(!isActive)}\r
              className={\`flex-1 h-20 rounded-3xl flex items-center justify-center gap-3 font-black transition-all active:scale-95 shadow-xl \${isActive ? 'bg-slate-100 text-slate-500 shadow-none' : 'bg-indigo-600 text-white shadow-indigo-100 hover:bg-indigo-700'}\`}\r
            >\r
              {isActive ? <Pause size={32} /> : <Play size={32} fill="currentColor" />}\r
              <span className="text-xl uppercase">{isActive ? 'Pausa' : 'Focus'}</span>\r
            </button>\r
            <button \r
              onClick={() => {setIsActive(false); setTimeLeft(mode === 'work' ? WORK_TIME : BREAK_TIME);}}\r
              className="w-20 h-20 rounded-3xl border-2 border-slate-100 flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:border-indigo-100 transition-all hover:bg-slate-50 shadow-sm"\r
              title="Reiniciar"\r
            >\r
              <RotateCcw size={28} />\r
            </button>\r
          </div>\r
          \r
          <div className="mt-10 flex items-center gap-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50 px-4 py-2 rounded-full">\r
            <Coffee size={14} className="text-amber-500" />\r
            Ciclo: 25m focus / 5m descanso\r
          </div>\r
        </section>\r
\r
        {/* COLUMNA DERECHA: MISIONES */}\r
        <section className="lg:col-span-7 bg-white border border-slate-200 p-10 rounded-[2.5rem] shadow-sm flex flex-col">\r
          <div className="mb-8">\r
            <div className="flex items-center gap-2 mb-6 text-slate-400">\r
              <Target size={18} />\r
              <h2 className="text-[11px] font-black uppercase tracking-[0.2em]">Misiones de Sesión</h2>\r
            </div>\r
            \r
            <form onSubmit={addTask} className="relative">\r
              <input \r
                type="text" \r
                placeholder="¿Qué objetivo vas a cumplir?" \r
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-3xl py-6 pl-8 pr-24 text-lg font-medium focus:outline-none focus:border-indigo-500 focus:bg-white transition-all shadow-inner placeholder:text-slate-300"\r
                value={newTask}\r
                onChange={(e) => setNewTask(e.target.value)}\r
              />\r
              <button \r
                type="submit"\r
                className="absolute right-3 top-3 w-14 h-14 bg-indigo-600 rounded-2xl text-white flex items-center justify-center shadow-lg hover:bg-indigo-700 active:scale-90 transition-all"\r
              >\r
                <Plus size={28} />\r
              </button>\r
            </form>\r
          </div>\r
\r
          <div className="flex-1 space-y-4 overflow-y-auto max-h-[400px] pr-2 custom-scrollbar">\r
            {tasks.length === 0 ? (\r
              <div className="h-full min-h-[200px] flex flex-col items-center justify-center text-slate-200 border-2 border-dashed border-slate-50 rounded-[2rem] p-10">\r
                <Target size={48} strokeWidth={1} className="mb-4 opacity-50" />\r
                <span className="text-xs font-bold uppercase tracking-widest opacity-50">Esperando misiones...</span>\r
              </div>\r
            ) : (\r
              tasks.map(task => (\r
                <div key={task.id} className={\`flex items-center gap-5 p-6 rounded-[2rem] border-2 transition-all \${task.completed ? 'bg-slate-50 border-transparent opacity-60' : 'bg-white border-slate-100 hover:border-indigo-100 shadow-sm'}\`}>\r
                  <div className="flex-1 min-w-0">\r
                    <p className={\`text-lg font-bold truncate \${task.completed ? 'text-slate-400 line-through decoration-2' : 'text-slate-700'}\`}>\r
                      {task.text}\r
                    </p>\r
                  </div>\r
                  <div className="flex items-center gap-3">\r
                    <button \r
                      onClick={() => toggleTask(task.id)}\r
                      className={\`h-11 px-6 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all \${task.completed ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-100' : 'bg-indigo-50 text-indigo-600 border border-indigo-100 hover:bg-indigo-600 hover:text-white'}\`}\r
                    >\r
                      {task.completed ? <Check size={20} strokeWidth={4} /> : 'Lograr'}\r
                    </button>\r
                    <button \r
                      onClick={() => setTasks(prev => prev.filter(t => t.id !== task.id))} \r
                      className="w-11 h-11 flex items-center justify-center text-slate-300 hover:text-red-500 transition-colors"\r
                    >\r
                      <Trash2 size={22} />\r
                    </button>\r
                  </div>\r
                </div>\r
              ))\r
            )}\r
          </div>\r
        </section>\r
\r
      </div>\r
    </div>\r
  );\r
};\r
\r
export default DeepWorkTracker;`;export{e as default};