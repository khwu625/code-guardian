
import React from 'react';

const AboutUs: React.FC = () => {
  return (
    <div className="py-24">
      <div className="container mx-auto px-6 max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-8">About CodeGuardian</h1>
        <div className="space-y-6 text-slate-400 text-lg leading-relaxed">
          <p>
            In the new era of AI-driven development, codebases are growing faster than ever. While tools like GitHub Copilot help write code, they often leave behind hidden vulnerabilities and architectural mess.
          </p>
          <p>
            CodeGuardian was founded by a team of security researchers and senior engineers who realized that the bottleneck in software development wasn't writing code—it was maintaining it.
          </p>
          <p>
            Our mission is to give every developer an AI-powered security team and a world-class architect in their pocket. We believe that secure, clean code should be the default, not an afterthought.
          </p>
          <p className="pt-8">
            Based in San Francisco and distributed globally, we're building the future of automated code governance.
          </p>
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
                <div className="text-3xl font-bold text-orange-500 mb-1">2026</div>
                <div className="text-xs text-slate-500 uppercase tracking-widest">Founded</div>
            </div>
            <div className="text-center">
                <div className="text-3xl font-bold text-orange-500 mb-1">100M+</div>
                <div className="text-xs text-slate-500 uppercase tracking-widest">Lines Scanned</div>
            </div>
            <div className="text-center">
                <div className="text-3xl font-bold text-orange-500 mb-1">15k+</div>
                <div className="text-xs text-slate-500 uppercase tracking-widest">Waitlist</div>
            </div>
            <div className="text-center">
                <div className="text-3xl font-bold text-orange-500 mb-1">99%</div>
                <div className="text-xs text-slate-500 uppercase tracking-widest">Accuracy</div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;