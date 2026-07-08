import { useState } from 'react';
import { motion } from 'framer-motion';
import AppLayout from '../components/AppLayout';
import { fadeUp, stagger } from '../lib/motion';
import AnimatedNumber from '../components/AnimatedNumber';
import { Clock, Flame, Target, Award, ChevronUp, ChevronDown, Minus, Download, Share2 } from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, RadarChart, Radar,
  PolarGrid, PolarAngleAxis, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from 'recharts';

/* ─── Range Datasets ──────────────────────────────────────────────────────── */
const weeklyHoursData = {
  week: [
    { day: 'Mon', hours: 2.5, target: 3 },
    { day: 'Tue', hours: 3.2, target: 3 },
    { day: 'Wed', hours: 1.8, target: 3 },
    { day: 'Thu', hours: 4.0, target: 3 },
    { day: 'Fri', hours: 3.5, target: 3 },
    { day: 'Sat', hours: 5.0, target: 3 },
    { day: 'Sun', hours: 1.2, target: 3 },
  ],
  month: [
    { day: 'Wk 1', hours: 18.5, target: 21 },
    { day: 'Wk 2', hours: 22.0, target: 21 },
    { day: 'Wk 3', hours: 16.8, target: 21 },
    { day: 'Wk 4', hours: 24.5, target: 21 },
  ],
  '3m': [
    { day: 'April', hours: 78, target: 90 },
    { day: 'May', hours: 95, target: 90 },
    { day: 'June', hours: 84, target: 90 },
  ],
  all: [
    { day: 'Jan', hours: 64, target: 80 },
    { day: 'Feb', hours: 78, target: 80 },
    { day: 'Mar', hours: 82, target: 80 },
    { day: 'Apr', hours: 95, target: 80 },
    { day: 'May', hours: 91, target: 80 },
    { day: 'Jun', hours: 84, target: 80 },
  ],
};

const scoreHistoryData = {
  week: [
    { date: 'Mon', score: 62 },
    { date: 'Tue', score: 64 },
    { date: 'Wed', score: 68 },
    { date: 'Thu', score: 65 },
    { date: 'Fri', score: 71 },
    { date: 'Sat', score: 73 },
    { date: 'Sun', score: 75 },
  ],
  month: [
    { date: 'Wk 1', score: 55 },
    { date: 'Wk 2', score: 62 },
    { date: 'Wk 3', score: 68 },
    { date: 'Wk 4', score: 75 },
  ],
  '3m': [
    { date: 'April', score: 48 },
    { date: 'May', score: 60 },
    { date: 'June', score: 75 },
  ],
  all: [
    { date: 'Jan', score: 35 },
    { date: 'Feb', score: 48 },
    { date: 'Mar', score: 56 },
    { date: 'Apr', score: 64 },
    { date: 'May', score: 70 },
    { date: 'Jun', score: 75 },
  ],
};

const radarData = [
  { subject: 'DSA', score: 68 }, { subject: 'Maths', score: 45 },
  { subject: 'Physics', score: 82 }, { subject: 'Chemistry', score: 30 },
  { subject: 'English', score: 91 },
];

const subjects = [
  { name: 'Data Structures', pct: 68, trend: 12, color: '#3b82f6', accuracy: 78, topics: '18/26' },
  { name: 'Mathematics', pct: 45, trend: 8, color: '#8b5cf6', accuracy: 65, topics: '12/27' },
  { name: 'Physics', pct: 82, trend: 5, color: '#10b981', accuracy: 84, topics: '22/27' },
  { name: 'Chemistry', pct: 30, trend: -3, color: '#f59e0b', accuracy: 58, topics: '8/26' },
  { name: 'English', pct: 91, trend: 2, color: '#06b6d4', accuracy: 91, topics: '20/22' },
];

const heatData = Array.from({ length: 84 }, () => Math.random() < 0.2 ? 0 : Math.floor(Math.random() * 5) + 1);

const achievements = [
  { name: 'Early Bird', desc: '7 mornings before 9 AM', icon: '🌅', earned: true, color: 'bg-yellow-100' },
  { name: 'Streak Master', desc: '10-day study streak', icon: '🔥', earned: true, color: 'bg-orange-100' },
  { name: 'Problem Solver', desc: '100 questions answered', icon: '🧠', earned: true, color: 'bg-blue-100' },
  { name: 'Night Owl', desc: 'Studied past midnight', icon: '🦉', earned: false },
  { name: 'Gold Streak', desc: '20-day study streak', icon: '🥇', earned: false },
  { name: 'Perfectionist', desc: '95%+ quiz accuracy', icon: '⭐', earned: false },
];

