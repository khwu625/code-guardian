
import React from 'react';
import { Link } from 'react-router-dom';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      title: "Connect Your Repository",
      description: "Install the CodeGuardian VS Code extension or connect your GitHub repository in seconds.",
      icon: "1"
    },
    {
      title: "AI Analysis Scan",
      description: "Our agent performs a deep scan of your entire codebase, identifying security risks and structural weaknesses.",
      icon: "2"
    },
    {
      title: "One-Click Cleanup",
      description: "Review suggested improvements and apply them instantly. Watch your technical debt vanish.",
      icon: "3"
    }
  ];

  return (
    <div className="py-24">
      <div className="container mx-auto px-6 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white text-center mb-8">How It Works</h1>
        <p className="text-xl text-slate-400 text-center mb-20 leading-relaxed">
          Transforming a messy, insecure codebase into production-grade software doesn't have to be a manual nightmare.
        </p>

        <div className="space-y-16">
          {steps.map((step, i) => (
            <div key={i} className="flex flex-col md:flex-row gap-8 items-center">
              <div className="flex-shrink-0 w-16 h-16 bg-orange-600 rounded-2xl flex items-center justify-center text-2xl font-bold text-white shadow-xl shadow-orange-500/20">
                {step.icon}
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-4">{step.title}</h3>
                <p className="text-slate-400 text-lg leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 p-12 bg-gradient-to-br from-orange-600/20 to-slate-900 border border-slate-800 rounded-3xl text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to secure your code?</h2>
          <p className="text-slate-300 mb-10 max-w-xl mx-auto text-lg">
            Join 10,000+ developers who are automating their code maintenance with CodeGuardian.
          </p>
          <Link to="/signup" className="px-10 py-4 bg-orange-600 hover:bg-orange-50 text-white hover:text-orange-900 font-bold rounded-xl transition-all inline-block shadow-lg">
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;