import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AppLayout from '../components/AppLayout';
import {
  Send, Sparkles, BookOpen, Code2, Atom, Calculator,
  Copy, ThumbsUp, ThumbsDown, Plus, CheckCircle2, Paperclip, X,
  Menu, ChevronLeft, ChevronRight
} from 'lucide-react';

/* ─── Markdown renderer ───────────────────────────────────────────────────── */
function Markdown({ content }) {
  if (!content.startsWith('__MD__')) {
    return <p className="text-[13.5px] sm:text-[14px] font-bold leading-[1.65] m-0 text-slate-850 break-words">{content}</p>;
  }
  const text = content.slice(6);
  const lines = text.split('\n');
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (line.startsWith('```')) {
      const lang = line.slice(3) || 'code';
      const code = [];
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) { code.push(lines[i]); i++; }
      blocks.push(
        <div key={i} className="rounded-xl overflow-hidden border-[1.5px] border-slate-900 my-3 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] max-w-full">
          <div className="bg-slate-900 px-4 py-2 flex items-center justify-between">
            <span className="text-[11px] font-mono font-bold text-slate-350">{lang}</span>
            <button
              onClick={() => navigator.clipboard.writeText(code.join('\n'))}
              className="flex items-center gap-1 text-[11px] font-bold text-slate-400 hover:text-white transition-colors"
            >
              <Copy size={11} /> Copy
            </button>
          </div>
          <pre className="bg-slate-950 text-slate-100 px-4 py-4 text-[11.5px] font-mono overflow-x-auto leading-[1.7] code-block">{code.join('\n')}</pre>
        </div>
      );
      i++;
    } else if (line.startsWith('## ')) {
      blocks.push(<h3 key={i} className="text-[14px] sm:text-[15px] font-black text-slate-900 mt-4 mb-2 uppercase tracking-wide">{line.slice(3)}</h3>);
      i++;
    } else if (line.startsWith('### ')) {
      blocks.push(<h4 key={i} className="text-[12.5px] sm:text-[13px] font-black text-slate-805 mt-3 mb-1.5">{line.slice(4)}</h4>);
      i++;
    } else if (line.startsWith('- ')) {
      const t = line.slice(2).replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      blocks.push(<li key={i} className="text-[12.5px] sm:text-[13px] font-bold text-slate-650 ml-4 mb-1.5 leading-[1.7]" style={{ listStyle: 'disc' }} dangerouslySetInnerHTML={{ __html: t }} />);
      i++;
    } else if (line.includes('|') && line.startsWith('|')) {
      const rows = [line];
      i++;
      while (i < lines.length && lines[i].startsWith('|')) { rows.push(lines[i]); i++; }
      const headers = rows[0].split('|').map(s => s.trim()).filter(Boolean);
      const dataRows = rows.slice(2).map(r => r.split('|').map(s => s.trim()).filter(Boolean));
      blocks.push(
        <div key={i} className="overflow-x-auto border border-slate-900/60 rounded-xl my-3 shadow-[1.5px_1.5px_0px_0px_rgba(15,23,42,1)] bg-white max-w-full">
          <table className="w-full text-left border-collapse text-[12px] sm:text-[12.5px]">
            <thead>
              <tr className="bg-[#FAF9F5] border-b border-slate-905">
                {headers.map(h => <th key={h} className="p-2 sm:p-2.5 font-black text-slate-900 uppercase tracking-wider">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {dataRows.map((dr, ri) => (
                <tr key={ri} className="border-b border-slate-100 last:border-b-0">
                  {dr.map((val, ci) => <td key={ci} className="p-2 sm:p-2.5 font-bold text-slate-600" dangerouslySetInnerHTML={{ __html: val.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    } else {
      if (line.trim()) {
        const formatted = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        blocks.push(<p key={i} className="text-[13px] sm:text-[13.5px] font-bold leading-[1.7] text-slate-700 my-2 break-words" dangerouslySetInnerHTML={{ __html: formatted }} />);
      }
      i++;
    }
  }
  return <div className="space-y-1">{blocks}</div>;
}

/* ─── Typing indicator ────────────────────────────────────────────────────── */
function TypingIndicator() {
  return (
    <div className="flex gap-2.5 sm:gap-4 items-start max-w-[85%] sm:max-w-2xl bg-white border border-slate-900/60 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-[1.5px_1.5px_0px_0px_rgba(15,23,42,1)]">
      <div className="w-8 h-8 sm:w-9 sm:h-9 bg-blue-500 border border-slate-900 rounded-full flex items-center justify-center flex-shrink-0 shadow-[1px_1px_0px_0px]">
        <Sparkles size={13} className="text-white fill-white" />
      </div>
      <div className="flex gap-1 items-center h-8 pl-1">
        <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
        <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
        <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
      </div>
    </div>
  );
}

/* ─── Individual Message Bubble ────────────────────────────────────────────── */
function Message({ msg }) {
  const isAI = msg.role === 'ai';
  const [feedback, setFeedback] = useState(null);

  return (
    <div className={`flex gap-2.5 sm:gap-4 items-start max-w-[92%] sm:max-w-2xl ${isAI ? '' : 'ml-auto flex-row-reverse'}`}>
      <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-slate-900/60 flex items-center justify-center flex-shrink-0 shadow-[1px_1px_0px_0px_rgba(15,23,42,1)] ${isAI ? 'bg-blue-500' : 'bg-yellow-300'}`}>
        {isAI ? <Sparkles size={13} className="text-white fill-white" /> : <span className="font-extrabold text-[11px] text-slate-905">U</span>}
      </div>

      <div className={`flex-1 min-w-0 bg-white border border-slate-900/60 rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 shadow-[1.5px_1.5px_0px_0px_rgba(15,23,42,1)] ${isAI ? 'rounded-tl-none' : 'rounded-tr-none bg-[#FAF9F5]'}`}>
        <div className="flex items-center justify-between gap-4 mb-2 pb-1.5 border-b border-slate-100">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">{isAI ? 'StudyAI Assistant' : 'You'}</span>
          <span className="text-[9px] font-bold text-slate-400">{msg.time}</span>
        </div>

        <Markdown content={msg.content} />

        {isAI && (
          <div className="flex items-center justify-between mt-4 pt-2.5 border-t border-slate-100">
            <span className="text-[10px] font-extrabold text-slate-400">Helpful?</span>
            <div className="flex gap-1.5">
              <button
                onClick={() => setFeedback(feedback === 'up' ? null : 'up')}
                className={`p-1 border border-slate-900/60 rounded-lg transition-all active:translate-y-[1px] ${feedback === 'up' ? 'bg-emerald-100 text-emerald-800' : 'hover:bg-slate-50 text-slate-500 bg-white'}`}
              >
                <ThumbsUp size={11} className={feedback === 'up' ? 'fill-emerald-800' : ''} />
              </button>
              <button
                onClick={() => setFeedback(feedback === 'down' ? null : 'down')}
                className={`p-1 border border-slate-900/60 rounded-lg transition-all active:translate-y-[1px] ${feedback === 'down' ? 'bg-rose-100 text-rose-800' : 'hover:bg-slate-50 text-slate-500 bg-white'}`}
              >
                <ThumbsDown size={11} className={feedback === 'down' ? 'fill-rose-850' : ''} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Mock History Channels ────────────────────────────────────────────────── */
const THREADS = {
  1: [
    { id: 1, role: 'ai', time: '9:00 AM', content: "Hi! I'm your AI study assistant. I can explain concepts, solve problems, and help you understand anything from your syllabus. What would you like to learn today?" },
    { id: 2, role: 'user', time: '9:01 AM', content: 'Can you explain binary search trees and how to implement them?' },
    {
      id: 3, role: 'ai', time: '9:01 AM',
      content: `__MD__## Binary Search Trees (BST)\n\nA **Binary Search Tree** is a hierarchical data structure where:\n\n- **Left subtree** nodes have values **less than** the parent\n- **Right subtree** nodes have values **greater than** the parent\n\n### Complexity\n\n| Operation | Average | Worst |\n|-----------|---------|-------|\n| Search    | O(log n)| O(n)  |\n| Insert    | O(log n)| O(n)  |\n| Delete    | O(log n)| O(n)  |\n\n### Implementation\n\n\`\`\`javascript\nclass BST {\n  insert(val) {\n    const node = { val, left: null, right: null };\n    if (!this.root) { this.root = node; return; }\n    let curr = this.root;\n    while (true) {\n      if (val < curr.val) {\n        if (!curr.left) { curr.left = node; return; }\n        curr = curr.left;\n      } else {\n        if (!curr.right) { curr.right = node; return; }\n        curr = curr.right;\n      }\n    }\n  }\n}\n\`\`\`\n\nWant me to cover **deletion** or move on to **balanced trees**? 🎯`,
    }
  ],
  2: [
    { id: 4, role: 'ai', time: '11:00 AM', content: "Welcome back! Let's explore Recursion and Memoization. Do you have a specific problem, like Fibonacci or Knapsack, you'd like to optimize?" },
    { id: 5, role: 'user', time: '11:02 AM', content: 'What is memoization?' },
    { id: 6, role: 'ai', time: '11:02 AM', content: `__MD__## Memoization Explained\n\n**Memoization** is an optimization technique used to speed up computer programs by storing the results of expensive function calls and returning the cached result when the same inputs occur again.\n\n### Implementation (Fibonacci Example)\n\n\`\`\`javascript\nfunction fib(n, memo = {}) {\n  if (n in memo) return memo[n];\n  if (n <= 2) return 1;\n  memo[n] = fib(n - 1, memo) + fib(n - 2, memo);\n  return memo[n];\n}\n\`\`\`\n\nBy adding a simple cache dictionary, complexity drops from **O(2^n)** to a clean linear **O(n)**! 🚀` }
  ],
  3: [
    { id: 7, role: 'ai', time: 'Yesterday', content: "Hey! Ready to review calculus integration? Ask me any integrals to solve step-by-step." }
  ],
  4: [
    { id: 8, role: 'ai', time: 'Monday', content: "Hello! Physics mechanics doubts portal active. Ask any problems relating to Newton's laws." }
  ]
};

const CONVOS = [
  { id: 1, title: 'Binary Search Trees', preview: 'Can you explain BST?', time: 'Now' },
  { id: 2, title: 'Recursion & Memoization', preview: 'What is memoization?', time: '2h' },
  { id: 3, title: 'Integration by Parts', preview: 'Explain ∫u dv formula', time: 'Yesterday' },
  { id: 4, title: "Newton's Laws", preview: 'Give me examples...', time: 'Mon' },
];

const QUICK = [
  { icon: BookOpen, color: 'text-blue-750', text: 'Explain recursion' },
  { icon: Calculator, color: 'text-violet-750', text: 'Solve integration' },
  { icon: Atom, color: 'text-emerald-750', text: "Explain Hund's rule" },
  { icon: Code2, color: 'text-amber-750', text: 'Quicksort Complexity' },
];

/* ─── Main export ─────────────────────────────────────────────────────────── */
export default function ChatAssistant() {
  const [activeId, setActiveId] = useState(1);
  const [messages, setMessages] = useState(THREADS[1]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [subject, setSubject] = useState('DSA');
  const [chatSidebarCollapsed, setChatSidebarCollapsed] = useState(false);
  const [mobileThreadOpen, setMobileThreadOpen] = useState(false);
  const bottomRef = useRef(null);
  const subjects = ['DSA', 'Maths', 'Physics', 'Chemistry'];

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, typing]);

  const switchThread = (id) => {
    setActiveId(id);
    setMessages(THREADS[id] || []);
    setMobileThreadOpen(false); // Auto close mobile drawer on click
  };

  const send = (text) => {
    const msg = text || input.trim();
    if (!msg) return;
    setInput('');
    const t = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

    const updatedUser = [...messages, { id: Date.now(), role: 'user', content: msg, time: t }];
    setMessages(updatedUser);
    setTyping(true);

    setTimeout(() => {
      setTyping(false);
      const aiResponse = {
        id: Date.now() + 1, role: 'ai', time: t,
        content: `__MD__Great question about **"${msg}"**!\n\nHere is a simple breakdown:\n\n### Key points to remember\n\n- Essential concept in ${subject} curriculum.\n- Regularly tested in final examination templates.\n- Try writing down 3 practice solutions on this topic.\n\n\`\`\`python\n# Helper function snippet\ndef solve_problem(dataset):\n    # Process data\n    return results\n\`\`\`\n\nLet me know if you want targeted practice sheets! 💡`,
      };
      setMessages([...updatedUser, aiResponse]);
      THREADS[activeId] = [...updatedUser, aiResponse];
    }, 1800);
  };

  return (
    <AppLayout title="Ask Doubt" subtitle="AI doubt resolution engine" noScroll={true}>
      <div className="flex h-full w-full bg-[#FAF9F5] border-t border-slate-900 relative overflow-hidden">

        {/* Mobile History Drawer Overlay */}
        <AnimatePresence>
          {mobileThreadOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-30 lg:hidden"
              onClick={() => setMobileThreadOpen(false)}
            />
          )}
        </AnimatePresence>

        {/* Desktop Sidebar Thread list */}
        <div className={`hidden lg:flex flex-col border-r border-slate-900 bg-white flex-shrink-0 transition-all duration-300 ${chatSidebarCollapsed ? 'w-0 overflow-hidden opacity-0 border-r-0' : 'w-72 opacity-100'}`}>
          <div className="p-4 border-b border-slate-900 bg-[#FAF9F5] flex items-center justify-between gap-3">
            <button
              onClick={() => {
                const newId = Date.now();
                THREADS[newId] = [{ id: newId, role: 'ai', time: 'Now', content: 'New thread created. Ask a doubt!' }];
                switchThread(newId);
              }}
              className="flex-1 brutal-btn-dark py-2 flex items-center justify-center gap-1.5 text-[12px]"
            >
              <Plus size={13} className="fill-white" /> New chat
            </button>
            <button
              onClick={() => setChatSidebarCollapsed(true)}
              className="p-2 hover:bg-slate-100 border border-slate-900/60 rounded-xl"
              title="Collapse chat history"
            >
              <ChevronLeft size={13} />
            </button>
          </div>
          <div className="p-3 border-b border-slate-100 bg-[#FAF9F5]/40">
            <input type="text" placeholder="Search chats..." className="w-full border border-slate-900/60 rounded-xl px-3 py-1.5 text-[11px] font-bold outline-none focus:border-blue-500 bg-white" />
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {CONVOS.map(({ id, title, preview, time }) => (
              <div
                key={id}
                onClick={() => switchThread(id)}
                className={`p-3 rounded-xl border cursor-pointer transition-all ${activeId === id ? 'bg-yellow-250 border-slate-900 shadow-[1.5px_1.5px_0px_0px_rgba(15,23,42,1)]' : 'border-transparent hover:bg-slate-50'
                  }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[12.5px] font-black text-slate-900 truncate">{title}</span>
                  <span className="text-[10px] font-bold text-slate-400 flex-shrink-0 ml-2">{time}</span>
                </div>
                <span className="text-[11.5px] font-bold text-slate-405 truncate block">{preview}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Sidebar sliding drawer */}
        <div className={`fixed top-0 bottom-0 left-0 w-72 bg-white border-r border-slate-900 z-40 lg:hidden flex flex-col transition-transform duration-300 ${mobileThreadOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="p-4 border-b border-slate-900 bg-[#FAF9F5] flex items-center justify-between gap-3">
            <button
              onClick={() => {
                const newId = Date.now();
                THREADS[newId] = [{ id: newId, role: 'ai', time: 'Now', content: 'New thread created. Ask a doubt!' }];
                switchThread(newId);
              }}
              className="flex-1 brutal-btn-dark py-2 flex items-center justify-center gap-1.5 text-[12px]"
            >
              <Plus size={13} className="fill-white" /> New chat
            </button>
            <button
              onClick={() => setMobileThreadOpen(false)}
              className="p-2 hover:bg-slate-100 border border-slate-900/60 rounded-xl"
              title="Close drawer"
            >
              <X size={13} />
            </button>
          </div>
          <div className="p-3 border-b border-slate-100 bg-[#FAF9F5]/40">
            <input type="text" placeholder="Search chats..." className="w-full border border-slate-900/60 rounded-xl px-3 py-1.5 text-[11px] font-bold outline-none bg-white" />
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {CONVOS.map(({ id, title, preview, time }) => (
              <div
                key={id}
                onClick={() => switchThread(id)}
                className={`p-3 rounded-xl border cursor-pointer transition-all ${activeId === id ? 'bg-yellow-250 border-slate-900 shadow-[1.5px_1.5px_0px_0px_rgba(15,23,42,1)]' : 'border-transparent hover:bg-slate-50'
                  }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[12.5px] font-black text-slate-900 truncate">{title}</span>
                  <span className="text-[10px] font-bold text-slate-400 flex-shrink-0 ml-2">{time}</span>
                </div>
                <span className="text-[11.5px] font-bold text-slate-405 truncate block">{preview}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Chat window */}
        <div className="flex-1 flex flex-col min-w-0 h-full">
          {/* Header */}
          <div className="border-b border-slate-900 bg-white px-4 sm:px-5 py-3 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={() => {
                  if (window.innerWidth >= 1024) {
                    setChatSidebarCollapsed(!chatSidebarCollapsed);
                  } else {
                    setMobileThreadOpen(!mobileThreadOpen);
                  }
                }}
                className="p-2 hover:bg-slate-100 border border-slate-900/60 rounded-xl text-slate-800 transition-all flex items-center justify-center shadow-[1px_1px_0px_0px_rgba(15,23,42,1)]"
                title="Toggle chat history"
              >
                <Menu size={13} />
              </button>
              <div className="w-8 h-8 sm:w-9 sm:h-9 bg-blue-500 border border-slate-900 rounded-full flex items-center justify-center relative shadow-[1px_1px_0px_0px_rgba(15,23,42,1)] flex-shrink-0">
                <Sparkles size={13} className="text-white fill-white" />
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-400 border border-slate-950 rounded-full" />
              </div>
              <div className="min-w-0">
                <p className="text-[13px] sm:text-[14px] font-black text-slate-900 truncate">AI Assistant</p>
                <p className="text-[10px] font-bold text-emerald-650">Ready</p>
              </div>
            </div>
            {/* Subject Selectors (Responsive dropdown on mobile, row on desktop) */}
            <div className="flex items-center gap-1.5">
              <select
                value={subject}
                onChange={e => setSubject(e.target.value)}
                className="sm:hidden text-[10px] font-black border border-slate-900/60 rounded-md p-1.5 bg-white cursor-pointer"
              >
                {subjects.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              <div className="hidden sm:flex items-center gap-2">
                {subjects.map(s => (
                  <button key={s} onClick={() => setSubject(s)}
                    className={`px-3 py-1 border border-slate-900/60 rounded-full text-[11px] font-black transition-all shadow-[1px_1px_0px_0px_rgba(15,23,42,1)] active:translate-y-[1px] ${subject === s ? 'bg-slate-900 text-white' : 'bg-white text-slate-655'}`}
                  >{s}</button>
                ))}
              </div>
            </div>
          </div>

          {/* Chat feed */}
          <div className="flex-1 overflow-y-auto overflow-x-hidden px-4 sm:px-5 py-4 sm:py-6 space-y-5 bg-[#FAF9F5]">
            {messages.map(m => <Message key={m.id} msg={m} />)}
            {typing && <TypingIndicator />}
            <div ref={bottomRef} />
          </div>

          {/* Quick prompts */}
          {messages.length <= 2 && !typing && (
            <div className="px-4 sm:px-5 py-3 border-t border-slate-900/60 bg-white">
              <p className="text-[9px] sm:text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-2">Suggested</p>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {QUICK.map(({ icon: Icon, text }) => (
                  <button key={text} onClick={() => send(text)}
                    className="flex items-center gap-1.5 px-2.5 py-1.5 border border-slate-900/60 rounded-xl text-[11.5px] font-bold text-slate-700 bg-[#FAF9F5] shadow-[1px_1px_0px_0px_rgba(15,23,42,1)] hover:-translate-y-[0.5px] hover:shadow-[1.5px_1.5px_0px_0px_rgba(15,23,42,1)] transition-all">
                    <Icon size={11} className="text-slate-900" />{text}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Message input bar */}
          <div className="border-t border-slate-900 px-4 sm:px-5 py-3.5 bg-white flex-shrink-0">
            <div className={`flex items-end gap-2 bg-[#FAF9F5] border border-slate-900/70 rounded-xl px-3 py-2.5 transition-all ${input ? 'border-blue-500 shadow-[1px_1px_0px_0px_rgba(59,130,246,1)]' : 'shadow-[1.5px_1.5px_0px_0px_rgba(15,23,42,1)]'}`}>
              <button className="p-1 border border-slate-200 hover:bg-slate-100 rounded-lg text-slate-500 flex-shrink-0 transition-all active:translate-y-[1px]">
                <Paperclip size={13} />
              </button>
              <textarea
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } }}
                placeholder="Ask your doubt..."
                className="flex-1 bg-transparent text-[13px] font-bold text-slate-800 placeholder-slate-400 outline-none resize-none max-h-24 leading-[1.5]"
                rows={1}
                onInput={e => { e.target.style.height = 'auto'; e.target.style.height = Math.min(e.target.scrollHeight, 96) + 'px'; }}
              />
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => send()}
                disabled={!input.trim() || typing}
                className={`w-7.5 h-7.5 rounded-lg border border-slate-900/70 flex items-center justify-center flex-shrink-0 transition-all ${input.trim() && !typing ? 'bg-yellow-300 text-slate-900 shadow-[1px_1px_0px_0px_rgba(15,23,42,1)] hover:-translate-y-[1px]' : 'bg-slate-100 text-slate-300 cursor-not-allowed shadow-none border-slate-200'}`}
              >
                <Send size={12} className="fill-slate-900 text-slate-900" />
              </motion.button>
            </div>
            <p className="text-center text-[9px] font-extrabold text-slate-400 mt-2">StudyAI Assistant. Cross-check inputs.</p>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
