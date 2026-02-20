
import React from 'react';
import { Terminal, Shield, Zap, Search, ChevronRight, ArrowRight, Download, Puzzle, CheckCircle2, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import VSCodeDemo from '../components/VSCodeDemo';

const Home: React.FC = () => {
  const testimonials = [
    {
      name: "Alex Rivera",
      role: "Solo Founder",
      content: "As a non-technical founder building with AI, I was terrified of hidden bugs. CodeGuardian found 3 critical vulnerabilities in my generated auth flow in seconds.",
      stars: 5
    },
    {
      name: "Sarah Chen",
      role: "Senior Dev @ TechCorp",
      content: "The refactoring agent is shockingly good. It doesn't just fix bugs; it makes the code significantly more readable and maintainable. A must-have for legacy migrations.",
      stars: 5
    },
    {
      name: "Marcus Thorne",
      role: "Vibe Coder",
      content: "I ship fast, and CodeGuardian makes sure I don't ship broken. The one-click cleanup has saved me hours of manual refactoring on every project.",
      stars: 5
    }
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 gradient-bg">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-12 z-10">
              <div className="space-y-6">
                <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-[1.1] tracking-tight">
                  One-click <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-red-500 to-orange-600">AI security agent</span> <br />
                  for your codebase.
                </h1>
                
                <p className="text-xl text-slate-400 max-w-xl leading-relaxed">
                  CodeGuardian is the first AI agent that audits, secures, and refactors your entire repository automatically. Stop technical debt before it happens.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-5 pt-4">
                <Link 
                  to="/signup" 
                  className="px-10 py-5 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-orange-500/25 flex items-center justify-center gap-2"
                >
                  try for free <ArrowRight className="w-5 h-5" />
                </Link>
                <Link 
                  to="/how-it-works" 
                  className="px-10 py-5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-white font-bold rounded-xl transition-all flex items-center justify-center"
                >
                  See how it works
                </Link>
              </div>
            </div>

            <div className="relative mt-16 lg:mt-0">
              <div className="absolute -top-32 -left-32 w-80 h-80 bg-orange-600/10 rounded-full blur-[100px]"></div>
              <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-red-600/10 rounded-full blur-[120px]"></div>
              
              <div className="relative z-10 scale-105 lg:scale-110">
                <VSCodeDemo />
              </div>
            </div>
          </div>

          {/* Feature Highlight Section */}
          <div className="mt-32 pt-20 border-t border-slate-900/50">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 max-w-6xl mx-auto">
              {[
                { label: 'Security Audits', icon: Shield },
                { label: 'Auto-Cleanup', icon: Zap },
                { label: 'Vulnerability Detection', icon: Search },
                { label: 'One-Click Refactoring', icon: Terminal }
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center text-center space-y-4 group">
                  <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center group-hover:border-orange-500/50 group-hover:bg-slate-800 transition-all duration-300 shadow-lg">
                    <item.icon className="w-6 h-6 text-orange-500" />
                  </div>
                  <span className="text-xs font-bold tracking-widest uppercase text-slate-500 group-hover:text-white transition-colors">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Agent Context */}
      <section className="py-16 bg-slate-950 border-t border-slate-900/50">
        <div className="container mx-auto px-6">
          <div className="text-center animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <h3 className="text-sm font-bold text-orange-400 uppercase tracking-[0.25em] mb-4 flex items-center justify-center gap-4">
              <div className="hidden sm:block w-8 h-[1px] bg-orange-500/30"></div>
              Agent Context
              <div className="hidden sm:block w-8 h-[1px] bg-orange-500/30"></div>
            </h3>
            <p className="text-slate-100 text-2xl font-semibold mb-3">Automated security patching & structural cleanup.</p>
            <p className="text-slate-500 text-base max-w-xl mx-auto">CodeGuardian detects vulnerabilities and performs safe production refactoring live.</p>
          </div>
        </div>
      </section>

      {/* Stats/Trust */}
      <section className="py-20 bg-slate-950 border-y border-slate-900/50">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap items-center justify-between gap-12 opacity-30 grayscale contrast-125">
             <div className="flex items-center gap-2"><div className="w-6 h-6 bg-slate-400 rounded-full"></div><span className="font-bold tracking-tighter">TECHCORP</span></div>
             <div className="flex items-center gap-2"><div className="w-6 h-6 bg-slate-400 rounded-sm"></div><span className="font-bold tracking-tighter">SECURE.IO</span></div>
             <div className="flex items-center gap-2"><div className="w-6 h-6 bg-slate-400 rotate-45"></div><span className="font-bold tracking-tighter">VIBE-APPS</span></div>
             <div className="flex items-center gap-2"><div className="w-10 h-3 bg-slate-400 rounded-full"></div><span className="font-bold tracking-tighter">QUANTUM</span></div>
             <div className="flex items-center gap-2"><div className="w-6 h-6 bg-slate-400 rounded-full"></div><span className="font-bold tracking-tighter">GLOBAL-DEV</span></div>
          </div>
        </div>
      </section>

      {/* Main Feature */}
      <section className="py-40 bg-slate-950">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-32 space-y-8">
            <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight">Stop worrying about <br /> messy AI code.</h2>
            <p className="text-xl text-slate-400 leading-relaxed max-w-2xl mx-auto">
              Large Language Models write fast code, but they don't always write secure code. CodeGuardian bridges the gap between AI speed and production-grade security.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { 
                title: 'Reads the Full Context', 
                desc: 'Unlike simple linters, we analyze your entire codebase to understand logic flow and hidden dependencies.',
                color: 'orange'
              },
              { 
                title: 'Detects Hidden Flaws', 
                desc: 'From SQL injection to memory leaks, we find what manual reviews miss in thousands of lines of code.',
                color: 'red'
              },
              { 
                title: 'Production Refactoring', 
                desc: 'We don\'t just point at problems; we rewrite them. Get cleaner, faster, and more readable code instantly.',
                color: 'orange'
              }
            ].map((f, i) => (
              <div key={i} className="group relative p-12 bg-slate-900/30 border border-slate-800 rounded-3xl hover:border-orange-500/30 transition-all duration-500 overflow-hidden text-center md:text-left">
                <div className={`absolute -top-10 -right-10 w-32 h-32 bg-${f.color}-500/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity`}></div>
                <h3 className="text-2xl font-bold text-white mb-6 group-hover:text-orange-400 transition-colors">{f.title}</h3>
                <p className="text-slate-400 text-base leading-relaxed">{f.desc}</p>
                <div className="mt-10 flex items-center justify-center md:justify-start text-orange-500 text-sm font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                  Learn more <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-40 bg-slate-950 relative border-t border-slate-900">
        <div className="container mx-auto px-6">
          <div className="text-center mb-24 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-white">What people are saying</h2>
            <p className="text-slate-500 text-lg">Trusted by high-performance teams globally.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="glass p-8 rounded-2xl border border-slate-800 flex flex-col justify-between hover:border-orange-500/20 transition-all group">
                <div>
                  <div className="flex gap-1 mb-6">
                    {[...Array(t.stars)].map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-orange-500 text-orange-500" />
                    ))}
                  </div>
                  <p className="text-slate-300 text-lg leading-relaxed mb-8 italic">
                    "{t.content}"
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-orange-500 font-bold">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm">{t.name}</h4>
                    <p className="text-slate-500 text-xs uppercase tracking-widest">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Extension Integration Section */}
      <section className="py-32 bg-slate-900/20 border-t border-slate-900">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-12">
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2 bg-orange-500/10 border border-orange-500/20 px-4 py-2 rounded-full">
                <Puzzle className="w-4 h-4 text-orange-500" />
                <span className="text-[10px] font-bold text-orange-400 uppercase tracking-widest">Seamless Integration</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight">Your AI Security Partner, <span className="text-orange-500">Everywhere.</span></h2>
              <p className="text-xl text-slate-400 leading-relaxed max-w-2xl mx-auto">
                CodeGuardian lives where you work. Our lightweight VS Code extension scans your repository in the background, providing instant feedback and one-click security patches without ever leaving your editor.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left max-w-2xl mx-auto">
              {[
                'Real-time vulnerability scanning as you type',
                'One-click automated refactoring for technical debt',
                'Zero-configuration setup for any TypeScript/JS project',
                'Local processing for maximum privacy'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-slate-300 font-medium bg-slate-900/40 p-4 rounded-xl border border-slate-800/50">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0"></div>
                  {item}
                </div>
              ))}
            </div>

            <div className="pt-4">
              <Link 
                to="/signup" 
                className="inline-flex items-center gap-3 px-12 py-5 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-xl transition-all shadow-xl shadow-orange-600/20 group"
              >
                <Download className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
                Download for VS Code
              </Link>
              <p className="mt-6 text-sm text-slate-500 italic">Available on the VS Code Marketplace soon. Sign up for early access.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
