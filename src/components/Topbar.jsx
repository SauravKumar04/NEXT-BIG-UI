import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Search, Menu, Sparkles, AlertCircle, Calendar, Sparkle } from 'lucide-react';

const mockNotifs = [
  { id: 1, text: 'AI Study plan for Physics regenerated successfully.', time: '2m ago', icon: Sparkles, bg: 'bg-yellow-100' },
  { id: 2, text: 'Milestone reminder: Newton\'s Laws I tomorrow.', time: '1h ago', icon: Calendar, bg: 'bg-blue-100' },
  { id: 3, text: 'Study streak milestone unlocked! Gold tier close.', time: '3h ago', icon: AlertCircle, bg: 'bg-emerald-100' },
];

export default function Topbar({ onMenuClick, title, subtitle }) {
  const [focused, setFocused] = useState(false);
  const [showNotifs, setShowNotifs] = useState(false);
  const notifRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setShowNotifs(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="h-16 bg-white border-b-[1.5px] border-slate-900 flex items-center gap-4 px-5 sm:px-6 sticky top-0 z-30">
      {/* Mobile menu */}
      <button
        onClick={onMenuClick}
        className="lg:hidden p-2 hover:bg-slate-100 border-[1.5px] border-slate-900 rounded-xl text-slate-800 transition-all active:translate-y-[1px]"
      >
        <Menu size={18} />
      </button>

      {/* Title */}
      <div className="flex-1 min-w-0">
        {title && <h1 className="text-[17px] sm:text-[19px] font-black text-slate-900 leading-tight truncate">{title}</h1>}
        {subtitle && <p className="text-[12px] font-bold text-slate-400 mt-0.5 hidden sm:block">{subtitle}</p>}
      </div>

      {/* Search */}
      <motion.div
        animate={{ width: focused ? 240 : 180 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="hidden md:flex items-center gap-2 bg-white border-[1.5px] border-slate-900 rounded-xl px-3 py-1.5 overflow-hidden transition-all shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"
        style={{
          borderColor: focused ? '#3b82f6' : '#0f172a',
          boxShadow: focused ? '3px 3px 0px 0px rgba(59,130,246,1)' : '2px 2px 0px 0px rgba(15,23,42,1)'
        }}
      >
        <Search size={14} className="text-slate-900 flex-shrink-0" />
        <input
          type="text"
          placeholder="Search topics..."
          className="bg-transparent text-[12px] font-bold text-slate-700 outline-none placeholder:text-slate-400 w-full"
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
      </motion.div>

      {/* Custom AI Assist button */}
      <button className="flex items-center gap-1.5 px-3 py-1.5 bg-yellow-350 text-slate-900 border-[1.5px] border-slate-900 rounded-xl text-[11px] font-black shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] transition-all hover:-translate-y-[1px] hover:shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_rgba(15,23,42,1)]">
        <Sparkles size={12} className="fill-slate-900" />
        <span>Ask AI</span>
      </button>

      {/* Notif with Toggle Popup */}
      <div className="relative" ref={notifRef}>
        <button
          onClick={() => setShowNotifs(!showNotifs)}
          className="relative p-2 hover:bg-slate-50 border-[1.5px] border-slate-900 rounded-xl text-slate-800 transition-all shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] hover:-translate-y-[1px] hover:shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] active:translate-y-[1px]"
        >
          <Bell size={16} />
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-rose-500 rounded-full border border-slate-950" />
        </button>

        <AnimatePresence>
          {showNotifs && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 mt-3 w-80 bg-white border-2 border-slate-900 rounded-2xl shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] z-50 p-4"
            >
              <div className="flex items-center justify-between pb-2.5 border-b border-slate-200 mb-2">
                <span className="text-[12px] font-black uppercase tracking-wider text-slate-850">Study Notifications</span>
                <span className="text-[10px] font-black text-blue-600 cursor-pointer hover:underline">Mark read</span>
              </div>
              <div className="space-y-2.5 max-h-64 overflow-y-auto">
                {mockNotifs.map(n => {
                  const Icon = n.icon;
                  return (
                    <div key={n.id} className="flex gap-3 items-start p-2 hover:bg-slate-50 rounded-xl transition-all border border-transparent hover:border-slate-100">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 border border-slate-900 ${n.bg}`}>
                        <Icon size={14} className="text-slate-900" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] font-bold text-slate-700 leading-normal">{n.text}</p>
                        <p className="text-[9px] font-semibold text-slate-400 mt-1">{n.time}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
