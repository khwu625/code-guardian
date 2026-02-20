
import React, { useState } from 'react';
import { Mail, Lock, Loader2, ArrowRight } from 'lucide-react';

const LoginForm: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Demand test simulation - just show a loading state
    setTimeout(() => {
      setLoading(false);
      alert('This feature is currently in early development. Check your email for status updates!');
    }, 1200);
  };

  return (
    <div className="glass p-10 rounded-3xl shadow-2xl relative overflow-hidden group border-orange-500/10">
      <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-orange-500/50 to-transparent"></div>
      
      <form onSubmit={handleSubmit} className="space-y-6 pt-4">
        <div className="relative">
          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 transition-colors" />
          <input 
            type="email" 
            required
            placeholder="Email Address"
            className="w-full bg-slate-950/40 border border-slate-800 rounded-xl pl-12 pr-4 py-4 text-slate-200 focus:outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/10 transition-all placeholder:text-slate-600"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="relative">
          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 transition-colors" />
          <input 
            type="password" 
            required
            placeholder="Password"
            className="w-full bg-slate-950/40 border border-slate-800 rounded-xl pl-12 pr-4 py-4 text-slate-200 focus:outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/10 transition-all placeholder:text-slate-600"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button 
          type="submit"
          disabled={loading}
          className="w-full py-5 bg-orange-600 hover:bg-orange-500 disabled:bg-orange-800 text-white font-bold rounded-xl transition-all shadow-xl shadow-orange-600/20 flex items-center justify-center gap-2 group/btn"
        >
          {loading ? (
            <Loader2 className="w-6 h-6 animate-spin" />
          ) : (
            <>
              Login <ArrowRight className="w-6 h-6 group-hover/btn:translate-x-1.5 transition-transform" />
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default LoginForm;
