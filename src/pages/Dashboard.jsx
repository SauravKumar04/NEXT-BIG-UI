import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import AppLayout from '../components/AppLayout';
import { fadeUp, stagger } from '../lib/motion';
import AnimatedNumber from '../components/AnimatedNumber';
import {
  Clock, Flame, Target, TrendingUp, CheckCircle2, Plus,
  Brain, Zap, Star, AlertCircle, ArrowUp, ArrowDown
} from 'lucide-react';

/* ─── SVG progress ring ───────────────────────────────────────────────────── */
function Ring({ pct, size = 56, stroke = 5, color = '#3b82f6' }) {
  const r = (size - stroke * 2) / 2;
  const circ = 2 * Math.PI * r;
  const [offset, setOffset] = useState(circ);
  useEffect(() => {
    const t = setTimeout(() => setOffset(circ - (pct / 100) * circ), 500);
    return () => clearTimeout(t);
  }, [circ, pct]);
  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#f1f5f9" strokeWidth={stroke} />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke}
        strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
        className="ring-fill"
      />
    </svg>
  );
}

/* ─── Stat card ───────────────────────────────────────────────────────────── */
function StatCard({ icon: Icon, iconBg, label, value, trend }) {
  return (
    <motion.div variants={fadeUp}
      whileHover={{ y: -2, x: -1 }}
      transition={{ duration: 0.15 }}
      className="bg-white border border-slate-900/60 rounded-2xl p-5 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] hover:shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-9.5 h-9.5 ${iconBg} border border-slate-900/60 rounded-xl flex items-center justify-center shadow-[1px_1px_0px_0px_rgba(15,23,42,1)]`}>
          <Icon size={16} className="text-slate-900" />
        </div>
        {trend != null && (
          <span className={`text-[11px] font-black flex items-center gap-0.5 px-2 py-0.5 border border-slate-900/60 rounded-md ${trend > 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
            {trend > 0 ? <ArrowUp size={11} strokeWidth={3} /> : <ArrowDown size={11} strokeWidth={3} />}{Math.abs(trend)}%
          </span>
        )}
      </div>
      <div className="text-[24px] font-black text-slate-900 leading-none mb-1.5">
        <AnimatedNumber value={value} />
      </div>
      <div className="text-[11px] font-black text-slate-400 uppercase tracking-widest">{label}</div>
    </motion.div>
  );
}

/* ─── Today's tasks ───────────────────────────────────────────────────────── */
const TASKS = [
  { id: 1, topic: 'Arrays & Strings', subject: 'DSA', dur: '45 min', done: true, priority: '#ef4444' },
  { id: 2, topic: 'Binary Search Tree', subject: 'DSA', dur: '60 min', done: false, priority: '#ef4444' },
  { id: 3, topic: "Newton's Laws", subject: 'Physics', dur: '30 min', done: false, priority: '#f59e0b' },
  { id: 4, topic: 'Integration by Parts', subject: 'Maths', dur: '40 min', done: false, priority: '#f59e0b' },
  { id: 5, topic: 'Organic Chemistry Ch.5', subject: 'Chemistry', dur: '35 min', done: false, priority: '#10b981' },
];

function TodayTasks() {
  const [tasks, setTasks] = useState(TASKS);
  const toggle = id => setTasks(t => t.map(k => k.id === id ? { ...k, done: !k.done } : k));
  const done = tasks.filter(t => t.done).length;
  const pct = Math.round((done / tasks.length) * 100);

  return (
    <motion.div variants={fadeUp} className="bg-white border border-slate-900/60 rounded-2xl p-6 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]">
      <div className="flex items-start justify-between mb-5 pb-3.5 border-b border-slate-100">
        <div>
          <h3 className="text-[14px] font-black text-slate-900 uppercase tracking-wider">Today's Study Plan</h3>
          <p className="text-[12px] font-bold text-slate-450 mt-1">{done} of {tasks.length} items checked</p>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <Ring pct={pct} size={36} stroke={3.5} color="#3b82f6" />
          <span className="text-[12px] font-black text-slate-900">
            <AnimatedNumber value={`${pct}%`} />
          </span>
        </div>
      </div>

      <div className="space-y-2">
        {tasks.map(({ id, topic, subject, dur, done, priority }) => (
          <motion.div
            key={id}
            onClick={() => toggle(id)}
            whileHover={{ x: 2 }}
            whileTap={{ scale: 0.99 }}
            className={`flex items-center gap-3.5 p-3 rounded-xl border border-slate-900/60 cursor-pointer transition-all ${done ? 'bg-slate-50 border-slate-200 opacity-60' : 'bg-[#FAF9F5] border-slate-900/80 shadow-[1.5px_1.5px_0px_0px_rgba(15,23,42,1)] hover:-translate-y-[1px]'}`}
          >
            <div className={`w-5 h-5 rounded-full border border-slate-900/60 flex items-center justify-center flex-shrink-0 transition-all ${done ? 'bg-emerald-400 border-slate-900/80' : 'bg-white border-slate-900/60'}`}>
              {done && <CheckCircle2 size={11} className="text-slate-950" strokeWidth={3} />}
            </div>
            <div className="flex-1 min-w-0">
              <p className={`text-[12.5px] font-black truncate ${done ? 'line-through text-slate-455 font-bold' : 'text-slate-900'}`}>{topic}</p>
              <p className="text-[11px] font-bold text-slate-400 mt-0.5">{subject} · {dur}</p>
            </div>
            <div className="w-2 h-2 rounded-full border border-slate-900/60 flex-shrink-0" style={{ background: priority }} />
          </motion.div>
        ))}
      </div>

      <motion.button
        whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}
        className="mt-4 w-full flex items-center justify-center gap-2 py-2.5 border border-dashed border-slate-350 rounded-xl text-[12px] font-black text-slate-550 hover:border-slate-900 hover:text-slate-900 transition-all bg-[#FAF9F5]"
      >
        <Plus size={13} /> Add session item
      </motion.button>
    </motion.div>
  );
}

/* ─── Heatmap ─────────────────────────────────────────────────────────────── */
const HEAT = Array.from({ length: 28 }, () => Math.floor(Math.random() * 5));
const DAYS_ABBR = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

function heatColor(v) {
  if (!v) return '#ffffff';
  if (v === 1) return '#bfdbfe';
  if (v === 2) return '#60a5fa';
  if (v === 3) return '#3b82f6';
  return '#2563eb';
}

function ActivityHeatmap() {
  return (
    <motion.div variants={fadeUp} className="bg-white border border-slate-900/60 rounded-2xl p-6 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-[14px] font-black text-slate-900 uppercase tracking-wider">Weekly activity</h3>
          <p className="text-[11px] font-bold text-slate-400">Pacing tracker</p>
        </div>
        <span className="cartoon-badge bg-emerald-100 !py-0.5 !px-2.5 !text-[9px] border-slate-900/60">Active</span>
      </div>

      <div className="grid grid-cols-7 gap-1.5 mb-2">
        {DAYS_ABBR.map((d, i) => <div key={i} className="text-center text-[10px] text-slate-400 font-black">{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-1.5">
        {HEAT.map((v, i) => (
          <motion.div
            key={i} whileHover={{ scale: 1.35 }}
            className="aspect-square rounded border border-slate-900/60 cursor-default heat-cell shadow-[1px_1px_0px_0px_rgba(15,23,42,1)]"
            style={{ background: heatColor(v) }}
            title={`${v}h studied`}
          />
        ))}
      </div>
    </motion.div>
  );
}

/* ─── Subject progress ────────────────────────────────────────────────────── */
const SUBJECTS = [
  { name: 'Data Structures', pct: 68, color: 'bg-blue-500', topics: '18/26' },
  { name: 'Mathematics', pct: 45, color: 'bg-violet-500', topics: '12/27' },
  { name: 'Physics', pct: 82, color: 'bg-emerald-500', topics: '22/27' },
  { name: 'Chemistry', pct: 30, color: 'bg-amber-500', topics: '8/26' },
];

function SubjectProgress() {
  return (
    <motion.div variants={fadeUp} className="bg-white border border-slate-900/60 rounded-2xl p-6 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]">
      <h3 className="text-[14px] font-black text-slate-900 uppercase tracking-wider mb-4.5">Subject Progress</h3>
      <div className="space-y-4">
        {SUBJECTS.map(({ name, pct, color, topics }) => (
          <div key={name}>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[12px] font-black text-slate-805 truncate">{name}</span>
              <div className="flex items-center gap-2 text-[10px] font-black">
                <span className="text-slate-400">{topics}</span>
                <span className="text-slate-950">
                  <AnimatedNumber value={`${pct}%`} />
                </span>
              </div>
            </div>
            <div className="h-2.5 bg-slate-100 border border-slate-900/60 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${pct}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2, ease: [0.34, 1.56, 0.64, 1] }}
                className={`h-full rounded-full ${color}`}
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

/* ─── Upcoming exams ──────────────────────────────────────────────────────── */
const EXAMS = [
  { subject: 'Data Structures', date: 'Jul 15', days: 15, ready: 68, color: '#3b82f6' },
  { subject: 'Mathematics', date: 'Jul 22', days: 22, ready: 45, color: '#8b5cf6' },
];

function UpcomingExams() {
  return (
    <motion.div variants={fadeUp} className="bg-white border border-slate-900/60 rounded-2xl p-6 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]">
      <h3 className="text-[14px] font-black text-slate-900 uppercase tracking-wider mb-5">Upcoming Exams</h3>
      <div className="space-y-4">
        {EXAMS.map(({ subject, date, days, ready, color }) => (
          <div key={subject} className="flex items-center gap-4">
            <Ring pct={ready} size={36} stroke={3.5} color={color} />
            <div className="flex-1 min-w-0">
              <p className="text-[12px] font-black text-slate-850 truncate">{subject}</p>
              <p className="text-[10px] font-bold text-slate-400 mt-0.5">{date} · <AnimatedNumber value={`${days}d`} /> left</p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

/* ─── AI Insights ─────────────────────────────────────────────────────────── */
function AIInsights() {
  const insights = [
    { icon: Zap, bg: 'bg-blue-100', text: 'Pacing alert: Study DSA Trees next for maximum final marks.' },
    { icon: AlertCircle, bg: 'bg-amber-100', text: 'Chemistry preparation is trailing schedule. Increase review sessions.' },
  ];

  return (
    <motion.div variants={fadeUp} className="bg-white border border-slate-900/60 rounded-2xl p-6 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]">
      <div className="flex items-center gap-2 mb-4">
        <Brain size={16} className="text-slate-900 fill-slate-900" />
        <h3 className="text-[14px] font-black text-slate-900 uppercase tracking-wider">AI Insights & Alerts</h3>
      </div>
      <div className="space-y-3">
        {insights.map(({ icon: Icon, bg, text }, i) => (
          <div key={i} className="flex gap-3 items-start p-3 bg-[#FAF9F5] border border-slate-900/60 rounded-xl shadow-[1px_1px_0px_0px_rgba(15,23,42,1)]">
            <div className="w-7 h-7 bg-white border border-slate-900/60 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
              <Icon size={13} className="text-slate-900" />
            </div>
            <p className="text-[12px] font-bold text-slate-600 leading-relaxed">{text}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

/* ─── Main export ─────────────────────────────────────────────────────────── */
export default function Dashboard() {
  const today = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <AppLayout title="Dashboard" subtitle={today}>
      <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-6">
        {/* Playful Soft-Colored Streak banner */}
        <motion.div variants={fadeUp} className="bg-yellow-50 border border-slate-900/65 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]">
          <div className="flex items-center gap-4">
            <span className="text-3xl fire">🔥</span>
            <div>
              <p className="text-[15px] font-black text-slate-950 uppercase tracking-wider">
                <AnimatedNumber value="12" />-Day Streak Active
              </p>
              <p className="text-[12.5px] text-slate-600 mt-0.5 font-bold">Keep revision checked to unlock rewards.</p>
            </div>
          </div>
          <div className="flex gap-2 flex-wrap">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
              <div key={i} className={`w-8 h-8 rounded-lg border border-slate-900/60 flex items-center justify-center text-[10px] font-black shadow-[1px_1px_0px_0px_rgba(15,23,42,1)] transition-all ${i < 5 ? 'bg-blue-300 text-slate-900' : 'bg-white text-slate-400'}`}>{d}</div>
            ))}
          </div>
        </motion.div>

        {/* Stats row with counter animations */}
        <motion.div variants={stagger} className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          <StatCard icon={Clock} iconBg="bg-blue-200" label="Study Hours" value="24.5h" trend={12} />
          <StatCard icon={Target} iconBg="bg-emerald-200" label="Topics Done" value="18/26" trend={8} />
          <StatCard icon={Flame} iconBg="bg-orange-200" label="Streak days" value="12 🔥" />
          <StatCard icon={TrendingUp} iconBg="bg-violet-200" label="Overall metrics" value="68%" trend={5} />
        </motion.div>

        {/* Layout columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left panel: main focus */}
          <div className="lg:col-span-2 space-y-6">
            <TodayTasks />
            <SubjectProgress />
          </div>

          {/* Right panel: matrix tracker, insights, deadlines */}
          <div className="space-y-6">
            <ActivityHeatmap />
            <AIInsights />
            <UpcomingExams />
          </div>
        </div>
      </motion.div>
    </AppLayout>
  );
}
