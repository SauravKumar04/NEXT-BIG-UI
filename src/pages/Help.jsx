import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AppLayout from '../components/AppLayout';
import { fadeUp, stagger } from '../lib/motion';
import { HelpCircle, ChevronDown, ChevronUp, MessageSquare, Book, Mail } from 'lucide-react';

const faqs = [
  { q: 'How does StudyAI generate study plans?', a: 'StudyAI uses state-of-the-art language models to parse uploaded syllabus PDFs or topic lists. It estimates time requirements per topic and maps them to daily milestones leading up to your final exam date.' },
  { q: 'Can I upload handwritten notes?', a: 'Yes! You can upload clear images of handwritten notes. The document parsing intelligence reads text layouts and extracts core concepts to include in your revision cycle.' },
  { q: 'How does the Doubt Assistant work?', a: 'Think of it as a personal subject tutor. You can paste questions, source code, or theory topics. The assistant simplifies the explanation, creates custom tables, or writes sample code blocks to ensure you understand.' },
  { q: 'What is the Readiness Score?', a: 'It is a real-time estimate of your preparation quality. It calculates accuracy in chat practice answers, active study hours, and planner checkbox completions to grade your exam readiness.' },
];

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-2 border-slate-900 rounded-2xl bg-white overflow-hidden shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-4 font-black text-left text-[14px] text-slate-800 hover:bg-slate-50 transition-all"
      >
        <span>{q}</span>
        {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            className="overflow-hidden"
          >
            <p className="p-4 border-t-2 border-slate-900 text-[13px] font-bold text-slate-500 bg-[#FAF9F5]/40 leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Help() {
  return (
    <AppLayout title="Help & Support" subtitle="Frequently asked questions & assistance channels">
      <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-6 max-w-3xl mx-auto">
        
        {/* Help Cards */}
        <motion.div variants={stagger} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { icon: MessageSquare, label: 'Chat Support', sub: 'Available 24/7', color: 'bg-blue-100' },
            { icon: Book, label: 'Docs Database', sub: 'Read guides', color: 'bg-emerald-100' },
            { icon: Mail, label: 'Email Help', sub: 'Get ticket assistance', color: 'bg-yellow-100' },
          ].map(({ icon: Icon, label, sub, color }) => (
            <motion.div
              key={label}
              variants={fadeUp}
              whileHover={{ y: -2 }}
              className="bg-white border-2 border-slate-900 rounded-2xl p-5 text-center shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]"
            >
              <div className={`w-10 h-10 ${color} border-2 border-slate-900 rounded-xl flex items-center justify-center mx-auto mb-3.5 shadow-[1.5px_1.5px_0px_0px_rgba(15,23,42,1)]`}>
                <Icon size={18} className="text-slate-900" />
              </div>
              <p className="text-[13px] font-black text-slate-900">{label}</p>
              <p className="text-[11px] font-bold text-slate-400 mt-1">{sub}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* FAQs */}
        <motion.div variants={fadeUp} className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <HelpCircle size={16} className="text-slate-900" />
            <h3 className="text-[15px] font-black uppercase tracking-wider text-slate-900">Frequently Asked Questions</h3>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <FAQItem key={i} q={faq.q} a={faq.a} />
            ))}
          </div>
        </motion.div>

      </motion.div>
    </AppLayout>
  );
}
