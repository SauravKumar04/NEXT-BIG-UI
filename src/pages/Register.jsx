import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, ArrowRight, Eye, EyeOff } from 'lucide-react';

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState('Saurav Kumar');
  const [email, setEmail] = useState('saurav@studyai.com');
  const [password, setPassword] = useState('password123');
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-slate-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative selection:bg-yellow-250">
      {/* Grid background */}
      <div className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage: 'linear-gradient(rgba(15,23,42,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.15) 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }}
      />

      <div className="sm:mx-auto sm:w-full sm:max-w-md z-10">
        <Link to="/" className="flex items-center justify-center gap-2 mb-6">
          <div className="w-9 h-9 bg-blue-500 border-2 border-slate-900 rounded-lg flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
            <Zap size={16} className="text-white fill-white" />
          </div>
          <span className="font-extrabold text-[20px] text-slate-900 tracking-tight">StudyAI</span>
        </Link>
        <h2 className="text-center text-3xl font-black text-slate-900 tracking-tight">Create your account</h2>
        <p className="mt-2 text-center text-sm font-bold text-slate-500">
          Already have an account?{' '}
          <Link to="/login" className="font-black text-blue-600 hover:underline">
            Log in
          </Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md z-10 px-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-white border-2 border-slate-900 py-8 px-4 sm:px-10 rounded-3xl shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]"
        >
          <form className="space-y-5" onSubmit={handleRegister}>
            <div>
              <label htmlFor="name" className="block text-xs font-black uppercase tracking-wider text-slate-700 mb-2">
                Full Name
              </label>
              <input
                id="name"
                type="text"
                required
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full brutal-input"
                placeholder="Alex Mercer"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-black uppercase tracking-wider text-slate-700 mb-2">
                Email address
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full brutal-input"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-black uppercase tracking-wider text-slate-700 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full brutal-input pr-10"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(v => !v)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-500 hover:text-slate-900"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div className="flex items-center">
              <input
                id="terms"
                type="checkbox"
                required
                defaultChecked
                className="h-4.5 w-4.5 text-blue-605 focus:ring-blue-500 border-2 border-slate-900 rounded-md cursor-pointer accent-blue-500"
              />
              <label htmlFor="terms" className="ml-2 block text-xs font-bold text-slate-900 cursor-pointer">
                I agree to the{' '}
                <a href="#" className="text-blue-600 underline">Terms of Service</a> and{' '}
                <a href="#" className="text-blue-600 underline">Privacy Policy</a>
              </label>
            </div>

            <div>
              <button type="submit" className="w-full brutal-btn-blue py-3.5 mt-2">
                Register account <ArrowRight size={15} />
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
