import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  Play, Pause, RotateCcw, Zap, Target, 
  Trophy, Coffee, Trash2, Plus, Check
} from 'lucide-react';

const DeepWorkTracker = () => {
  const WORK_TIME = 25 * 60;
  const BREAK_TIME = 5 * 60;
  
  const [timeLeft, setTimeLeft] = useState(WORK_TIME);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState('work');
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const timerRef = useRef(null);

  const switchMode = useCallback(() => {
    setIsActive(false);
    const nextMode = mode === 'work' ? 'break' : 'work';
    setMode(nextMode);
    setTimeLeft(nextMode === 'work' ? WORK_TIME : BREAK_TIME);
  }, [mode, WORK_TIME, BREAK_TIME]);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    } else if (timeLeft === 0) {
      clearInterval(timerRef.current);
      switchMode();
    }
    return () => clearInterval(timerRef.current);
  }, [isActive, timeLeft, switchMode]);

  const addTask = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTasks(prev => [...prev, { id: Date.now(), text: newTask, completed: false }]);
    setNewTask('');
  };

  const toggleTask = (id) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full min-h-screen bg-slate-50 p-4 md:p-8 flex items-start justify-center font-sans antialiased text-slate-900">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* HEADER: OCUPA TODA LA ANCHURA */}
        <header className="lg:col-span-12 flex items-center justify-between bg-white border border-slate-200 p-6 rounded-[2rem] shadow-sm">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2.5 rounded-xl shadow-lg shadow-indigo-100">
              <Zap size={20} className="text-white fill-white" />
            </div>
            <h1 className="text-sm font-black tracking-[0.2em] uppercase text-slate-800">Deep Work Protocol</h1>
          </div>
          <div className="flex items-center gap-3 bg-slate-50 border border-slate-100 px-5 py-2.5 rounded-2xl">
            <Trophy size={18} className="text-amber-500" />
            <span className="text-base font-bold text-slate-700">{tasks.filter(t => t.completed).length} XP</span>
          </div>
        </header>

        {/* COLUMNA IZQUIERDA: CONTROL DEL TIEMPO */}
        <section className="lg:col-span-5 bg-white border border-slate-200 p-10 rounded-[2.5rem] shadow-sm flex flex-col items-center justify-center min-h-[450px]">
          <div className={`mb-6 px-5 py-2 rounded-full text-[11px] font-black uppercase tracking-[0.3em] shadow-sm transition-colors ${mode === 'work' ? 'bg-indigo-600 text-white' : 'bg-emerald-500 text-white'}`}>
            {mode === 'work' ? 'Enfoque' : 'Descanso'}
          </div>
          
          <div className="text-8xl md:text-9xl font-mono font-black tracking-tighter text-slate-800 mb-10 leading-none">
            {formatTime(timeLeft)}
          </div>

          <div className="flex items-center gap-5 w-full max-w-xs">
            <button 
              onClick={() => setIsActive(!isActive)}
              className={`flex-1 h-20 rounded-3xl flex items-center justify-center gap-3 font-black transition-all active:scale-95 shadow-xl ${isActive ? 'bg-slate-100 text-slate-500 shadow-none' : 'bg-indigo-600 text-white shadow-indigo-100 hover:bg-indigo-700'}`}
            >
              {isActive ? <Pause size={32} /> : <Play size={32} fill="currentColor" />}
              <span className="text-xl uppercase">{isActive ? 'Pausa' : 'Focus'}</span>
            </button>
            <button 
              onClick={() => {setIsActive(false); setTimeLeft(mode === 'work' ? WORK_TIME : BREAK_TIME);}}
              className="w-20 h-20 rounded-3xl border-2 border-slate-100 flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:border-indigo-100 transition-all hover:bg-slate-50 shadow-sm"
              title="Reiniciar"
            >
              <RotateCcw size={28} />
            </button>
          </div>
          
          <div className="mt-10 flex items-center gap-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50 px-4 py-2 rounded-full">
            <Coffee size={14} className="text-amber-500" />
            Ciclo: 25m focus / 5m descanso
          </div>
        </section>

        {/* COLUMNA DERECHA: MISIONES */}
        <section className="lg:col-span-7 bg-white border border-slate-200 p-10 rounded-[2.5rem] shadow-sm flex flex-col">
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-6 text-slate-400">
              <Target size={18} />
              <h2 className="text-[11px] font-black uppercase tracking-[0.2em]">Misiones de Sesión</h2>
            </div>
            
            <form onSubmit={addTask} className="relative">
              <input 
                type="text" 
                placeholder="¿Qué objetivo vas a cumplir?" 
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-3xl py-6 pl-8 pr-24 text-lg font-medium focus:outline-none focus:border-indigo-500 focus:bg-white transition-all shadow-inner placeholder:text-slate-300"
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
              />
              <button 
                type="submit"
                className="absolute right-3 top-3 w-14 h-14 bg-indigo-600 rounded-2xl text-white flex items-center justify-center shadow-lg hover:bg-indigo-700 active:scale-90 transition-all"
              >
                <Plus size={28} />
              </button>
            </form>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto max-h-[400px] pr-2 custom-scrollbar">
            {tasks.length === 0 ? (
              <div className="h-full min-h-[200px] flex flex-col items-center justify-center text-slate-200 border-2 border-dashed border-slate-50 rounded-[2rem] p-10">
                <Target size={48} strokeWidth={1} className="mb-4 opacity-50" />
                <span className="text-xs font-bold uppercase tracking-widest opacity-50">Esperando misiones...</span>
              </div>
            ) : (
              tasks.map(task => (
                <div key={task.id} className={`flex items-center gap-5 p-6 rounded-[2rem] border-2 transition-all ${task.completed ? 'bg-slate-50 border-transparent opacity-60' : 'bg-white border-slate-100 hover:border-indigo-100 shadow-sm'}`}>
                  <div className="flex-1 min-w-0">
                    <p className={`text-lg font-bold truncate ${task.completed ? 'text-slate-400 line-through decoration-2' : 'text-slate-700'}`}>
                      {task.text}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => toggleTask(task.id)}
                      className={`h-11 px-6 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${task.completed ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-100' : 'bg-indigo-50 text-indigo-600 border border-indigo-100 hover:bg-indigo-600 hover:text-white'}`}
                    >
                      {task.completed ? <Check size={20} strokeWidth={4} /> : 'Lograr'}
                    </button>
                    <button 
                      onClick={() => setTasks(prev => prev.filter(t => t.id !== task.id))} 
                      className="w-11 h-11 flex items-center justify-center text-slate-300 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={22} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

      </div>
    </div>
  );
};

export default DeepWorkTracker;