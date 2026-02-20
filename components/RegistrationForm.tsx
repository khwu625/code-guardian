
import React, { useState } from 'react';
import { Mail, User, Globe, Lock, CheckCircle, ShieldCheck, Loader2, ArrowRight } from 'lucide-react';
import { registerUser } from '../supabase';
import { RegistrationStatus } from '../types';

const RegistrationForm: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', country: '' });
  const [status, setStatus] = useState<RegistrationStatus>(RegistrationStatus.IDLE);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password || !formData.country) {
      setErrorMsg('All fields are required.');
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setStatus(RegistrationStatus.LOADING);
    try {
      const { error, exists } = await registerUser({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        country: formData.country
      });
      
      if (error) {
        setStatus(RegistrationStatus.ERROR);
        setErrorMsg(error.message);
      } else if (exists) {
        setStatus(RegistrationStatus.EXISTS);
      } else {
        setStatus(RegistrationStatus.SUCCESS);
      }
    } catch (err) {
      setStatus(RegistrationStatus.ERROR);
      setErrorMsg('An unexpected error occurred.');
    }
  };

  const handleReturn = () => {
    setStatus(RegistrationStatus.IDLE);
    setFormData({ name: '', email: '', password: '', country: '' });
    setErrorMsg('');
  };

  if (status === RegistrationStatus.SUCCESS) {
    return (
      <div className="glass p-10 rounded-3xl text-center max-w-md mx-auto shadow-2xl animate-in fade-in zoom-in duration-300">
        <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-green-500" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-4">Registration Received!</h3>
        <p className="text-slate-400 mb-6 leading-relaxed">
          We are experiencing very high demand right now. Thank you for your interest!
        </p>
        <p className="text-slate-400 mb-8 leading-relaxed">
          We will inform you via email shortly.
        </p>
        <button 
          onClick={handleReturn}
          className="w-full py-4 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-xl transition-all"
        >
          Return
        </button>
      </div>
    );
  }

  if (status === RegistrationStatus.EXISTS) {
    return (
      <div className="glass p-10 rounded-3xl text-center max-w-md mx-auto shadow-2xl animate-in fade-in zoom-in duration-300">
        <div className="w-20 h-20 bg-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <ShieldCheck className="w-10 h-10 text-orange-500" />
        </div>
        <h3 className="text-xl font-bold text-white mb-8 uppercase tracking-tight">Status: Active</h3>
        <button 
          onClick={handleReturn}
          className="w-full py-4 border border-slate-700 hover:bg-slate-800 text-white font-bold rounded-xl transition-all"
        >
          Close
        </button>
      </div>
    );
  }

  return (
    <div className="glass p-10 rounded-3xl shadow-2xl relative overflow-hidden group border-orange-500/10">
      <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-orange-500/50 to-transparent"></div>
      
      <form onSubmit={handleSubmit} className="space-y-6 pt-4">
        <div className="relative">
          <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 transition-colors" />
          <input 
            type="text" 
            required
            placeholder="Full Name"
            className="w-full bg-slate-950/40 border border-slate-800 rounded-xl pl-12 pr-4 py-4 text-slate-200 focus:outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/10 transition-all placeholder:text-slate-600"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
          />
        </div>

        <div className="relative">
          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 transition-colors" />
          <input 
            type="email" 
            required
            placeholder="Email Address"
            className="w-full bg-slate-950/40 border border-slate-800 rounded-xl pl-12 pr-4 py-4 text-slate-200 focus:outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/10 transition-all placeholder:text-slate-600"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
        </div>

        <div className="relative">
          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 transition-colors" />
          <input 
            type="password" 
            required
            placeholder="Password"
            className="w-full bg-slate-950/40 border border-slate-800 rounded-xl pl-12 pr-4 py-4 text-slate-200 focus:outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/10 transition-all placeholder:text-slate-600"
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
          />
        </div>

        <div className="relative">
          <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 transition-colors" />
          <select 
            required
            className="w-full bg-slate-950/40 border border-slate-800 rounded-xl pl-12 pr-10 py-4 text-slate-200 focus:outline-none focus:border-orange-500/50 transition-all appearance-none cursor-pointer"
            value={formData.country}
            onChange={(e) => setFormData({...formData, country: e.target.value})}
          >
            <option value="" disabled className="bg-slate-950">Select Country</option>
            <option value="United States" className="bg-slate-950">United States</option>
            <option value="United Kingdom" className="bg-slate-950">United Kingdom</option>
            <option value="Germany" className="bg-slate-950">Germany</option>
            <option value="India" className="bg-slate-950">India</option>
            <option value="Other" className="bg-slate-950">Other</option>
          </select>
        </div>
        
        {status === RegistrationStatus.ERROR && (
          <p className="text-red-400 text-[10px] font-bold uppercase tracking-widest text-center">{errorMsg}</p>
        )}

        <button 
          type="submit"
          disabled={status === RegistrationStatus.LOADING}
          className="w-full py-5 bg-orange-600 hover:bg-orange-500 disabled:bg-orange-800 text-white font-bold rounded-xl transition-all shadow-xl shadow-orange-600/20 flex items-center justify-center gap-2 group/btn"
        >
          {status === RegistrationStatus.LOADING ? (
            <Loader2 className="w-6 h-6 animate-spin" />
          ) : (
            <>
              Sign up <ArrowRight className="w-6 h-6 group-hover/btn:translate-x-1.5 transition-transform" />
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default RegistrationForm;
