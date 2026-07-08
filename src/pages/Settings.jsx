import { useState } from 'react';
import { motion } from 'framer-motion';
import AppLayout from '../components/AppLayout';
import { fadeUp, stagger } from '../lib/motion';
import { User, Bell, Shield, Keyboard, Save, CheckCircle2 } from 'lucide-react';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('profile');
  const [saved, setSaved] = useState(false);

  const saveSettings = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const tabs = [
    { id: 'profile', label: 'User Profile', icon: User },
    { id: 'notifications', label: 'Alerts & Email', icon: Bell },
    { id: 'security', label: 'Security & Access', icon: Shield },
    { id: 'shortcuts', label: 'Keyboard Shortcuts', icon: Keyboard },
  ];

  return (
    <AppLayout title="Account Settings" subtitle="Configure notifications, profile details & access keys">
      <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-6 max-w-4xl">
        <motion.div variants={fadeUp} className="flex flex-col md:flex-row gap-6">
          {/* Settings Navigation Tabs */}
          <div className="w-full md:w-64 flex flex-col gap-2.5 flex-shrink-0">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex items-center gap-3 px-4.5 py-3 border-2 rounded-xl text-[13px] font-black text-left transition-all ${activeTab === id
                    ? 'bg-yellow-300 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]'
                    : 'bg-white border-slate-200 hover:border-slate-400 text-slate-600'
                  }`}
              >
                <Icon size={16} className="text-slate-900" />
                <span>{label}</span>
              </button>
            ))}
          </div>

          {/* Active Settings Panel */}
          <div className="flex-1 bg-white border-2 border-slate-900 rounded-3xl p-6.5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]">
            {activeTab === 'profile' && (
              <div className="space-y-5">
                <h3 className="text-[16px] font-black text-slate-900 uppercase tracking-wide border-b-2 border-slate-100 pb-3">User Profile Options</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-extrabold text-slate-400 uppercase tracking-wider mb-2">Display Name</label>
                    <input type="text" defaultValue="Saurav Kumar" className="w-full brutal-input" />
                  </div>
                  <div>
                    <label className="block text-[11px] font-extrabold text-slate-400 uppercase tracking-wider mb-2">Primary Email</label>
                    <input type="email" defaultValue="saurav@studyai.com" className="w-full brutal-input" />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-extrabold text-slate-400 uppercase tracking-wider mb-2">Study Topic Context</label>
                  <input type="text" defaultValue="Data Structures & Algorithms, Physics, Mathematics" className="w-full brutal-input" />
                </div>
                <div>
                  <label className="block text-[11px] font-extrabold text-slate-400 uppercase tracking-wider mb-2">Weekly Goal target</label>
                  <select className="w-full brutal-input bg-white cursor-pointer">
                    <option>15 Hours/week</option>
                    <option>20 Hours/week</option>
                    <option>25 Hours/week (Pro)</option>
                    <option>30 Hours/week (Intense)</option>
                  </select>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="space-y-4">
                <h3 className="text-[16px] font-black text-slate-900 uppercase tracking-wide border-b-2 border-slate-100 pb-3">Notifications & Alerts</h3>
                <div className="space-y-3 pt-2">
                  {[
                    { title: 'Daily revision schedule notifications', desc: 'Get updates on your active study path each morning.' },
                    { title: 'AI assistant chat digest', desc: 'Receive weekly summary lists of solved topics and doubts.' },
                    { title: 'Streak count reminders', desc: 'Alert before streak progress is reset at midnight.' },
                  ].map(({ title, desc }, i) => (
                    <label key={i} className="flex items-start gap-3 p-3 bg-[#FAF9F5] border-2 border-slate-900 rounded-xl cursor-pointer shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
                      <input type="checkbox" defaultChecked className="mt-1 h-4.5 w-4.5 text-blue-600 rounded-md border-2 border-slate-900 cursor-pointer accent-blue-500" />
                      <div>
                        <p className="text-[13px] font-black text-slate-900">{title}</p>
                        <p className="text-[11px] font-bold text-slate-450 mt-0.5">{desc}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="space-y-5">
                <h3 className="text-[16px] font-black text-slate-900 uppercase tracking-wide border-b-2 border-slate-100 pb-3">Security Controls</h3>
                <div>
                  <label className="block text-[11px] font-extrabold text-slate-400 uppercase tracking-wider mb-2">Update Password</label>
                  <input type="password" placeholder="Current password" className="w-full brutal-input mb-3" />
                  <input type="password" placeholder="New password" className="w-full brutal-input" />
                </div>
                <div>
                  <button className="brutal-btn-white text-[12px] !py-2">Enable Two-Factor (2FA)</button>
                </div>
              </div>
            )}

            {activeTab === 'shortcuts' && (
              <div className="space-y-4">
                <h3 className="text-[16px] font-black text-slate-900 uppercase tracking-wide border-b-2 border-slate-100 pb-3">Keyboard Shortcuts</h3>
                <div className="space-y-2.5 pt-2">
                  {[
                    { key: '⌘ + K', desc: 'Focus global search input box' },
                    { key: 'Shift + N', desc: 'Create new schedule plan' },
                    { key: 'Shift + Enter', desc: 'Insert new line in AI Doubt box' },
                    { key: 'Tab', desc: 'Cycle active dashboard panels' },
                  ].map(({ key, desc }) => (
                    <div key={key} className="flex justify-between items-center bg-[#FAF9F5] border-2 border-slate-900 p-3 rounded-xl shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
                      <span className="text-[12px] font-extrabold text-slate-600">{desc}</span>
                      <kbd className="bg-white border-2 border-slate-900 px-2.5 py-1 rounded-lg text-[11px] font-black shadow-[1.5px_1.5px_0px_0px_rgba(15,23,42,1)]">{key}</kbd>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Save Button */}
            <div className="mt-8 pt-5 border-t-2 border-slate-100 flex items-center justify-between">
              <span className="text-[12px] font-extrabold text-slate-400">Settings autosaved locally</span>
              <button
                onClick={saveSettings}
                className="brutal-btn-blue text-[13px] !py-2.5 !px-5"
              >
                {saved ? (
                  <>
                    <CheckCircle2 size={14} className="text-white fill-slate-900" strokeWidth={3} />
                    <span>Saved!</span>
                  </>
                ) : (
                  <>
                    <Save size={14} />
                    <span>Save Changes</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AppLayout>
  );
}
