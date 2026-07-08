import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, CreditCard, Lock, ArrowRight, CheckCircle2, ChevronLeft } from 'lucide-react';

export default function Checkout() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [cardNumber, setCardNumber] = useState('4111 2222 3333 4444');
  const [expiry, setExpiry] = useState('12/28');
  const [cvv, setCvv] = useState('123');
  const [name, setName] = useState('Saurav Kumar');

  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const planName = searchParams.get('plan') || 'Pro Plan';
  const planPrice = searchParams.get('price') || '₹299';
  const planPeriod = searchParams.get('period') || '/month';

  const handlePay = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-slate-900 flex items-center justify-center p-4 sm:p-6 lg:p-8 relative selection:bg-yellow-250">
      {/* Grid background */}
      <div className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage: 'linear-gradient(rgba(15,23,42,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.15) 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }}
      />

      <div className="w-full max-w-4xl z-10 grid grid-cols-1 md:grid-cols-2 gap-6 bg-white border border-slate-900/60 rounded-3xl p-6 sm:p-8 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]">

        {success ? (
          <div className="col-span-1 md:col-span-2 text-center py-10">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', damping: 15 }}
              className="w-16 h-16 bg-emerald-100 border border-slate-900/60 rounded-full flex items-center justify-center mx-auto mb-6 shadow-[2px_2px_0px_0px]">
              <CheckCircle2 size={32} className="text-slate-950" strokeWidth={2.5} />
            </motion.div>
            <h2 className="text-[24px] font-black text-slate-900 mb-2">Upgrade Complete!</h2>
            <p className="text-[14px] font-bold text-slate-500 mb-8">Thank you! Your StudyAI account has been upgraded to {planName}.</p>
            <button onClick={() => navigate('/dashboard')} className="brutal-btn-dark py-3 px-8 text-[14px]">
              Go to Dashboard <ArrowRight size={15} />
            </button>
          </div>
        ) : (
          <>
            {/* Left Column: Plan Details */}
            <div className="space-y-6 md:border-r border-slate-200 md:pr-8">
              <button onClick={() => navigate('/')} className="flex items-center gap-1.5 text-[12px] font-black text-slate-500 hover:text-slate-905 transition-colors">
                <ChevronLeft size={14} /> Back to pricing
              </button>

              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-500 border border-slate-900 rounded-lg flex items-center justify-center flex-shrink-0 shadow-[1px_1px_0px_0px_rgba(15,23,42,1)]">
                  <Zap size={14} className="text-white fill-white" />
                </div>
                <span className="font-extrabold text-[18px] text-slate-900 tracking-tight">StudyAI Checkout</span>
              </div>

              <div className="bg-[#FAF9F5] border border-slate-900/65 p-5 rounded-2xl shadow-[2.5px_2.5px_0px_0px_rgba(15,23,42,1)]">
                <p className="text-[11px] font-extrabold uppercase tracking-widest text-slate-400">Selected Plan</p>
                <h3 className="text-[18px] font-black text-slate-900 mt-1">{planName}</h3>
                <div className="flex items-baseline gap-1 mt-2.5">
                  <span className="text-[32px] font-black text-slate-905">{planPrice}</span>
                  <span className="text-[12px] font-bold text-slate-500">{planPeriod}</span>
                </div>
                <p className="text-[12.5px] font-bold text-slate-500 mt-2">Access to all premium AI tools, daily study planners, and unlimited doubts.</p>
              </div>

              <div className="space-y-3.5">
                {[
                  'Secure payment gateway authorization',
                  'Cancel subscription anytime with 1 click',
                  '7-day money-back guarantee policy'
                ].map(text => (
                  <div key={text} className="flex items-center gap-2 text-[12px] font-bold text-slate-600">
                    <CheckCircle2 size={14} className="text-slate-900 fill-slate-900 flex-shrink-0" />
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Checkout Card Details */}
            <form onSubmit={handlePay} className="space-y-5 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <CreditCard size={15} className="text-slate-900" />
                  <h3 className="text-[14px] font-black uppercase tracking-wider text-slate-850">Card Information</h3>
                </div>

                {/* Animated Mock Credit Card visual */}
                <div className="bg-slate-900 border border-slate-900 text-white rounded-2xl p-5 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] space-y-5">
                  <div className="flex justify-between items-start">
                    <span className="text-[13px] font-black uppercase tracking-widest text-slate-400">StudyAI Pay</span>
                    <Zap size={14} className="text-yellow-400 fill-yellow-400" />
                  </div>
                  <div className="text-[17px] font-mono tracking-widest py-1.5">{cardNumber}</div>
                  <div className="flex justify-between items-center text-[10px] font-mono text-slate-400">
                    <div>
                      <p className="uppercase">Card Holder</p>
                      <p className="text-white uppercase font-bold mt-0.5">{name || 'Your name'}</p>
                    </div>
                    <div>
                      <p className="uppercase">Expires</p>
                      <p className="text-white font-bold mt-0.5">{expiry}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-slate-705 mb-1.5">Cardholder Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="w-full brutal-input !py-2"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-slate-705 mb-1.5">Card Number</label>
                  <input
                    type="text"
                    required
                    value={cardNumber}
                    onChange={e => setCardNumber(e.target.value)}
                    className="w-full brutal-input !py-2 font-mono"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-wider text-slate-705 mb-1.5">Expiration</label>
                    <input
                      type="text"
                      required
                      placeholder="MM/YY"
                      value={expiry}
                      onChange={e => setExpiry(e.target.value)}
                      className="w-full brutal-input !py-2 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-wider text-slate-705 mb-1.5">CVV Code</label>
                    <input
                      type="password"
                      required
                      maxLength={3}
                      value={cvv}
                      onChange={e => setCvv(e.target.value)}
                      className="w-full brutal-input !py-2 font-mono"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-slate-100 flex flex-col gap-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full brutal-btn-blue py-3 justify-center text-[13px]"
                >
                  {loading ? (
                    <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full spin" /> Securing connection...</>
                  ) : (
                    <><Lock size={13} /> Complete Checkout</>
                  )}
                </button>
                <div className="flex items-center justify-center gap-1 text-[10px] font-bold text-slate-400">
                  <Lock size={10} /> Secure SSL encryption enabled
                </div>
              </div>
            </form>
          </>
        )}

      </div>
    </div>
  );
}
