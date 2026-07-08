import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { fadeUp, stagger, scaleIn, viewportConfig } from '../lib/motion';
import {
  Zap, ArrowRight, Brain, MessageSquare, BarChart3, Target,
  Upload, TrendingUp, CheckCircle, Star, Sparkles, Play,
  ChevronRight, Menu, X, Shield, Clock, BookOpen
} from 'lucide-react';

/* ─── Scroll-Revealing Big Text Component ─────────────────────────────────── */
function ScrollRevealText({ text }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Transform word scale and rotation as scroll progresses
  const y = useTransform(scrollYProgress, [0, 0.4], [100, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.35], [0, 1]);
  const scale = useTransform(scrollYProgress, [0, 0.4], [0.85, 1]);

  return (
    <div ref={containerRef} className="overflow-hidden py-4">
      <motion.h2
        style={{ y, opacity, scale }}
        className="text-[44px] sm:text-[60px] lg:text-[76px] font-black text-slate-900 tracking-[-0.04em] leading-[1.05]"
      >
        {text}
      </motion.h2>
    </div>
  );
}

/* ─── Navbar ─────────────────────────────────────────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md border-b-[1.5px] border-slate-900 shadow-[0_3px_0px_0px_rgba(15,23,42,1)]' : 'bg-transparent'
          }`}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8.5 h-8.5 bg-blue-400 border-[1.5px] border-slate-900 rounded-xl flex items-center justify-center flex-shrink-0 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
              <Zap size={14} className="text-slate-900 fill-slate-900" strokeWidth={2.5} />
            </div>
            <div className="flex items-center gap-1">
              <span className="font-black text-[17px] text-slate-950 tracking-tight">Study</span>
              <span className="bg-yellow-300 text-slate-950 border-[1.5px] border-slate-900 rounded-lg text-[9px] font-black px-1.5 py-0.5 shadow-[1px_1px_0px_0px_rgba(15,23,42,1)] uppercase">
                AI
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {['Features', 'How it works', 'Pricing'].map(l => (
              <a
                key={l} href={`#${l.toLowerCase().replace(/\s+/g, '-')}`}
                className="px-4 py-1.5 text-[13px] font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all"
              >{l}</a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link to="/dashboard" className="text-[13px] font-extrabold text-slate-500 hover:text-slate-900 transition-colors">Sign in</Link>
            <Link to="/dashboard" className="brutal-btn-dark !py-1.5 !px-4 !text-[13px]">
              Get started <ArrowRight size={13} />
            </Link>
          </div>

          <button onClick={() => setMobileOpen(v => !v)} className="md:hidden p-2 border-[1.5px] border-slate-900 rounded-xl bg-white hover:bg-slate-50 transition-colors">
            {mobileOpen ? <X size={18} className="text-slate-900" /> : <Menu size={18} className="text-slate-900" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed top-16 left-0 right-0 z-40 bg-[#FAF9F5] border-b-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] md:hidden"
          >
            <div className="px-5 py-4 space-y-1">
              {['Features', 'How it works', 'Pricing'].map(l => (
                <a key={l} href={`#${l.toLowerCase().replace(/\s+/g, '-')}`}
                  className="block px-3 py-2.5 text-[14px] font-bold text-slate-700 hover:text-slate-900 hover:bg-white border-2 border-transparent hover:border-slate-900 hover:rounded-xl transition-all"
                  onClick={() => setMobileOpen(false)}
                >{l}</a>
              ))}
              <div className="border-t-2 border-slate-200 pt-3 mt-3 flex flex-col gap-2">
                <Link to="/dashboard" className="text-center py-2.5 text-[14px] font-bold text-slate-700 hover:bg-white border-2 border-slate-900 rounded-xl transition-all" onClick={() => setMobileOpen(false)}>Sign in</Link>
                <Link to="/dashboard" className="brutal-btn-dark justify-center" onClick={() => setMobileOpen(false)}>Get started <ArrowRight size={14} /></Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ─── Hero ────────────────────────────────────────────────────────────────── */
