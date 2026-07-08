import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AppLayout from '../components/AppLayout';
import { fadeUp, stagger } from '../lib/motion';
import AnimatedNumber from '../components/AnimatedNumber';
import {
  CheckCircle2, Plus, Clock, Sparkles, Upload, X,
  ChevronLeft, ChevronRight, Zap, AlertCircle, Trash2, Calendar, Target, Award
} from 'lucide-react';

const subjectMeta = {
  DSA: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
  Maths: { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
  Physics: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
  Chemistry: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
  All: { bg: 'bg-slate-50', text: 'text-slate-705', border: 'border-slate-200' },
};

const dayThemes = {
  Mon: { bg: 'bg-blue-50', text: 'text-blue-900', border: 'border-blue-300' },
  Tue: { bg: 'bg-purple-50', text: 'text-purple-900', border: 'border-purple-300' },
  Wed: { bg: 'bg-emerald-50', text: 'text-emerald-900', border: 'border-emerald-300' },
  Thu: { bg: 'bg-orange-50', text: 'text-orange-900', border: 'border-orange-300' },
  Fri: { bg: 'bg-cyan-50', text: 'text-cyan-900', border: 'border-cyan-300' },
  Sat: { bg: 'bg-yellow-50', text: 'text-yellow-900', border: 'border-yellow-300' },
  Sun: { bg: 'bg-rose-50', text: 'text-rose-900', border: 'border-rose-300' },
};

const INITIAL_WEEK_DATA = {
  Mon: [
    { id: 1, topic: 'Arrays & Strings', subject: 'DSA', time: '9:00 AM', mins: 60, done: true },
    { id: 2, topic: "Newton's Laws I", subject: 'Physics', time: '11:00 AM', mins: 45, done: true },
    { id: 3, topic: 'Organic Reactions', subject: 'Chemistry', time: '2:00 PM', mins: 50, done: false },
  ],
  Tue: [
    { id: 4, topic: 'Binary Search', subject: 'DSA', time: '9:00 AM', mins: 60, done: false },
    { id: 5, topic: 'Integration Basics', subject: 'Maths', time: '11:30 AM', mins: 45, done: false },
  ],
  Wed: [
    { id: 6, topic: 'Linked Lists', subject: 'DSA', time: '9:00 AM', mins: 75, done: false },
    { id: 7, topic: 'Diff. Calculus', subject: 'Maths', time: '11:00 AM', mins: 60, done: false },
  ],
  Thu: [
    { id: 8, topic: 'Stacks & Queues', subject: 'DSA', time: '9:00 AM', mins: 60, done: false },
    { id: 9, topic: 'Organic Ch.6', subject: 'Chemistry', time: '11:00 AM', mins: 50, done: false },
  ],
  Fri: [
    { id: 11, topic: 'Trees & Graphs', subject: 'DSA', time: '9:30 AM', mins: 90, done: false },
    { id: 12, topic: 'Thermodynamics', subject: 'Physics', time: '12:00 PM', mins: 45, done: false },
  ],
  Sat: [
    { id: 13, topic: 'Mock Test — DSA', subject: 'DSA', time: '10:00 AM', mins: 120, done: false },
  ],
  Sun: [
    { id: 15, topic: 'Light Revision', subject: 'Maths', time: '4:00 PM', mins: 30, done: false },
  ],
};

const DAYS = Object.keys(INITIAL_WEEK_DATA);
const TODAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][new Date().getDay()];

function MiniRing({ pct, size = 38, stroke = 3.5, color = '#3b82f6' }) {
  const r = (size - stroke * 2) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }} className="flex-shrink-0">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#f1f5f9" strokeWidth={stroke} />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke}
        strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
      />
    </svg>
  );
}

