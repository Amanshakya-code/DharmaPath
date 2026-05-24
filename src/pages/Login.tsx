import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Lock, ArrowRight } from 'lucide-react';

export default function Login({ onLogin }: { onLogin: () => void }) {
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length < 10) return;
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setStep('otp');
    }, 1000);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length < 6) return;
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-transparent flex flex-col max-w-md mx-auto relative overflow-hidden">
      <div className="flex-1 flex flex-col justify-center p-8 bg-white/80 backdrop-blur-md m-4 my-auto rounded-3xl shadow-xl border border-white/50">
        <div className="w-24 h-24 rounded-full bg-orange-100 flex items-center justify-center mb-8 mx-auto shadow-inner">
          <span className="text-4xl">🕉️</span>
        </div>
        
        <h1 className="text-3xl font-serif text-stone-900 text-center mb-2">Welcome Back</h1>
        <p className="text-stone-500 text-center mb-12">Login to continue your spiritual journey</p>

        <motion.div
          key={step}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {step === 'phone' ? (
            <form onSubmit={handleSendOtp} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Mobile Number</label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-2 text-stone-500">
                    <Phone className="w-5 h-5" />
                    <span className="text-stone-300">|</span>
                    <span className="font-medium">+91</span>
                  </div>
                  <input
                    type="tel"
                    maxLength={10}
                    placeholder="Enter 10 digit number"
                    className="w-full pl-24 pr-4 py-4 rounded-2xl border border-stone-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all bg-white text-lg tracking-wide"
                    value={phone}
                    onChange={e => setPhone(e.target.value.replace(/\D/g, ''))}
                    autoFocus
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={phone.length < 10 || isLoading}
                className="w-full py-4 rounded-2xl bg-orange-600 text-white font-medium text-lg shadow-lg shadow-orange-600/20 flex items-center justify-center gap-2 hover:bg-orange-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Sending...' : 'Send OTP'} <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Enter OTP</label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-500">
                    <Lock className="w-5 h-5" />
                  </div>
                  <input
                    type="text"
                    maxLength={6}
                    placeholder="Enter 6 digit OTP"
                    className="w-full pl-12 pr-4 py-4 rounded-2xl border border-stone-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all bg-white text-center text-2xl tracking-[0.5em] font-mono"
                    value={otp}
                    onChange={e => setOtp(e.target.value.replace(/\D/g, ''))}
                    autoFocus
                  />
                </div>
                <p className="text-sm text-stone-500 mt-4 text-center">
                  Sent to +91 {phone} <button type="button" onClick={() => setStep('phone')} className="text-orange-600 font-medium ml-1">Edit</button>
                </p>
              </div>
              <button
                type="submit"
                disabled={otp.length < 6 || isLoading}
                className="w-full py-4 rounded-2xl bg-orange-600 text-white font-medium text-lg shadow-lg shadow-orange-600/20 flex items-center justify-center gap-2 hover:bg-orange-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Verifying...' : 'Verify & Login'} <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