function Hero() {
  const [m, setM] = useState(false);
  useEffect(() => { setTimeout(() => setM(true), 80); }, []);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center pt-24 pb-20 px-5 relative overflow-hidden bg-transparent">
      <div className="relative max-w-4xl mx-auto text-center z-10">
        {/* Pill */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 bg-yellow-100 border-[1.5px] border-slate-900 rounded-full px-4.5 py-1.5 mb-8 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"
        >
          <div className="w-2 h-2 bg-yellow-400 border border-slate-900 rounded-full animate-ping" />
          <span className="text-[12px] font-extrabold text-slate-900 tracking-wider uppercase">Interactive AI study buddy is here!</span>
          <ChevronRight size={13} className="text-slate-900" />
        </motion.div>

        {/* Headline */}
        <div className="overflow-hidden mb-1">
          <motion.h1
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-[56px] sm:text-[76px] lg:text-[96px] font-black text-slate-900 tracking-[-0.04em] leading-[0.98]"
          >
            Study smarter,
          </motion.h1>
        </div>
        <div className="overflow-hidden mb-8">
          <motion.h1
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="text-[56px] sm:text-[76px] lg:text-[96px] font-black text-blue-500 tracking-[-0.04em] leading-[0.98]"
          >
            not harder.
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="text-[16px] sm:text-[19px] text-slate-600 max-w-xl mx-auto font-medium leading-[1.7] mb-10"
        >
          We parse your messy syllabus, format daily study tasks, and explain your toughest doubts. Like a personal teacher, but inside your screen!
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14"
        >
          <Link to="/dashboard" className="brutal-btn-blue text-[16px] py-3.5 px-8 w-full sm:w-auto">
            Try it for free <ArrowRight size={16} />
          </Link>
          <Link to="/chat" className="brutal-btn-white text-[16px] py-3.5 px-8 w-full sm:w-auto">
            <Play size={14} className="fill-slate-900" /> Watch demo
          </Link>
        </motion.div>

        {/* Trust block */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.56 }}
          className="flex items-center justify-center gap-3 text-[13px] text-slate-500 font-bold flex-wrap bg-white/70 border-[1.5px] border-slate-900 p-3.5 rounded-2xl shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]"
        >
          <div className="flex -space-x-1.5">
            {['#6366f1', '#2563eb', '#10b981', '#f59e0b', '#ec4899'].map((c, i) => (
              <div key={i} className="w-7 h-7 rounded-full border-2 border-slate-900 flex-shrink-0" style={{ background: c }} />
            ))}
          </div>
          <span>Trusted by <strong className="text-slate-900 text-[14px]">12,000+</strong> students</span>
          <span className="w-1.5 h-1.5 rounded-full bg-slate-900" />
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map(i => <Star key={i} size={13} className="fill-amber-400 text-slate-900" strokeWidth={1.5} />)}
            <span className="font-extrabold text-slate-900">4.9 rating</span>
          </div>
        </motion.div>

        {/* Hero preview card */}
        <motion.div
          initial={{ opacity: 0, y: 48, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 relative"
        >
          <div className="bg-white rounded-3xl border-[1.5px] border-slate-900 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] overflow-hidden text-left mx-auto max-w-3xl">
            {/* Window bar */}
            <div className="bg-slate-50 border-b-[1.5px] border-slate-900 px-4 py-3 flex items-center justify-between">
              <div className="flex gap-1.5">
                <div className="w-3.5 h-3.5 rounded-full bg-red-400 border border-slate-900" />
                <div className="w-3.5 h-3.5 rounded-full bg-amber-400 border border-slate-900" />
                <div className="w-3.5 h-3.5 rounded-full bg-green-400 border border-slate-900" />
              </div>
              <div className="bg-white border-[1.5px] border-slate-900 rounded-lg px-4 py-1 text-[11px] font-bold text-slate-700 flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-green-400 border border-slate-955" /> app.studyai.com
              </div>
              <div className="w-12 h-2" />
            </div>
            {/* Content */}
            <div className="flex min-h-[280px]">
              {/* Mini sidebar */}
              <div className="w-40 border-r-[1.5px] border-slate-900 bg-[#FAF9F5] p-3 flex-shrink-0 hidden sm:block">
                {['Dashboard', 'Study Planner', 'Ask Doubt', 'Analytics'].map((l, i) => (
                  <div key={l} className={`flex items-center gap-2 px-3 py-2 rounded-xl mb-1.5 text-[11px] font-extrabold border-[1.5px] ${i === 0 ? 'bg-blue-455 text-slate-900 border-slate-900' : 'text-slate-400 border-transparent'}`}>
                    <div className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-slate-900' : 'bg-slate-200'}`} />
                    {l}
                  </div>
                ))}
              </div>
              {/* Dashboard preview */}
              <div className="flex-1 p-5 bg-[#FAF9F5]/40">
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {[['Study Hours', '24h', 'bg-blue-200'], ['Topics Done', '18/26', 'bg-emerald-200'], ['Streak', '🔥 12', 'bg-amber-200']].map(([l, v, bg]) => (
                    <div key={l} className={`bg-white rounded-2xl border-[1.5px] border-slate-900 p-3 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]`}>
                      <div className="text-[9px] font-bold text-slate-400 mb-1">{l}</div>
                      <div className={`text-[14px] font-black inline-block px-1.5 py-0.5 rounded border border-slate-900 ${bg}`}>{v}</div>
                    </div>
                  ))}
                </div>
                <div className="bg-white rounded-2xl border-[1.5px] border-slate-900 p-4 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]">
                  <div className="text-[12px] font-black text-slate-900 mb-3 uppercase tracking-wider">Today's Schedule</div>
                  {[['Arrays & Strings', '9:00 AM', true], ['Binary Search', '11:00 AM', false]].map(([t, ti, done]) => (
                    <div key={t} className="flex items-center gap-3.5 mb-2">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 border-[1.5px] border-slate-900 ${done ? 'bg-emerald-400' : 'bg-white'}`}>
                        {done && <CheckCircle size={10} className="text-slate-900 fill-slate-900" />}
                      </div>
                      <span className={`text-[11px] font-bold flex-1 ${done ? 'line-through text-slate-400' : 'text-slate-800'}`}>{t}</span>
                      <span className="text-[10px] font-semibold text-slate-400">{ti}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          {/* Floating badge */}
          <motion.div
            animate={{ y: [0, -8, 0] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -right-3 sm:-right-8 top-10 bg-yellow-300 border-[1.5px] border-slate-900 rounded-2xl px-4 py-2.5 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] hidden sm:flex items-center gap-2.5 z-20"
          >
            <div className="w-8 h-8 bg-white border-[1.5px] border-slate-900 rounded-lg flex items-center justify-center flex-shrink-0">
              <TrendingUp size={14} className="text-slate-900" />
            </div>
            <div>
              <div className="text-[11px] font-black text-slate-900">Readiness +22%</div>
              <div className="text-[10px] font-bold text-slate-700">vs last week</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Scroll-Revealing Interactive Step Component ───────────────────────────── */
function ScrollRevealStep({ stepNumber, badgeText, badgeColor, titleText, children, isLeft }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end center"]
  });

  // Calculate transforms for the text and widget
  const textY = useTransform(scrollYProgress, [0.1, 0.45], [50, 0]);
  const textOpacity = useTransform(scrollYProgress, [0.1, 0.4], [0, 1]);
  const textScale = useTransform(scrollYProgress, [0.1, 0.45], [0.95, 1]);

  const widgetY = useTransform(scrollYProgress, [0.15, 0.5], [60, 0]);
  const widgetOpacity = useTransform(scrollYProgress, [0.15, 0.45], [0, 1]);
  const widgetScale = useTransform(scrollYProgress, [0.15, 0.5], [0.9, 1]);

  return (
    <div ref={containerRef} className="py-12 flex flex-col md:flex-row items-center gap-10 md:gap-20 relative">
      {/* Step Indicator Node on Timeline Line (Visible on desktop) */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full border-[1.5px] border-slate-900 bg-white shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] hidden md:flex items-center justify-center font-black text-[13px] text-slate-900 z-20">
        {stepNumber}
      </div>

      {/* Text column */}
      <div className={`flex-1 flex flex-col justify-center text-left ${isLeft ? 'md:order-1 md:pr-12' : 'md:order-2 md:pl-12'}`}>
        <motion.div style={{ y: textY, opacity: textOpacity, scale: textScale }} className="space-y-4">
          <div className="flex items-center gap-2">
            <span className={`cartoon-badge ${badgeColor}`}>
              Step {stepNumber}
            </span>
            <span className="font-extrabold text-[12px] text-slate-500 uppercase tracking-widest">{badgeText}</span>
          </div>
          <h3 className="text-[32px] sm:text-[42px] lg:text-[50px] font-black text-slate-900 tracking-[-0.03em] leading-[1.1]">
            {titleText}
          </h3>
        </motion.div>
      </div>

      {/* Widget column */}
      <div className={`flex-1 w-full flex justify-center items-center ${isLeft ? 'md:order-2' : 'md:order-1'}`}>
        <motion.div style={{ y: widgetY, opacity: widgetOpacity, scale: widgetScale }} className="w-full max-w-sm">
          {children}
        </motion.div>
      </div>
    </div>
  );
}

/* ─── Study Path Widget ─────────────────────────────────────────────────────── */
function StudyPathWidget() {
  return (
    <div className="bg-white border-[1.5px] border-slate-900 rounded-3xl p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] text-left relative overflow-hidden">
      <div className="flex items-center gap-2 pb-3.5 border-b-[1.5px] border-slate-900 mb-4">
        <div className="w-6 h-6 bg-blue-100 border border-slate-900 rounded-lg flex items-center justify-center">
          <BookOpen size={12} className="text-slate-900" />
        </div>
        <span className="text-[12px] font-black text-slate-900 uppercase tracking-wide">Daily Planner</span>
      </div>

      <div className="relative pl-7 space-y-5">
        {/* Connector line */}
        <div className="absolute left-3 top-2 bottom-2 w-[1.5px] border-l-[1.5px] border-dashed border-slate-900" />

        {[
          { title: "Review Syllabus & Intro", status: "completed", desc: "Upload completed. AI generated 12 milestones.", bg: "bg-emerald-300" },
          { title: "Day 1: Array Manipulation", status: "completed", desc: "Completed 3 interactive practice tasks.", bg: "bg-emerald-300" },
          { title: "Day 2: Binary Search Patterns", status: "active", desc: "Current focus: 4 practice problems remaining.", bg: "bg-yellow-300" },
          { title: "Day 3: Hash Tables & Sets", status: "pending", desc: "Upcoming milestone.", bg: "bg-slate-100" }
        ].map((item, idx) => (
          <div key={idx} className="relative group">
            {/* Status dot */}
            <div className={`absolute -left-[23px] top-1 w-[12px] h-[12px] rounded-full border-[1.5px] border-slate-900 flex items-center justify-center ${item.status === 'completed' ? 'bg-emerald-400' : item.status === 'active' ? 'bg-yellow-300 animate-pulse' : 'bg-white'}`} />

            <div className="space-y-0.5">
              <h4 className="text-[13px] font-black text-slate-900 flex items-center gap-1.5">
                {item.title}
                {item.status === 'completed' && <CheckCircle size={11} className="text-emerald-600 fill-emerald-200" />}
              </h4>
              <p className="text-[11px] text-slate-400 font-semibold">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Doubt Chat Widget ─────────────────────────────────────────────────────── */
function ChatDoubtWidget() {
  const [messages, setMessages] = useState([]);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    let active = true;
    const runAnimation = async () => {
      if (!active) return;
      setMessages([]);
      setTyping(false);

      await new Promise(r => setTimeout(r, 1000));
      if (!active) return;
      setMessages([{ sender: 'user', text: "How does binary search work in simple terms?" }]);

      await new Promise(r => setTimeout(r, 1200));
      if (!active) return;
      setTyping(true);

      await new Promise(r => setTimeout(r, 1800));
      if (!active) return;
      setTyping(false);
      setMessages(prev => [
        ...prev,
        {
          sender: 'ai',
          text: "Binary Search is a divide-and-conquer algorithm. Instead of checking every item, it splits the list in half. If the key is less than the midpoint, search the left half. Else search the right.",
          code: "mid = low + (high - low) / 2"
        }
      ]);

      await new Promise(r => setTimeout(r, 5000));
      if (active) {
        runAnimation();
      }
    };

    runAnimation();
    return () => { active = false; };
  }, []);

  return (
    <div className="bg-white border-[1.5px] border-slate-900 rounded-3xl p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] text-left relative overflow-hidden h-[285px] flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between pb-3.5 border-b-[1.5px] border-slate-900 mb-4 flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-violet-100 border border-slate-900 rounded-lg flex items-center justify-center">
            <MessageSquare size={12} className="text-slate-900" />
          </div>
          <span className="text-[12px] font-black text-slate-900 uppercase tracking-wide">Doubt Solver</span>
        </div>
        <div className="flex gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-slate-200 border border-slate-900" />
          <span className="w-1.5 h-1.5 rounded-full bg-slate-200 border border-slate-900" />
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-3 overflow-y-auto pr-1 text-[11px] font-bold">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-2xl border-[1.5px] border-slate-900 px-3 py-2 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] ${m.sender === 'user' ? 'bg-violet-200 text-slate-900' : 'bg-slate-50 text-slate-800'}`}>
              <p className="leading-relaxed">{m.text}</p>
              {m.code && (
                <pre className="mt-2 p-1.5 bg-slate-900 text-slate-100 font-mono text-[9px] rounded-lg border border-slate-900 overflow-x-auto">
                  <code>{m.code}</code>
                </pre>
              )}
            </div>
          </div>
        ))}

        {typing && (
          <div className="flex justify-start">
            <div className="bg-slate-50 border-[1.5px] border-slate-900 rounded-2xl px-3 py-2 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] flex gap-1 items-center">
              <span className="typing-dot" />
              <span className="typing-dot" />
              <span className="typing-dot" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Score Progress Widget ─────────────────────────────────────────────────── */
function ScoreTrackerWidget() {
  const [score, setScore] = useState(35);

  useEffect(() => {
    let active = true;
    const runScoreAnimation = async () => {
      if (!active) return;
      setScore(35);

      await new Promise(r => setTimeout(r, 1500));
      if (!active) return;

      let current = 35;
      const interval = setInterval(() => {
        if (!active) {
          clearInterval(interval);
          return;
        }
        current += 1;
        if (current >= 100) {
          current = 100;
          clearInterval(interval);
        }
        setScore(current);
      }, 20);

      await new Promise(r => setTimeout(r, 5000));
      if (active) {
        runScoreAnimation();
      }
    };

    runScoreAnimation();
    return () => { active = false; };
  }, []);

  const radius = 38;
  const strokeWidth = 8;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="bg-white border-[1.5px] border-slate-900 rounded-3xl p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] text-left relative overflow-hidden">
      <div className="flex items-center gap-2 pb-3.5 border-b-[1.5px] border-slate-900 mb-4">
        <div className="w-6 h-6 bg-emerald-100 border border-slate-900 rounded-lg flex items-center justify-center">
          <TrendingUp size={12} className="text-slate-900" />
        </div>
        <span className="text-[12px] font-black text-slate-900 uppercase tracking-wide">Exam Readiness</span>
      </div>

      <div className="flex items-center justify-around gap-4 py-2">
        {/* Radial Progress Wheel */}
        <div className="relative w-24 h-24 flex items-center justify-center flex-shrink-0">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="48" cy="48" r={radius}
              className="text-slate-100 fill-none stroke-current"
              strokeWidth={strokeWidth}
            />
            <circle
              cx="48" cy="48" r={radius}
              className="text-emerald-400 fill-none stroke-current transition-all duration-100"
              strokeWidth={strokeWidth}
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-[18px] font-black text-slate-900">{score}%</span>
            <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider">Ready</span>
          </div>
        </div>

        {/* Breakdown Stats */}
        <div className="space-y-2">
          <div>
            <div className="text-[9px] font-black text-slate-400 uppercase">Correctness</div>
            <div className="text-[12px] font-black text-slate-900 flex items-center gap-1">
              <span>High (92%)</span>
              <CheckCircle size={11} className="text-emerald-500 fill-emerald-100" />
            </div>
          </div>
          <div>
            <div className="text-[9px] font-black text-slate-400 uppercase">Daily Streak</div>
            <div className="text-[12px] font-black text-slate-900 flex items-center gap-1">
              <span>🔥 12 Days</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Scroll revealing section ────────────────────────────────────────────── */
function BigScrollSection() {
  return (
    <section className="py-24 bg-transparent px-5 relative overflow-hidden">
      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section title/header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <div className="cartoon-badge bg-blue-100 mb-4">Mastery Flow</div>
          <h2 className="text-[36px] sm:text-[48px] font-black text-slate-900 tracking-tight leading-tight">
            Designed for high scores
          </h2>
          <p className="text-[15px] font-bold text-slate-500 mt-2">
            AI-driven learning loops to elevate your knowledge retention.
          </p>
        </div>

        {/* Timeline Path Line (Visible on desktop) */}
        <div className="absolute left-1/2 top-[240px] bottom-[100px] w-[2px] border-l-2 border-dashed border-slate-900/40 hidden md:block -translate-x-1/2" />

        <div className="space-y-16 relative">
          <ScrollRevealStep
            stepNumber="01"
            badgeText="Step 1"
            badgeColor="bg-blue-200"
            titleText="Build your daily study path."
            isLeft={true}
          >
            <StudyPathWidget />
          </ScrollRevealStep>

          <ScrollRevealStep
            stepNumber="02"
            badgeText="Step 2"
            badgeColor="bg-violet-200"
            titleText="Ask and clear doubts instantly."
            isLeft={false}
          >
            <ChatDoubtWidget />
          </ScrollRevealStep>

          <ScrollRevealStep
            stepNumber="03"
            badgeText="Step 3"
            badgeColor="bg-emerald-200"
            titleText="Watch your score reach 100%."
            isLeft={true}
          >
            <ScoreTrackerWidget />
          </ScrollRevealStep>
        </div>
      </div>
    </section>
  );
}

/* ─── Features ────────────────────────────────────────────────────────────── */
function Features() {
  const features = [
    { icon: Brain, bg: 'bg-blue-200', title: 'AI Study Plans', desc: 'Drop in your syllabus PDF. We break it down into clean, daily chunks tailored to your final exam date.' },
    { icon: MessageSquare, bg: 'bg-violet-200', title: 'Interactive doubt help', desc: 'Ask tough questions. Get simplified breakdown answers, equations, or working code in seconds.' },
    { icon: BarChart3, bg: 'bg-emerald-200', title: 'Playful Progress Tracker', desc: 'Watch your learning metrics climb with fun heatmaps, active stats, and motivational streaks.' },
    { icon: Target, bg: 'bg-rose-200', title: 'Spaced Revision', desc: 'Automatic reminder pins prompt you to review critical topics right when your memory needs it.' },
    { icon: Upload, bg: 'bg-amber-200', title: 'Doc Parser', desc: 'Accepts handwritten notes, book chapters, or syllabi. We read the layout and index it instantly.' },
    { icon: TrendingUp, bg: 'bg-cyan-200', title: 'Readiness Metrics', desc: 'Get a clear percentage score showing how well you know the material, topic by topic.' },
  ];

  return (
    <section id="features" className="py-24 px-5 sm:px-8 bg-transparent">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="cartoon-badge bg-blue-100 mb-4">Core tools</div>
          <h2 className="text-[36px] sm:text-[48px] font-black text-slate-900 tracking-tight leading-tight mb-4">
            Study tools that keep you focused
          </h2>
          <p className="text-[16px] font-bold text-slate-500">Everything you need to learn efficiently, styled with absolute clarity.</p>
        </div>

        <motion.div
          variants={stagger} initial="hidden" whileInView="show" viewport={viewportConfig}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map(({ icon: Icon, bg, title, desc }) => (
            <motion.div key={title} variants={fadeUp}
              className="bg-white border-[1.5px] border-slate-900 rounded-2xl p-6.5 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] hover:-translate-y-1 hover:shadow-[5px_5px_0px_0px_rgba(15,23,42,1)] transition-all cursor-default"
            >
              <div className={`w-12 h-12 ${bg} border-[1.5px] border-slate-900 rounded-xl flex items-center justify-center mb-5 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]`}>
                <Icon size={22} className="text-slate-900" />
              </div>
              <h3 className="text-[17px] font-black text-slate-900 mb-2">{title}</h3>
              <p className="text-[14px] text-slate-500 font-semibold leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── How it works ────────────────────────────────────────────────────────── */
function HowItWorks() {
  const steps = [
    { n: '01', title: 'Drop your syllabus', desc: 'Upload a syllabus file or paste topics. The AI processes it instantly.', bg: 'bg-yellow-200' },
    { n: '02', title: 'AI generates schedule', desc: 'Get your customized planner with active milestones mapped out.', bg: 'bg-blue-200' },
    { n: '03', title: 'Practice and question', desc: 'Ask doubts in Ask Doubt box. Practice topics and review alerts.', bg: 'bg-emerald-200' },
    { n: '04', title: 'Crack your exams', desc: 'Enter test halls with 100% completion stats and confidence.', bg: 'bg-rose-200' },
  ];

  return (
    <section id="how-it-works" className="py-24 px-5 sm:px-8 bg-transparent">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-16">
          <div className="cartoon-badge bg-emerald-100 mb-4">Workflow</div>
          <h2 className="text-[36px] sm:text-[44px] font-black text-slate-900 tracking-tight leading-tight">
            How it works
          </h2>
        </div>
        <motion.div
          variants={stagger} initial="hidden" whileInView="show" viewport={viewportConfig}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {steps.map(({ n, title, desc, bg }) => (
            <motion.div key={n} variants={fadeUp} className="bg-[#FAF9F5] border-[1.5px] border-slate-900 rounded-2xl p-6 shadow-[2.5px_2.5px_0px_0px_rgba(15,23,42,1)] hover:-translate-y-0.5 hover:shadow-[3.5px_3.5px_0px_0px_rgba(15,23,42,1)] transition-all">
              <span className={`text-[12px] font-black px-2 py-0.5 border border-slate-900 rounded-md ${bg}`}>{n}</span>
              <h3 className="text-[16px] font-black text-slate-900 mt-4 mb-2">{title}</h3>
              <p className="text-[13px] text-slate-500 font-semibold leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Testimonials ────────────────────────────────────────────────────────── */
function Testimonials() {
  const reviews = [
    { name: 'Priya Sharma', role: 'IIT JEE Aspirant', text: 'The AI study plan was spot-on. I went from 60% to 89% in 6 weeks following StudyAI. The doubt assistant saved hours of googling.', avatar: '#6366f1', color: 'bg-blue-100' },
    { name: 'Arjun Mehta', role: 'CS Engineering, NIT', text: 'I used to waste time figuring out what to study next. Now my plan is right there. The streak keeps me incredibly motivated.', avatar: '#2563eb', color: 'bg-amber-100' },
    { name: 'Sneha Patel', role: 'UPSC Preparation', text: 'The analytics showed me which subjects I was neglecting. Fixed that, mock scores jumped 22 points. Absolutely worth it.', avatar: '#10b981', color: 'bg-emerald-100' },
    { name: 'Rahul Verma', role: 'NEET Aspirant', text: 'Spaced revision reminder pins are absolute gold. I do not forget formulas anymore. Highly recommend it to anyone.', avatar: '#ec4899', color: 'bg-rose-100' },
    { name: 'Kirti Sen', role: 'BITS Pilani Aspirant', text: 'Uploading raw book screenshots and getting instant explanations is magic. Saving me hours during late-night study sessions.', avatar: '#a855f7', color: 'bg-purple-100' },
    { name: 'Aman Gupta', role: 'CA Final Candidate', text: 'The schedule customizer adapted dynamically when I missed two days due to illness. Incredible study partner.', avatar: '#f97316', color: 'bg-orange-100' },
  ];

  // Duplicate to ensure seamless scrolling loop
  const duplicatedReviews = [...reviews, ...reviews, ...reviews];

  return (
    <section className="py-24 bg-transparent overflow-hidden">
      {/* Styles for LTR marquee */}
      <style>{`
        @keyframes marquee-ltr {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
        .animate-marquee-ltr {
          display: flex;
          width: max-content;
          animation: marquee-ltr 35s linear infinite;
        }
        .animate-marquee-ltr:hover {
          animation-play-state: paused;
        }
      `}</style>

      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-xl mx-auto mb-14">
          <div className="cartoon-badge bg-rose-100 mb-4">Reviews</div>
          <h2 className="text-[36px] sm:text-[44px] font-black text-slate-900 tracking-tight">Real student feedback</h2>
          <p className="text-[15px] font-bold text-slate-500 mt-2">Loved by thousands of students preparing for exams.</p>
        </div>
      </div>

      {/* Marquee Wrapper */}
      <div className="relative w-full flex items-center overflow-hidden py-4">
        {/* Soft edge blur overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#FAF9F5] to-transparent z-20 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#FAF9F5] to-transparent z-20 pointer-events-none" />

        <div className="animate-marquee-ltr gap-6 flex">
          {duplicatedReviews.map((review, index) => (
            <div
              key={index}
              className="bg-white border-[1.5px] border-slate-900 rounded-2xl p-6 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] w-[310px] sm:w-[360px] flex-shrink-0 flex flex-col justify-between hover:translate-y-[-2px] hover:shadow-[5px_5px_0px_0px_rgba(15,23,42,1)] transition-all cursor-default"
            >
              <div>
                <div className="flex gap-0.5 mb-3.5">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} size={13} className="fill-amber-400 text-slate-900" strokeWidth={1.5} />)}
                </div>
                <p className="text-[13px] font-bold text-slate-700 leading-relaxed mb-5">"{review.text}"</p>
              </div>
              <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
                <div className="w-9 h-9 rounded-full border-[1.5px] border-slate-900 flex items-center justify-center text-white text-[11px] font-extrabold flex-shrink-0" style={{ background: review.avatar }}>
                  {review.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="text-[12px] font-black text-slate-900">{review.name}</p>
                  <p className="text-[11px] font-semibold text-slate-400">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Pricing ─────────────────────────────────────────────────────────────── */
function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);

  const plans = [
    { name: 'Free', price: '₹0', period: '/forever', desc: 'Get started for free', features: ['5 AI plans/month', '50 doubt questions', 'Basic metrics', 'Mobile app'], featured: false },
    { name: 'Pro', price: isAnnual ? '₹2,400' : '₹299', period: isAnnual ? '/year' : '/month', desc: isAnnual ? 'Save 33% annually!' : 'For serious preparation', features: ['Unlimited AI plans', 'Unlimited doubts', 'Full analytics', 'Notes upload (100MB)', 'Priority AI answers', 'Daily summaries'], featured: true },
    { name: 'Group', price: isAnnual ? '₹4,000' : '₹499', period: isAnnual ? '/year' : '/month', desc: isAnnual ? 'Save 33% annually!' : 'For study teams', features: ['Everything in Pro', 'Up to 10 members', 'Group metrics', 'Shared plans', 'Mentor access', 'Dedicated support'], featured: false },
  ];

  return (
    <section id="pricing" className="py-24 px-5 sm:px-8 bg-transparent">
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-14">
          <div className="cartoon-badge bg-yellow-100 mb-4">Pricing</div>
          <h2 className="text-[36px] sm:text-[44px] font-black text-slate-900 tracking-tight mb-3">Simple, honest pricing</h2>
          <p className="text-[15px] font-bold text-slate-400 mb-6">Start free. Upgrade when you're ready.</p>

          {/* Monthly / Annual Billing Toggle Switch */}
          <div className="inline-flex items-center gap-3 bg-[#FAF9F5] border-[1.5px] border-slate-900 p-1.5 rounded-2xl shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-4 py-1.5 border-[1.5px] rounded-xl text-[12px] font-black transition-all ${!isAnnual ? 'bg-slate-900 border-slate-900 text-white shadow-sm' : 'bg-transparent border-transparent text-slate-500'}`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-4 py-1.5 border-[1.5px] rounded-xl text-[12px] font-black transition-all ${isAnnual ? 'bg-slate-900 border-slate-900 text-white shadow-sm' : 'bg-transparent border-transparent text-slate-500'}`}
            >
              Yearly <span className="text-[10px] text-yellow-500 font-extrabold ml-1">(-33%)</span>
            </button>
          </div>
        </div>

        <motion.div
          variants={stagger} initial="hidden" whileInView="show" viewport={viewportConfig}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {plans
            .sort((a, b) => {
              // Shifting sort order based on annual selection to demonstrate visual card swapping
              if (isAnnual) {
                return b.featured ? 1 : a.featured ? -1 : 0;
              }
              return 0; // standard sequential billing layout
            })
            .map(({ name, price, period, desc, features, featured }) => (
              <motion.div
                layout
                key={name}
                transition={{ type: 'spring', damping: 20, stiffness: 120 }}
                className={`rounded-2xl p-7 border-[1.5px] border-slate-900 relative ${featured ? 'bg-yellow-300 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]' : 'bg-[#FAF9F5] shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]'}`}
              >
                {featured && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="bg-slate-900 text-white text-[10px] font-black uppercase tracking-wider px-3.5 py-1 rounded-full border-[1.5px] border-slate-900">Best Pick</span>
                  </div>
                )}
                <p className="text-[11px] font-black uppercase tracking-widest text-slate-550 mb-2">{name}</p>
                <div className="flex items-baseline gap-1 mb-1">
                  <span className="text-[38px] font-black tracking-tight text-slate-900">{price}</span>
                  <span className="text-[12px] font-bold text-slate-500">{period}</span>
                </div>
                <p className="text-[13px] font-bold text-[#4b5563] mb-6 min-h-[1.5rem]">{desc}</p>
                <Link to={`/checkout?plan=${name} Plan&price=${price}&period=${period}`} className="w-full brutal-btn-dark py-3 justify-center mb-6">
                  Get started
                </Link>
                <ul className="space-y-3 pt-4 border-t border-slate-900/10">
                  {features.map(f => (
                    <li key={f} className="flex items-start gap-2 text-[12px] font-bold text-slate-700">
                      <CheckCircle size={14} className="mt-0.5 text-slate-900 flex-shrink-0 fill-slate-900" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Footer ──────────────────────────────────────────────────────────────── */
function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 2000);
  };

  return (
    <footer className="bg-slate-900 text-white px-5 sm:px-8 pt-16 pb-10">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-14">

          {/* Logo, Description & Newsletter */}
          <div className="col-span-1 md:col-span-2 lg:col-span-2 space-y-5">
            <div className="flex items-center gap-2">
              <div className="w-8.5 h-8.5 bg-blue-400 border-[1.5px] border-slate-900 rounded-xl flex items-center justify-center flex-shrink-0 shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]">
                <Zap size={14} className="text-slate-900 fill-slate-900" />
              </div>
              <div className="flex items-center gap-1">
                <span className="font-black text-[17px] text-white tracking-tight">Study</span>
                <span className="bg-yellow-300 text-slate-950 border-[1.5px] border-slate-900 rounded-lg text-[9px] font-black px-1.5 py-0.5 shadow-[1px_1px_0px_0px_rgba(255,255,255,1)] uppercase">
                  AI
                </span>
              </div>
            </div>
            <p className="text-[13px] text-slate-400 leading-[1.7] max-w-xs font-semibold">
              The friendly study companion that parses messy notebooks, tracks schedules, and answers doubts.
            </p>

            {/* Newsletter input */}
            <form onSubmit={handleSubscribe} className="flex max-w-sm gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Stay updated via email"
                className="flex-1 bg-white text-slate-900 text-[12px] font-bold border-[1.5px] border-slate-900 rounded-xl px-3.5 py-2 outline-none focus:border-blue-400 shadow-[2px_2px_0px_0px_rgba(255,255,255,0.15)]"
              />
              <button type="submit" className="bg-blue-500 text-slate-900 border-[1.5px] border-slate-900 rounded-xl px-4 py-2 text-[12px] font-black shadow-[2px_2px_0px_0px_rgba(255,255,255,0.15)] hover:bg-blue-400 active:translate-y-[1px] active:shadow-none transition-all">
                {subscribed ? 'Joined!' : 'Join'}
              </button>
            </form>
          </div>

          {/* Links Column */}
          {[
            { t: 'Product', l: ['Features', 'Pricing', 'Roadmap', 'Changelog'] },
            { t: 'Resources', l: ['Blog', 'Docs', 'Help Support', 'Community'] },
            { t: 'Company', l: ['About', 'Careers', 'Press', 'Contact'] },
          ].map(({ t, l }) => (
            <div key={t}>
              <p className="text-[11px] font-black text-slate-500 uppercase tracking-widest mb-4">{t}</p>
              {l.map(i => (
                <Link
                  key={i}
                  to={i === 'Help Support' ? '/help' : '#'}
                  className="block text-[13px] text-slate-400 hover:text-white font-bold transition-colors mb-2.5"
                >
                  {i}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[12px] font-bold text-slate-500">© 2026 StudyAI. All rights reserved.</p>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Cookies'].map(l => <a key={l} href="#" className="text-[12px] font-bold text-slate-500 hover:text-white transition-colors">{l}</a>)}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <div className="bg-[#FAF9F5] relative min-h-screen">
      {/* Universal Grid Pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-45"
        style={{
          backgroundImage: 'linear-gradient(rgba(15,23,42,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.12) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}
      />

      <div className="relative z-10">
        <Navbar />
        <Hero />
        <BigScrollSection />
        <Features />
        <HowItWorks />
        <Testimonials />
        <Pricing />
        <Footer />
      </div>
    </div>
  );
}
