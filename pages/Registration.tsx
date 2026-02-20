
import React from 'react';
import RegistrationForm from '../components/RegistrationForm';
import { ShieldCheck } from 'lucide-react';

const Registration: React.FC = () => {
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
            <h1 className="text-4xl font-extrabold text-white mb-4 tracking-tight">Access CodeGuardian</h1>
            <p className="text-slate-400 text-lg">Join the future of automated code security.</p>
          </div>
          
          <RegistrationForm />
        </div>
      </div>
    </div>
  );
};

export default Registration;