
import React, { useState, useEffect } from 'react';
import { Terminal, Shield, Sparkles, Files, Search, Code2, CheckCircle2 } from 'lucide-react';

const VSCodeDemo: React.FC = () => {
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((prev) => (prev < 100 ? prev + 2 : 100));
    }, 30);
    return () => clearInterval(interval);
  }, [step]);

  const codeStates = [
    {
      file: 'auth_controller.ts',
      content: `// TODO: Fix this mess
import { db } from './db';

export const login = async (req, res) => {
  const { user, pass } = req.body;
  const query = "SELECT * FROM users WHERE u='" + user + "' AND p='" + pass + "'";
  const result = await db.execute(query);
  
  if (result) {
    res.send(result);
  }
};`,
      status: 'Detecting vulnerabilities...',
      icon: <Search className="w-4 h-4 text-yellow-500" />
    },
    {
      file: 'auth_controller.ts',
      content: `// ⚠️ SQL Injection Detected
import { db } from './db';

export const login = async (req, res) => {
  const { user, pass } = req.body;
  // CodeGuardian analyzing flow...
  const query = "SELECT * FROM users WHERE u='" + user + "' AND p='" + pass + "'";
  const result = await db.execute(query);
  
  if (result) {
    res.send(result);
  }
};`,
      status: 'Analyzing context & logic...',
      icon: <Shield className="w-4 h-4 text-orange-500" />
    },
    {
      file: 'auth_controller.ts',
      content: `import { db } from './db';
import { hash } from './security';

/**
 * @CodeGuardian: Refactored for security and performance
 */
export const login = async (req: Request, res: Response) => {
  const { username, password } = req.body;
  
  // Using parameterized queries to prevent SQLi
  const user = await db.users.findUnique({
    where: { username }
  });

  if (user && await hash.compare(password, user.hash)) {
    return res.json({ success: true, token: user.token });
  }
};`,
      status: 'Refactoring codebase...',
      icon: <Sparkles className="w-4 h-4 text-red-500" />
    },
    {
      file: 'auth_controller.ts',
      content: `import { db } from './db';
import { hash } from './security';

/**
 * @CodeGuardian: Secured & Optimized
 */
export const login = async (req: Request, res: Response) => {
  const { username, password } = req.body;
  
  const user = await db.users.findUnique({
    where: { username }
  });

  if (user && await hash.compare(password, user.hash)) {
    return res.json({ success: true, token: user.token });
  }
};`,
      status: 'Repository clean & secure.',
      icon: <CheckCircle2 className="w-4 h-4 text-green-500" />
    }
  ];

  return (
    <div className="w-full max-w-2xl mx-auto glass rounded-xl overflow-hidden shadow-2xl border border-slate-800 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      {/* OS Header */}
      <div className="bg-slate-900 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
        <div className="flex space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
          <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
        </div>
        <div className="text-[10px] text-slate-500 font-mono flex items-center gap-2">
          <Shield className="w-3 h-3" /> CodeGuardian v1.0 — VS Code Extension
        </div>
        <div className="w-12"></div>
      </div>

      <div className="flex h-[400px]">
        {/* Sidebar */}
        <div className="w-12 bg-slate-950 border-r border-slate-900 flex flex-col items-center py-4 space-y-6">
          <Files className="w-5 h-5 text-slate-400" />
          <Search className="w-5 h-5 text-slate-600" />
          <div className="relative">
            <Shield className="w-5 h-5 text-orange-500" />
            <div className="absolute -top-1 -right-1 w-2 h-2 bg-orange-500 rounded-full animate-ping"></div>
          </div>
          <div className="mt-auto">
            <div className="w-8 h-8 rounded bg-slate-900 border border-slate-800 flex items-center justify-center">
               <Code2 className="w-4 h-4 text-slate-500" />
            </div>
          </div>
        </div>

        {/* Explorer */}
        <div className="hidden sm:block w-40 bg-slate-950/50 border-r border-slate-900 py-3 px-3">
           <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Explorer</div>
           <div className="space-y-2">
              <div className="flex items-center gap-2 text-[11px] text-slate-300">
                 <div className="w-3 h-3 rounded-sm bg-orange-500/20 text-orange-400 flex items-center justify-center text-[8px]">TS</div>
                 {codeStates[step].file}
              </div>
              <div className="flex items-center gap-2 text-[11px] text-slate-600 pl-2">
                 <div className="w-3 h-3 rounded-sm bg-slate-800"></div>
                 db.ts
              </div>
              <div className="flex items-center gap-2 text-[11px] text-slate-600 pl-2">
                 <div className="w-3 h-3 rounded-sm bg-slate-800"></div>
                 security.ts
              </div>
           </div>
        </div>

        {/* Editor Content */}
        <div className="flex-1 flex flex-col bg-slate-950 font-mono text-[11px]">
          <div className="flex bg-slate-900 border-b border-slate-900">
            <div className="px-4 py-2 bg-slate-950 border-r border-slate-800 text-orange-400 flex items-center gap-2">
              {codeStates[step].file}
              <div className="w-1.5 h-1.5 rounded-full bg-orange-500"></div>
            </div>
          </div>
          
          <div className="p-4 flex-1 overflow-hidden relative">
            <pre className="text-slate-300 transition-all duration-500">
              <code>{codeStates[step].content}</code>
            </pre>
            
            {/* Cleanup Overlay Animation */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden opacity-20">
               <div className="scan-line w-full"></div>
            </div>
          </div>

          {/* Terminal */}
          <div className="h-24 bg-slate-950 border-t border-slate-900 p-3">
             <div className="flex items-center justify-between mb-2">
                <div className="flex gap-4">
                  <span className="text-orange-500 font-bold">TERMINAL</span>
                  <span className="text-slate-600">OUTPUT</span>
                  <span className="text-slate-600">DEBUG CONSOLE</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-slate-500">CodeGuardian Agent</span>
                  <div className="w-16 h-1.5 bg-slate-900 rounded-full overflow-hidden">
                    <div className="h-full bg-orange-600 transition-all duration-300" style={{ width: `${progress}%` }}></div>
                  </div>
                </div>
             </div>
             <div className="flex items-center gap-3">
                {codeStates[step].icon}
                <span className="text-slate-400 animate-pulse">{codeStates[step].status}</span>
             </div>
             <div className="mt-1 text-slate-600">
                [info] Processed 12 modules. Detected 1 vulnerability in 24ms.
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VSCodeDemo;