
import React from 'react';

const LegalLayout: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="py-24 bg-slate-950 min-h-[70vh]">
    <div className="container mx-auto px-6 max-w-3xl">
      <div className="mb-12 border-b border-slate-900 pb-8">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white">{title}</h1>
      </div>
      <div className="prose prose-invert prose-slate max-w-none text-slate-400 leading-relaxed space-y-8 font-light">
        {children}
      </div>
    </div>
  </div>
);

export const PrivacyPolicy: React.FC = () => (
  <LegalLayout title="Privacy Policy">
    <div className="space-y-4">
        <p className="text-sm font-medium text-slate-500 uppercase tracking-widest">Last updated: January 15, 2026</p>
        <p>This Privacy Policy describes how CodeGuardian ("we", "us", or "our") collects, uses, and shares your personal information when you visit or use our landing page.</p>
    </div>

    <section className="space-y-4">
        <h3 className="text-white text-xl font-bold">1. Data Collection</h3>
        <p>We collect personal information that you voluntarily provide to us when you sign up for early access, including:</p>
        <ul className="list-disc pl-6 space-y-2">
            <li>Name</li>
            <li>Email address</li>
            <li>Country of residence</li>
        </ul>
    </section>

    <section className="space-y-4">
        <h3 className="text-white text-xl font-bold">2. Use of Information</h3>
        <p>Your information is used solely to notify you about product updates, early access availability, and to analyze market demand.</p>
    </section>

    <section className="space-y-4">
        <h3 className="text-white text-xl font-bold">3. Third-Party Services</h3>
        <p>We use Supabase for data storage and management. Your data is protected under their industry-leading security protocols.</p>
    </section>
  </LegalLayout>
);

export const TermsOfService: React.FC = () => (
  <LegalLayout title="Terms of Service">
    <div className="space-y-4">
        <p className="text-sm font-medium text-slate-500 uppercase tracking-widest">Last updated: January 15, 2026</p>
    </div>

    <section className="space-y-4">
        <h3 className="text-white text-xl font-bold">1. Acceptance of Terms</h3>
        <p>By accessing the CodeGuardian landing page, you agree to be bound by these terms. This site is currently a demand-validation MVP.</p>
    </section>

    <section className="space-y-4">
        <h3 className="text-white text-xl font-bold">2. Service Scope</h3>
        <p>Features described on this website are part of our development roadmap. Signing up for early access does not constitute a binding contract for service delivery.</p>
    </section>

    <section className="space-y-4">
        <h3 className="text-white text-xl font-bold">3. No Liability</h3>
        <p>CodeGuardian shall not be liable for any damages resulting from the use or inability to use the materials on this website.</p>
    </section>
  </LegalLayout>
);

export const CookiePolicy: React.FC = () => (
  <LegalLayout title="Cookie Policy">
    <p className="text-sm font-medium text-slate-500 uppercase tracking-widest">Last updated: January 15, 2026</p>
    <p>We use essential cookies to maintain the functionality of our early access sign up system.</p>
    
    <section className="space-y-4">
        <h3 className="text-white text-xl font-bold">1. Why we use cookies</h3>
        <p>Cookies help us understand how you interact with our site and ensure that our sign up forms work correctly across different browsers.</p>
    </section>

    <section className="space-y-4">
        <h3 className="text-white text-xl font-bold">2. Managing Cookies</h3>
        <p>You can choose to disable cookies through your individual browser options. However, this may limit your ability to sign up for our early access program.</p>
    </section>
  </LegalLayout>
);