/* ─── Custom tooltip ──────────────────────────────────────────────────────── */
function ChartTip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-slate-900/60 rounded-xl shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] px-4 py-3 text-[12px] font-bold">
      <p className="font-black text-slate-805 mb-1.5">{label}</p>
      {payload.map((p, i) => <p key={i} style={{ color: p.color }}>{p.name}: <strong>{p.value}</strong></p>)}
    </div>
  );
}

/* ─── Stat card ───────────────────────────────────────────────────────────── */
function StatCard({ icon: Icon, iconBg, label, value, trend }) {
  return (
    <motion.div variants={fadeUp}
      whileHover={{ y: -2, x: -1 }}
      transition={{ duration: 0.15 }}
      className="bg-white border border-slate-900/60 rounded-2xl p-5 sm:p-6 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-9.5 h-9.5 ${iconBg} border border-slate-900/60 rounded-xl flex items-center justify-center shadow-[1px_1px_0px_0px_rgba(15,23,42,1)]`}>
          <Icon size={16} className="text-slate-900" />
        </div>
        {trend != null && (
          <span className={`text-[11px] font-extrabold flex items-center gap-0.5 px-2 py-0.5 border border-slate-900/60 rounded-md ${trend > 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
            {trend > 0 ? <ChevronUp size={11} strokeWidth={3} /> : <ChevronDown size={11} strokeWidth={3} />}{Math.abs(trend)}%
          </span>
        )}
      </div>
      <div className="text-[28px] font-black text-slate-900 leading-none mb-1.5">
        <AnimatedNumber value={value} />
      </div>
      <div className="text-[11px] font-black text-slate-400 uppercase tracking-widest">{label}</div>
    </motion.div>
  );
}

/* ─── Heatmap ─────────────────────────────────────────────────────────────── */
function heat(v) {
  if (!v) return '#ffffff';
  const i = v / 5;
  if (i < 0.25) return '#bfdbfe';
  if (i < 0.5) return '#93c5fd';
  if (i < 0.75) return '#60a5fa';
  return '#2563eb';
}

function Heatmap() {
  const weeks = Array.from({ length: 12 }, (_, i) => heatData.slice(i * 7, i * 7 + 7));
  return (
    <motion.div variants={fadeUp} className="bg-white border border-slate-900/60 rounded-2xl p-6 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-[14px] font-black text-slate-900 uppercase tracking-wider">Daily Study Matrix</h3>
          <p className="text-[11.5px] font-bold text-slate-400 mt-0.5">Matrix view for last 12 weeks · {heatData.filter(d => d > 0).length} days active</p>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
          <span>Less</span>
          {['#ffffff', '#bfdbfe', '#93c5fd', '#60a5fa', '#2563eb'].map(c => (
            <div key={c} className="w-3.5 h-3.5 rounded border border-slate-900/60" style={{ background: c }} />
          ))}
          <span>More</span>
        </div>
      </div>
      <div className="overflow-x-auto pb-1">
        <div className="flex gap-2 min-w-max">
          <div className="flex flex-col gap-1.5 mr-1 pt-5">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
              <div key={i} className="h-3.5 text-[9px] font-black text-slate-400 leading-none flex items-center">{d}</div>
            ))}
          </div>
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-1.5">
              {week.map((val, di) => (
                <motion.div
                  key={di} whileHover={{ scale: 1.4 }}
                  className="w-3.5 h-3.5 rounded border border-slate-900/60 cursor-default"
                  style={{ background: heat(val) }}
                  title={`${val}h studied`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Streak tracker ──────────────────────────────────────────────────────── */
function StreakTracker() {
  const days = Array.from({ length: 30 }, (_, i) => ({ n: i + 1, active: Math.random() > 0.2 }));
  const active = days.filter(d => d.active).length;
  return (
    <motion.div variants={fadeUp} className="bg-white border border-slate-900/60 rounded-2xl p-6 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-[14px] font-black text-slate-900 uppercase tracking-wider flex items-center gap-2"><span className="fire">🔥</span> Daily Streak</h3>
          <p className="text-[11px] font-bold text-slate-400 mt-0.5">Monthly tracking calendar</p>
        </div>
        <div className="text-right">
          <div className="text-[26px] font-black text-slate-900 leading-none">12</div>
          <div className="text-[11px] font-bold text-slate-400 mt-1">Active days</div>
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {days.map(({ n, active }) => (
          <div key={n} title={`Day ${n}`}
            className={`w-7 h-7 border border-slate-900/60 rounded-lg flex items-center justify-center text-[10px] font-black ${active ? 'bg-slate-900 text-white shadow-[1px_1px_0px_0px_rgba(15,23,42,1)]' : 'bg-slate-50 text-slate-400'}`}>
            {n}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-3 mt-5">
        {[['Best Run', '18 days'], ['Active', `${active}/30`], ['Ratio', `${Math.round(active / 30 * 100)}%`]].map(([l, v]) => (
          <div key={l} className="text-center bg-[#FAF9F5] border border-slate-900/60 rounded-xl p-3 shadow-[1.5px_1.5px_0px_0px_rgba(15,23,42,1)]">
            <div className="text-[13px] font-black text-slate-900">{v}</div>
            <div className="text-[10px] font-bold text-slate-400 mt-0.5 uppercase tracking-wider">{l}</div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

/* ─── Subject breakdown ───────────────────────────────────────────────────── */
function SubjectBreakdown() {
  return (
    <motion.div variants={fadeUp} className="bg-white border border-slate-900/60 rounded-2xl p-6 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]">
      <h3 className="text-[14px] font-black text-slate-900 uppercase tracking-wider mb-5">Subject Performance</h3>
      <div className="space-y-5">
        {subjects.map(({ name, pct, trend, color, accuracy, topics }) => (
          <div key={name}>
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full border border-slate-955" style={{ background: color }} />
                <span className="text-[13px] font-extrabold text-slate-808">{name}</span>
              </div>
              <div className="flex items-center gap-4 text-[11px] font-extrabold">
                <span className="text-slate-400 hidden sm:block">{topics} · {accuracy}% accuracy</span>
                <span className={`flex items-center gap-0.5 ${trend > 0 ? 'text-emerald-650' : 'text-rose-650'}`}>
                  {trend > 0 ? <ChevronUp size={11} strokeWidth={3} /> : <ChevronDown size={11} strokeWidth={3} />}
                  {Math.abs(trend)}%
                </span>
                <span className="text-[13px] font-black w-8 text-right" style={{ color }}>{pct}%</span>
              </div>
            </div>
            <div className="h-2.5 bg-slate-100 border border-slate-900/60 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${pct}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.34, 1.56, 0.64, 1] }}
                className="h-full rounded-full"
                style={{ background: color }}
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

/* ─── Achievements ────────────────────────────────────────────────────────── */
function Achievements() {
  return (
    <motion.div variants={fadeUp} className="bg-white border border-slate-900/60 rounded-2xl p-6 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]">
      <h3 className="text-[14px] font-black text-slate-900 uppercase tracking-wider mb-5">Achievements</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {achievements.map(({ name, desc, icon, earned }) => (
          <div key={name} className={`flex items-center gap-3.5 p-3.5 rounded-xl border transition-all ${earned ? `border-slate-900 bg-white shadow-[1.5px_1.5px_0px_0px_rgba(15,23,42,1)]` : 'border-dashed border-slate-350 opacity-40 bg-[#FAF9F5]'}`}>
            <span className="text-3xl">{icon}</span>
            <div>
              <p className="text-[13px] font-black text-slate-800">{name}</p>
              <p className="text-[11px] font-bold text-slate-400 mt-0.5">{desc}</p>
              {earned && <span className="inline-block mt-2 text-[10px] font-black text-emerald-800 bg-emerald-100 border border-slate-900/60 px-2 py-0.5 rounded-full">Unlocked</span>}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

/* ─── Main export ─────────────────────────────────────────────────────────── */
export default function Analytics() {
  const [range, setRange] = useState('week');
  const ranges = ['week', 'month', '3m', 'all'];

  // Select layout datasets depending on state toggle
  const currentWeeklyHours = weeklyHoursData[range] || weeklyHoursData.week;
  const currentScoreHistory = scoreHistoryData[range] || scoreHistoryData.week;

  const barSub = {
    week: 'Hours studied per weekday compared with 3h baseline',
    month: 'Hours studied per calendar week compared with 21h target',
    '3m': 'Hours studied per calendar month compared with 90h target',
    all: 'Hours studied per semester month compared with 80h target',
  }[range];

  const lineSub = {
    week: 'Readiness and points accumulated during past 7 days',
    month: 'Readiness and points accumulated during past 4 weeks',
    '3m': 'Readiness and points accumulated during past 90 days',
    all: 'Readiness and points accumulated during current semester cycle',
  }[range];

  return (
    <AppLayout title="Analytics" subtitle="Performance evaluation charts">
      <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-6">
        {/* Controls bar */}
        <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center bg-white border border-slate-900/60 rounded-xl p-1 gap-1 shadow-[1.5px_1.5px_0px_0px_rgba(15,23,42,1)]">
            {ranges.map(r => (
              <button key={r} onClick={() => setRange(r)}
                className={`px-4 py-2 border rounded-lg text-[12px] font-black transition-all cursor-pointer ${range === r
                    ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                    : 'bg-white border-transparent text-slate-500 hover:text-slate-850'
                  }`}
              >
                {r === '3m' ? '3 Months' : r === 'all' ? 'All Time' : r.charAt(0).toUpperCase() + r.slice(1)}
              </button>
            ))}
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 border border-slate-900/60 bg-white text-slate-700 px-4 py-2 rounded-xl text-[13px] font-black hover:-translate-y-px hover:shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] transition-all shadow-[1.5px_1.5px_0px_0px_rgba(15,23,42,1)] active:translate-y-[1px]">
              <Share2 size={13} /> Share Metrics
            </button>
            <button className="brutal-btn-dark !py-2 !px-4">
              <Download size={13} /> Export Report
            </button>
          </div>
        </motion.div>

        {/* Stats row with counter animations */}
        <motion.div variants={stagger} className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          <StatCard icon={Clock} iconBg="bg-blue-200" label="Study Time" value={range === 'week' ? '24.5h' : range === 'month' ? '81.8h' : '257h'} trend={18} />
          <StatCard icon={Target} iconBg="bg-emerald-200" label="Topics Covered" value={range === 'week' ? '18/26' : range === 'month' ? '42/108' : '88/108'} trend={12} />
          <StatCard icon={Flame} iconBg="bg-orange-200" label="Longest Run" value={range === 'week' ? '12 Days' : '18 Days'} trend={0} />
          <StatCard icon={Award} iconBg="bg-violet-200" label="Performance" value="75%" trend={7} />
        </motion.div>

        {/* Charts row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div layout variants={fadeUp} className="bg-white border border-slate-900/60 rounded-2xl p-6 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]">
            <h3 className="text-[14px] font-black text-slate-900 uppercase tracking-wider mb-1">Time Spent vs Target</h3>
            <p className="text-[12px] font-bold text-slate-400 mb-5">{barSub}</p>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={currentWeeklyHours} barGap={6} barSize={18}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#475569', fontWeight: 'bold' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#475569', fontWeight: 'bold' }} axisLine={false} tickLine={false} />
                <Tooltip content={<ChartTip />} />
                <Bar dataKey="hours" fill="#3b82f6" stroke="#0f172a" strokeWidth={1} radius={[4, 4, 0, 0]} name="Actual hours" />
                <Bar dataKey="target" fill="#e2e8f0" stroke="#0f172a" strokeWidth={1} radius={[4, 4, 0, 0]} name="Target base" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div layout variants={fadeUp} className="bg-white border border-slate-900/60 rounded-2xl p-6 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]">
            <div className="flex items-start justify-between mb-1">
              <div>
                <h3 className="text-[14px] font-black text-slate-900 uppercase tracking-wider">Pacing progress curve</h3>
                <p className="text-[12px] font-bold text-slate-400 mt-0.5">{lineSub}</p>
              </div>
              <span className="text-[12px] font-black text-emerald-600 flex items-center gap-0.5"><ChevronUp size={13} strokeWidth={3} /> {range === 'week' ? '12pts' : '38pts'}</span>
            </div>
            <ResponsiveContainer width="100%" height={220} style={{ marginTop: 10 }}>
              <AreaChart data={currentScoreHistory}>
                <defs>
                  <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#475569', fontWeight: 'bold' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#475569', fontWeight: 'bold' }} axisLine={false} tickLine={false} domain={[0, 100]} />
                <Tooltip content={<ChartTip />} />
                <Area type="monotone" dataKey="score" stroke="#2563eb" strokeWidth={2} fill="url(#sg)"
                  dot={{ fill: '#3b82f6', r: 4, stroke: '#0f172a', strokeWidth: 1 }} name="Readiness Index" />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Charts row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div variants={fadeUp} className="bg-white border border-slate-900/60 rounded-2xl p-6 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]">
            <h3 className="text-[14px] font-black text-slate-900 uppercase tracking-wider mb-1">Subject Mastery</h3>
            <p className="text-[12px] font-bold text-slate-400 mb-4">Syllabus coverage index</p>
            <ResponsiveContainer width="100%" height={240}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#0f172a" strokeWidth={1} />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12, fill: '#0f172a', fontWeight: 'bold' }} />
                <Radar name="Score" dataKey="score" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.12} strokeWidth={2}
                  dot={{ fill: '#3b82f6', r: 4, stroke: '#0f172a', strokeWidth: 1 }} />
                <Tooltip content={<ChartTip />} />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>
          <Achievements />
        </div>

        {/* Heatmap */}
        <Heatmap />

        {/* Bottom Subject metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <SubjectBreakdown />
          </div>
          <StreakTracker />
        </div>
      </motion.div>
    </AppLayout>
  );
}
