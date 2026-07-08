import { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

export default function AppLayout({ children, title, subtitle, noScroll = false }) {
  const [open, setOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(() => {
    const saved = localStorage.getItem('sidebar_collapsed');
    return saved === 'true';
  });

  const toggleCollapse = () => {
    setIsCollapsed(prev => {
      const next = !prev;
      localStorage.setItem('sidebar_collapsed', String(next));
      return next;
    });
  };

  return (
    <div className={`min-h-screen bg-[#FAF9F5] text-slate-900 selection:bg-yellow-250 ${noScroll ? 'h-screen overflow-hidden' : ''}`}>
      <Sidebar
        open={open}
        onClose={() => setOpen(false)}
        isCollapsed={isCollapsed}
        toggleCollapse={toggleCollapse}
      />
      <div
        className={`flex flex-col min-h-screen transition-all duration-300 ${isCollapsed ? 'lg:pl-[72px]' : 'lg:pl-[220px] xl:pl-[240px]'
          } ${noScroll ? 'h-screen overflow-hidden' : ''}`}
      >
        <Topbar onMenuClick={() => setOpen(true)} title={title} subtitle={subtitle} />
        <main className={`flex-grow ${noScroll ? 'p-0 max-w-none w-full h-[calc(100vh-64px)] overflow-hidden' : 'p-4 sm:p-6 lg:p-8 max-w-[1400px] w-full mx-auto'}`}>
          {children}
        </main>
      </div>
    </div>
  );
}
