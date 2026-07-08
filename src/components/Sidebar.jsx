import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Calendar, MessageSquare, BarChart3,
  BookOpen, Settings, HelpCircle, Zap, X, ChevronRight, ChevronLeft, LogOut
} from 'lucide-react';

const nav = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/planner', icon: Calendar, label: 'Study Planner' },
  { to: '/chat', icon: MessageSquare, label: 'Ask Doubt' },
  { to: '/analytics', icon: BarChart3, label: 'Analytics' },
];
const secondary = [
  { to: '/settings', icon: Settings, label: 'Settings' },
  { to: '/help', icon: HelpCircle, label: 'Help' },
];

function SidebarContent({ onClose, isCollapsed, toggleCollapse }) {
  return (
    <div className="flex flex-col h-full bg-[#FAF9F5] relative">
      {/* Absolute Collapse Button floating on the right border */}
      <button
        onClick={toggleCollapse}
        className="hidden lg:flex absolute -right-3.5 top-5 w-7 h-7 bg-white border-2 border-slate-900 rounded-full text-slate-800 items-center justify-center transition-all shadow-[1.5px_1.5px_0px_0px_rgba(15,23,42,1)] active:translate-y-[1px] active:shadow-[0px_0px_0px_0px] hover:bg-slate-50 z-50"
      >
        {isCollapsed ? <ChevronRight size={13} strokeWidth={3} /> : <ChevronLeft size={13} strokeWidth={3} />}
      </button>

      {/* Logo container */}
      <div className={`flex items-center h-16 border-b-[1.5px] border-slate-900 flex-shrink-0 bg-white ${isCollapsed ? 'justify-center px-0' : 'justify-between px-4'}`}>
        <NavLink to="/" className="flex items-center gap-2" onClick={onClose}>
          <div className="w-8.5 h-8.5 bg-blue-400 border-[1.5px] border-slate-900 rounded-xl flex items-center justify-center flex-shrink-0 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
            <Zap size={14} className="text-slate-900 fill-slate-900" strokeWidth={2.5} />
          </div>
          {!isCollapsed && (
            <div className="flex items-center gap-1">
              <span className="font-black text-[16px] tracking-tight text-slate-950">Study</span>
              <span className="bg-yellow-300 text-slate-950 border-[1.5px] border-slate-900 rounded-lg text-[9px] font-black px-1.5 py-0.5 shadow-[1px_1px_0px_0px_rgba(15,23,42,1)] uppercase">
                AI
              </span>
            </div>
          )}
        </NavLink>

        {/* Mobile close button only */}
        <button onClick={onClose} className="lg:hidden p-1.5 hover:bg-slate-100 border-[1.5px] border-slate-900 rounded-lg text-slate-800">
          <X size={15} />
        </button>
      </div>

      {/* Current subject pill (only if not collapsed) */}
      {!isCollapsed && (
        <div className="px-4 py-4 flex-shrink-0">
          <div className="bg-white border-2 border-slate-900 rounded-2xl p-3 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]">
            <div className="flex items-center gap-1.5 mb-1">
              <BookOpen size={13} className="text-blue-600" />
              <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest">Active Subject</span>
            </div>
            <p className="text-[13px] font-bold text-slate-950 mb-2 truncate">Data Structures & Algo</p>
            <div className="relative h-2.5 bg-slate-100 border-2 border-slate-900 rounded-full overflow-hidden">
              <div className="absolute inset-y-0 left-0 bg-blue-500 rounded-full bar-fill" style={{ width: '68%' }} />
            </div>
            <div className="flex justify-between items-center mt-1.5 text-[11px] font-semibold text-slate-600">
              <span>68% complete</span>
            </div>
          </div>
        </div>
      )}

      {/* Mini indicator if collapsed */}
      {isCollapsed && (
        <div className="flex justify-center py-4 flex-shrink-0">
          <div className="w-8 h-8 rounded-full bg-blue-100 border-2 border-slate-900 flex items-center justify-center font-bold text-slate-800 text-[11px] shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] cursor-default" title="DSA (68%)">
            68%
          </div>
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 px-3 overflow-y-auto pt-3">
        {!isCollapsed && (
          <p className="px-3 mb-2 text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Menu</p>
        )}
        {nav.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center rounded-xl text-[13px] font-bold mb-2 transition-all duration-150 border-2 ${isActive
                ? 'bg-blue-400 text-slate-900 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white border-transparent'
              } ${isCollapsed ? 'justify-center p-2.5' : 'px-3.5 py-2.5 gap-3'}`
            }
            title={isCollapsed ? label : undefined}
          >
            {({ isActive }) => (
              <>
                <Icon size={16} strokeWidth={isActive ? 2.5 : 2} className="flex-shrink-0" />
                {!isCollapsed && <span>{label}</span>}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Bottom */}
      <div className="px-3 pb-5 pt-3 border-t-2 border-slate-950 bg-white flex-shrink-0">
        {secondary.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center rounded-xl text-[13px] font-bold mb-1.5 transition-all duration-150 border-2 ${isActive ? 'bg-slate-100 text-slate-900 border-slate-950' : 'text-slate-500 hover:text-slate-900 border-transparent'
              } ${isCollapsed ? 'justify-center p-2.5' : 'px-3 py-2 gap-3'}`
            }
            title={isCollapsed ? label : undefined}
          >
            <Icon size={15} className="flex-shrink-0" />
            {!isCollapsed && <span>{label}</span>}
          </NavLink>
        ))}

        {/* Logout Link */}
        <NavLink
          to="/login"
          onClick={onClose}
          className={`flex items-center rounded-xl text-[13px] font-bold mb-3 transition-all duration-150 border-2 text-rose-600 border-transparent hover:bg-rose-50 ${isCollapsed ? 'justify-center p-2.5' : 'px-3 py-2 gap-3'}`}
          title={isCollapsed ? 'Logout' : undefined}
        >
          <LogOut size={15} className="flex-shrink-0" />
          {!isCollapsed && <span>Logout</span>}
        </NavLink>

        {/* User Card */}
        <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3 bg-slate-50 border-2 border-slate-900 p-2 rounded-xl shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]'}`}>
          <div className="w-8 h-8 rounded-full bg-yellow-400 border-2 border-slate-900 flex items-center justify-center text-slate-900 text-[11px] font-black flex-shrink-0 shadow-[1px_1px_0px_0px_rgba(15,23,42,1)]">SK</div>
          {!isCollapsed && (
            <div className="min-w-0 flex-1">
              <p className="text-[12px] font-black text-slate-900 truncate">Saurav Kumar</p>
              <p className="text-[10px] font-bold text-blue-600">Pro Plan</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Sidebar({ open, onClose, isCollapsed, toggleCollapse }) {
  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className={`hidden lg:flex flex-col h-screen bg-[#FAF9F5] border-r-2 border-slate-900 fixed top-0 left-0 z-40 transition-all duration-300 ${isCollapsed ? 'w-[72px]' : 'w-[220px] xl:w-[240px]'
          }`}
      >
        <SidebarContent onClose={() => { }} isCollapsed={isCollapsed} toggleCollapse={toggleCollapse} />
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 lg:hidden"
              onClick={onClose}
            />
            <motion.aside
              initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="fixed top-0 left-0 bottom-0 w-[260px] bg-[#FAF9F5] border-r-2 border-slate-900 z-50 lg:hidden shadow-[4px_0px_0px_0px_rgba(15,23,42,1)]"
            >
              <SidebarContent onClose={onClose} isCollapsed={false} toggleCollapse={() => { }} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