/* ─── Day Timeline Row (Desktop & Tablet) ─────────────────────────────────── */
function DayTimelineRow({ day, tasks, onToggle, onAddTask, isToday, focusApplied }) {
  const [showInput, setShowInput] = useState(false);
  const [taskText, setTaskText] = useState('');
  const [taskSubject, setTaskSubject] = useState('DSA');

  const done = tasks.filter(t => t.done).length;
  const pct = tasks.length ? Math.round((done / tasks.length) * 100) : 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!taskText.trim()) return;
    onAddTask(day, taskText.trim(), taskSubject);
    setTaskText('');
    setShowInput(false);
  };

  const theme = dayThemes[day] || dayThemes.Mon;

  return (
    <motion.div
      variants={fadeUp}
      className={`border border-slate-900/60 rounded-3xl p-5 bg-white transition-all shadow-[2.5px_2.5px_0px_0px_rgba(15,23,42,1)] hover:shadow-[3.5px_3.5px_0px_0px_rgba(15,23,42,1)] hover:-translate-y-0.5 flex flex-col lg:flex-row gap-5 items-stretch ${isToday ? 'bg-yellow-50/15 border-blue-500 shadow-[3px_3px_0px_0px_rgba(59,130,246,1)]' : ''
        }`}
    >
      {/* Left panel styled as a custom tab badge */}
      <div className={`w-full lg:w-48 flex flex-row lg:flex-col justify-between lg:justify-center items-center lg:items-start gap-4 border-b lg:border-b-0 lg:border-r border-slate-200 pb-4 lg:pb-0 lg:pr-6 flex-shrink-0`}>
        <div>
          <div className="flex items-center gap-2">
            <span className={`px-3 py-1 rounded-xl text-[12px] font-black border border-slate-900/60 shadow-[1px_1px_0px_0px] ${theme.bg} ${theme.text}`}>
              {day}
            </span>
            {isToday && (
              <span className="bg-blue-500 text-white font-black text-[9px] uppercase tracking-wider px-2 py-0.5 border border-slate-955 rounded-md animate-pulse">
                Today
              </span>
            )}
          </div>
          <p className="text-[12px] font-bold text-slate-400 mt-2">{done} of {tasks.length} tasks done</p>
        </div>
        <div className="flex items-center gap-3">
          <MiniRing pct={pct} color={isToday ? '#3b82f6' : '#0f172a'} />
          <span className="text-[13px] font-black text-slate-900">{pct}%</span>
        </div>
      </div>

      {/* Right list of tasks */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 items-center">
        {tasks.map(({ id, topic, subject, time, mins, done }) => {
          const isFocusItem = subject === 'DSA';

          let cardStyle = 'bg-white hover:-translate-y-0.5';
          if (done) {
            cardStyle = 'bg-slate-50 border-slate-200 opacity-55 shadow-none';
          } else if (focusApplied) {
            if (isFocusItem) {
              cardStyle = 'bg-amber-50/70 border-amber-500 shadow-[2px_2px_0px_0px_rgba(245,158,11,1)] hover:-translate-y-0.5 scale-[1.01]';
            } else {
              cardStyle = 'bg-slate-50 border-slate-100 opacity-25 shadow-none scale-[0.98]';
            }
          }

          return (
            <motion.div
              layout
              key={id}
              onClick={() => onToggle(day, id)}
              whileHover={{ scale: done ? 1 : 1.01 }}
              whileTap={{ scale: done ? 1 : 0.99 }}
              className={`p-3.5 border border-slate-900/60 rounded-2xl cursor-pointer transition-all shadow-[1.5px_1.5px_0px_0px_rgba(15,23,42,1)] active:translate-y-[1px] active:shadow-none ${cardStyle}`}
            >
              <div className="flex items-start gap-2.5">
                <div className={`w-5 h-5 rounded-full border border-slate-900/60 flex items-center justify-center flex-shrink-0 ${done ? 'bg-emerald-400 border-slate-900/70' : 'bg-white border-slate-900/60'
                  }`}>
                  {done && <CheckCircle2 size={11} className="text-slate-950" strokeWidth={3} />}
                </div>
                <div className="min-w-0 flex-1">
                  <p className={`text-[12px] font-black leading-snug truncate ${done ? 'line-through text-slate-400 font-bold' : 'text-slate-900'}`}>
                    {topic}
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-1.5">
                      <span className={`text-[9px] font-black px-1.5 py-0.5 border border-slate-900/60 rounded-md bg-[#FAF9F5] text-slate-655`}>
                        {subject}
                      </span>
                      {focusApplied && isFocusItem && !done && (
                        <span className="bg-amber-400 text-slate-900 font-extrabold text-[8px] px-1 py-0.5 rounded border border-slate-900 flex-shrink-0 animate-pulse">
                          ★ FOCUS
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400">
                      <Clock size={10} />
                      <span>{time} · {mins}m</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}

        {/* Inline Add Task Form */}
        {showInput ? (
          <form onSubmit={handleSubmit} className="p-3 border border-slate-900/60 rounded-2xl bg-slate-50 flex flex-col gap-2">
            <input
              type="text"
              required
              autoFocus
              value={taskText}
              onChange={e => setTaskText(e.target.value)}
              placeholder="Task name..."
              className="text-[12px] font-bold border border-slate-900/60 rounded-lg px-2.5 py-1.5 w-full outline-none focus:border-blue-500 bg-white"
            />
            <div className="flex items-center justify-between gap-2">
              <select
                value={taskSubject}
                onChange={e => setTaskSubject(e.target.value)}
                className="text-[10px] font-black border border-slate-900/60 rounded-md p-1 bg-white cursor-pointer"
              >
                <option value="DSA">DSA</option>
                <option value="Maths">Maths</option>
                <option value="Physics">Physics</option>
                <option value="Chemistry">Chemistry</option>
              </select>
              <div className="flex gap-1.5">
                <button type="button" onClick={() => setShowInput(false)} className="p-1 hover:bg-slate-200 border border-slate-300 rounded-lg">
                  <X size={12} />
                </button>
                <button type="submit" className="px-2 py-1 bg-blue-500 text-white font-extrabold text-[10px] border border-slate-900/65 rounded-lg shadow-[1px_1px_0px_0px]">
                  Add
                </button>
              </div>
            </div>
          </form>
        ) : (
          <button
            onClick={() => setShowInput(true)}
            className="h-full border border-dashed border-slate-350 hover:border-slate-900 hover:text-slate-905 rounded-2xl p-4 flex items-center justify-center gap-2 text-[12px] font-extrabold text-slate-400 transition-all bg-[#FAF9F5]/40 min-h-[76px]"
          >
            <Plus size={14} /> Add new item
          </button>
        )}
      </div>
    </motion.div>
  );
}

/* ─── Main export ─────────────────────────────────────────────────────────── */
export default function StudyPlanner() {
  const [showModal, setShowModal] = useState(false);
  const [weekData, setWeekData] = useState(INITIAL_WEEK_DATA);
  const [focusApplied, setFocusApplied] = useState(false);

  const toggleTask = (day, id) => {
    setWeekData(prev => ({
      ...prev,
      [day]: prev[day].map(t => t.id === id ? { ...t, done: !t.done } : t)
    }));
  };

  const addTask = (day, topic, subject) => {
    const newTask = {
      id: Date.now(),
      topic,
      subject,
      time: '12:00 PM',
      mins: 45,
      done: false
    };
    setWeekData(prev => ({
      ...prev,
      [day]: [...prev[day], newTask]
    }));
  };

  const handleRegenerate = () => {
    setShowModal(true);
  };

  const handleDeleteSchedule = () => {
    if (confirm('Are you sure you want to clear the entire schedule?')) {
      setWeekData({ Mon: [], Tue: [], Wed: [], Thu: [], Fri: [], Sat: [], Sun: [] });
      setFocusApplied(false);
    }
  };

  const totalTasks = Object.values(weekData).flat().length;
  const doneTasks = Object.values(weekData).flat().filter(t => t.done).length;
  const totalHours = Math.round(Object.values(weekData).flat().reduce((a, t) => a + t.mins, 0) / 60);

  return (
    <AppLayout title="Study Planner" subtitle="AI-Generated custom milestones">
      <AnimatePresence>
        {showModal && (
          <UploadModal
            onClose={() => setShowModal(false)}
            onComplete={() => {
              setWeekData({
                Mon: [
                  { id: 101, topic: 'Big-O Analysis', subject: 'DSA', time: '10:00 AM', mins: 45, done: false },
                  { id: 102, topic: 'Vector Fields', subject: 'Physics', time: '1:00 PM', mins: 60, done: false },
                ],
                Tue: [
                  { id: 103, topic: 'BST Balancing', subject: 'DSA', time: '9:00 AM', mins: 50, done: false },
                ],
                Wed: [
                  { id: 104, topic: 'Matrix Algebra', subject: 'Maths', time: '11:00 AM', mins: 90, done: false },
                ],
                Thu: [], Fri: [], Sat: [], Sun: []
              });
            }}
          />
        )}
      </AnimatePresence>

      <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-6">
        {/* Header stats styled as beautiful cards */}
        <motion.div variants={fadeUp} className="flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 flex-1">
            {[
              { label: 'Total tasks', val: `${doneTasks}/${totalTasks}`, icon: Target, bg: 'bg-blue-100', text: 'text-blue-800' },
              { label: 'Study Volume', val: `${totalHours} Hours`, icon: Clock, bg: 'bg-emerald-100', text: 'text-emerald-800' },
              { label: 'Exam Countdown', val: '15 Days', icon: Calendar, bg: 'bg-rose-100', text: 'text-rose-800' },
            ].map(({ label, val, icon: Icon, bg, text }) => (
              <div key={label} className="bg-white border border-slate-900/60 p-4.5 rounded-2xl flex items-center gap-4.5 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
                <div className={`w-9.5 h-9.5 ${bg} border border-slate-900/60 rounded-xl flex items-center justify-center shadow-[1px_1px_0px_0px_rgba(15,23,42,1)] flex-shrink-0`}>
                  <Icon size={15} className="text-slate-900" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1.5">{label}</p>
                  <p className={`text-[18px] font-black tracking-tight leading-none text-slate-900`}>{val}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-2 items-center self-end xl:self-center">
            {totalTasks > 0 && (
              <button
                onClick={handleDeleteSchedule}
                className="border border-slate-900/60 bg-white hover:bg-rose-50 text-slate-650 px-4 py-3 rounded-2xl text-[12.5px] font-black shadow-[1.5px_1.5px_0px_0px_rgba(15,23,42,1)] hover:-translate-y-px transition-all flex items-center gap-1.5 active:translate-y-[1px]"
                title="Clear current plan"
              >
                <Trash2 size={13} className="text-rose-550" /> Clear Plan
              </button>
            )}
            <button onClick={handleRegenerate}
              className="brutal-btn-dark !py-3 !px-5 text-[12.5px]">
              <Sparkles size={14} className="fill-white animate-spin" /> Create New Schedule
            </button>
          </div>
        </motion.div>

        {/* Playful Soft-Colored AI suggestion banner */}
        <motion.div variants={fadeUp}
          className="bg-blue-50 border border-slate-900/65 rounded-3xl px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 bg-blue-300 border border-slate-900 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-[1.5px_1.5px_0px_0px_rgba(15,23,42,1)]">
              <Zap size={16} className="text-slate-900 fill-slate-900" />
            </div>
            <div>
              <p className="text-[14px] font-black text-slate-950 uppercase tracking-wider">AI Suggestion</p>
              <p className="text-[12.5px] text-slate-600 mt-0.5 font-semibold">Priority check: Focus on Binary Search & Trees today to secure maximum test points.</p>
            </div>
          </div>
          <button
            onClick={() => setFocusApplied(!focusApplied)}
            className={`text-[12.5px] font-black border border-slate-900 px-4 py-2.5 rounded-2xl hover:-translate-y-[1px] transition-all flex-shrink-0 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] active:translate-y-[1px] active:shadow-none ${focusApplied ? 'bg-amber-400 text-slate-955' : 'bg-blue-300 text-slate-900'
              }`}
          >
            {focusApplied ? '★ Clear Focus' : 'Apply Focus'}
          </button>
        </motion.div>

        {/* Empty State vs Spacious list */}
        {totalTasks === 0 ? (
          <motion.div variants={fadeUp} className="bg-white border border-slate-900/60 rounded-3xl p-12 text-center shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]">
            <div className="w-14 h-14 bg-[#FAF9F5] border border-slate-900 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-[2px_2px_0px_0px]">
              <AlertCircle size={24} className="text-blue-500" />
            </div>
            <h3 className="text-[16px] font-black text-slate-900 uppercase tracking-wide mb-2">No Active Milestones</h3>
            <p className="text-[13px] text-slate-400 font-bold max-w-sm mx-auto mb-6">Upload your syllabus details or start clean by building a personalized timeline.</p>
            <button onClick={handleRegenerate} className="brutal-btn-dark py-3 px-6">
              <Sparkles size={13} className="fill-white" /> Create New Schedule
            </button>
          </motion.div>
        ) : (
          <motion.div variants={fadeUp} className="flex flex-col gap-6">
            {DAYS.map(day => (
              <DayTimelineRow
                key={day}
                day={day}
                tasks={weekData[day] || []}
                onToggle={toggleTask}
                onAddTask={addTask}
                isToday={day === TODAY}
                focusApplied={focusApplied}
              />
            ))}
          </motion.div>
        )}

        {/* Dynamic Study Tip Sticker Banner at the bottom */}
        <motion.div variants={fadeUp} className="bg-[#FAF9F5] border border-dashed border-slate-400 rounded-3xl p-5 flex items-start gap-4">
          <div className="w-8 h-8 rounded-full bg-yellow-100 flex items-center justify-center flex-shrink-0 text-slate-700">💡</div>
          <div>
            <h4 className="text-[12.5px] font-black text-slate-900 uppercase tracking-wider mb-0.5">Study Companion Tip</h4>
            <p className="text-[12px] font-bold text-slate-450 leading-relaxed">Spaced repetition increases long-term recall by up to 150%. Try checking off completed session checkmarks immediately to let AI analyze study fatigue levels!</p>
          </div>
        </motion.div>

        {/* Upload card */}
        <motion.div variants={fadeUp}
          className="border border-dashed border-slate-400 bg-white rounded-3xl p-10 text-center hover:border-slate-900 transition-all cursor-pointer group shadow-[3px_3px_0px_0px_rgba(15,23,42,0.05)] hover:shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]"
          onClick={() => setShowModal(true)}
          whileHover={{ scale: 1.002 }}
          whileTap={{ scale: 0.998 }}
        >
          <div className="w-12 h-12 bg-[#FAF9F5] border border-slate-900/60 group-hover:bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-all shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
            <Upload size={20} className="text-slate-900 transition-all" />
          </div>
          <p className="text-[16px] font-black text-slate-900 mb-2 uppercase tracking-wide">Upload Another Syllabus</p>
          <p className="text-[13px] text-slate-400 font-bold mb-5">Replace current plan or merge updates instantly</p>
          <span className="brutal-btn-dark py-2.5 px-5 text-[13px]">
            <Upload size={13} /> Select File
          </span>
        </motion.div>
      </motion.div>
    </AppLayout>
  );
}

/* ─── Upload modal inside StudyPlanner ────────────────────────────────────── */
function UploadModal({ onClose, onComplete }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [drag, setDrag] = useState(false);

  const generate = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setDone(true);
      if (onComplete) onComplete();
    }, 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 16 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 16 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="bg-[#FAF9F5] border border-slate-900/60 rounded-3xl p-7 w-full max-w-md shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-[19px] font-black text-slate-900 uppercase tracking-wide">Generate AI Plan</h2>
            <p className="text-[13px] font-semibold text-slate-400 mt-1">Upload syllabus documents</p>
          </div>
          <button onClick={onClose} className="p-1.5 hover:bg-slate-100 border border-slate-900/60 rounded-xl transition-all active:translate-y-[1px]"><X size={16} /></button>
        </div>

        {done ? (
          <div className="text-center py-6">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', damping: 15 }}
              className="w-16 h-16 bg-emerald-100 border border-slate-900 rounded-full flex items-center justify-center mx-auto mb-5 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
              <CheckCircle2 size={30} className="text-slate-955" strokeWidth={2.5} />
            </motion.div>
            <h3 className="text-[18px] font-black text-slate-900 mb-2">Schedule Created!</h3>
            <p className="text-[14px] font-bold text-slate-500 mb-6">Your study schedule is live.</p>
            <button onClick={onClose} className="w-full brutal-btn-dark py-3.5">
              View study plan <ChevronRight size={15} />
            </button>
          </div>
        ) : (
          <>
            <div
              onDragOver={e => { e.preventDefault(); setDrag(true); }}
              onDragLeave={() => setDrag(false)}
              onDrop={e => { e.preventDefault(); setDrag(false); setFile(e.dataTransfer.files[0]); }}
              className={`border border-dashed rounded-2xl p-8 text-center mb-5 transition-all ${drag ? 'border-blue-400 bg-blue-50' : file ? 'border-emerald-450 bg-emerald-50' : 'border-slate-350 hover:border-slate-900'}`}
            >
              {file ? (
                <>
                  <CheckCircle2 size={28} className="text-emerald-600 mx-auto mb-3" />
                  <p className="text-[14px] font-extrabold text-slate-850">{file.name}</p>
                  <p className="text-[12px] font-bold text-slate-400 mt-1">{(file.size / 1024).toFixed(1)} KB</p>
                </>
              ) : (
                <>
                  <Upload size={24} className="text-slate-400 mx-auto mb-3" />
                  <p className="text-[14px] font-black text-slate-700 mb-1">Drag & Drop Syllabus File</p>
                  <p className="text-[12px] font-bold text-slate-400">PDF, DOCX, TXT or PNG</p>
                  <label className="inline-flex items-center gap-1 mt-3 text-[12px] font-black text-blue-600 cursor-pointer hover:text-blue-700">
                    <input type="file" className="hidden" onChange={e => setFile(e.target.files[0])} />
                    Browse Files
                  </label>
                </>
              )}
            </div>

            <div className="mb-5">
              <label className="block text-[12px] font-extrabold text-slate-700 uppercase mb-2">Final Exam Date</label>
              <input type="date" defaultValue="2026-07-15" className="w-full brutal-input" />
            </div>

            <button
              onClick={generate}
              disabled={loading}
              className="w-full brutal-btn-dark py-3.5"
            >
              {loading
                ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full spin" /> Building Planner...</>
                : <><Sparkles size={15} className="fill-white" /> Build Study Plan</>
              }
            </button>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}
