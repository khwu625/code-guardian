
import React from 'react';
import LoginForm from '../components/LoginForm';
import { ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const Login: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center pt-32 pb-20 bg-slate-950 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-orange-600/10 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-red-600/10 rounded-full blur-[120px]"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-orange-500/20">
              <ShieldCheck className="h-12 w-12 text-white" />
            </div>
            <h1 className="text-4xl font-extrabold text-white mb-4 tracking-tight">Login</h1>
            <p className="text-slate-400 text-lg">Securely manage your CodeGuardian agent.</p>
          </div>
          
          <LoginForm />

          <p className="mt-8 text-center text-slate-500">
            Don't have access yet? <Link to="/signup" className="text-orange-500 hover:text-orange-400 font-bold">Sign up here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
