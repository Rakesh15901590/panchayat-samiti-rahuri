import React, { useState } from 'react';
import { useAppStore } from '../store/appStore';
import { translations } from '../utils/translations';
import { Building2, Lock, User, ShieldCheck, Globe, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function Login() {
  const { language, setUser } = useAppStore();
  const t = translations[language];
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Dummy login
    if (username === 'admin' && password === 'admin') {
      setUser({ role: 'admin', name: 'Taluka Admin' });
    } else if (username === 'operator' && password === 'operator') {
      setUser({ role: 'operator', name: 'Data Entry Operator' });
    } else {
      alert('Invalid credentials. Use admin/admin or operator/operator');
    }
  };

  return (
    <div className="min-h-screen bg-white flex overflow-hidden">
      {/* Left Side - Visual/Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-[#0b3d91]">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://picsum.photos/seed/government/1920/1080')] bg-cover bg-center mix-blend-overlay" />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0b3d91] via-blue-900 to-[#FF9933] opacity-80" />
        </div>
        
        <div className="relative z-10 w-full flex flex-col justify-between p-16 text-white">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3"
          >
            <div className="bg-white p-2 rounded-xl text-[#0b3d91]">
              <Building2 className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tighter">ERP-CONNECT</h1>
              <p className="text-[10px] uppercase tracking-[0.3em] text-blue-200 font-bold">Rahuri Taluka</p>
            </div>
          </motion.div>

          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-6xl font-black tracking-tighter leading-none mb-6">
                Digital <span className="text-[#FF9933]">Governance</span> <br />
                Simplified.
              </h2>
              <p className="text-xl text-blue-100 font-medium max-w-md leading-relaxed">
                Empowering Gram Panchayats with real-time data management and transparent administration.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 gap-6 pt-8">
              {[
                { label: 'Secure Access', icon: ShieldCheck },
                { label: 'Real-time Sync', icon: Globe },
                { label: 'Verified Data', icon: CheckCircle2 },
                { label: 'Easy Reporting', icon: ArrowRight },
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + (i * 0.1) }}
                  className="flex items-center gap-3 bg-white/5 backdrop-blur-md p-4 rounded-2xl border border-white/10"
                >
                  <item.icon className="h-5 w-5 text-[#FF9933]" />
                  <span className="text-sm font-bold">{item.label}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-6 text-sm font-bold text-blue-200">
            <span>© 2024 ERP-Connect</span>
            <span>Digital India Initiative</span>
          </div>
        </div>

        {/* Decorative Circles */}
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#FF9933] rounded-full blur-[120px] opacity-20" />
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-400 rounded-full blur-[120px] opacity-20" />
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center p-8 md:p-16 lg:p-24 bg-slate-50">
        <div className="max-w-md w-full mx-auto space-y-12">
          <div className="space-y-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="lg:hidden flex items-center gap-3 mb-8"
            >
              <div className="bg-[#0b3d91] p-2 rounded-xl text-white">
                <Building2 className="h-8 w-8" />
              </div>
              <h1 className="text-2xl font-black tracking-tighter text-slate-900">ERP-CONNECT</h1>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl font-black text-slate-900 tracking-tighter"
            >
              Welcome Back
            </motion.h2>
            <p className="text-slate-500 font-medium">Please enter your credentials to access the portal.</p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <form className="space-y-6" onSubmit={handleLogin}>
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Username</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-slate-400 group-focus-within:text-[#0b3d91] transition-colors" />
                  </div>
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-white border-2 border-slate-200 rounded-2xl focus:border-[#0b3d91]/20 focus:ring-4 focus:ring-[#0b3d91]/5 outline-none transition-all font-bold text-slate-700"
                    placeholder="e.g. admin"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center px-1">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Password</label>
                  <button type="button" className="text-[10px] font-black text-[#0b3d91] uppercase tracking-wider hover:underline">Forgot Password?</button>
                </div>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-slate-400 group-focus-within:text-[#0b3d91] transition-colors" />
                  </div>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-white border-2 border-slate-200 rounded-2xl focus:border-[#0b3d91]/20 focus:ring-4 focus:ring-[#0b3d91]/5 outline-none transition-all font-bold text-slate-700"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 px-1">
                <input
                  id="remember-me"
                  type="checkbox"
                  className="h-5 w-5 text-[#0b3d91] focus:ring-[#0b3d91] border-slate-300 rounded-lg cursor-pointer"
                />
                <label htmlFor="remember-me" className="text-sm font-bold text-slate-600 cursor-pointer">
                  Remember this device
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-[#0b3d91] text-white py-4 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-blue-900/20 hover:bg-blue-800 transition-all flex items-center justify-center gap-3 group"
              >
                Sign In to Portal
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>

            <div className="mt-12 pt-12 border-t border-slate-200">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6 text-center">Demo Credentials</p>
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => { setUsername('admin'); setPassword('admin'); }}
                  className="p-4 rounded-2xl bg-white border-2 border-slate-100 hover:border-[#FF9933]/30 transition-all text-left group"
                >
                  <p className="text-[10px] font-black text-[#FF9933] uppercase tracking-wider mb-1">Admin Access</p>
                  <p className="text-xs font-bold text-slate-600">admin / admin</p>
                </button>
                <button 
                  onClick={() => { setUsername('operator'); setPassword('operator'); }}
                  className="p-4 rounded-2xl bg-white border-2 border-slate-100 hover:border-[#0b3d91]/30 transition-all text-left group"
                >
                  <p className="text-[10px] font-black text-[#0b3d91] uppercase tracking-wider mb-1">Operator Access</p>
                  <p className="text-xs font-bold text-slate-600">operator / operator</p>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
