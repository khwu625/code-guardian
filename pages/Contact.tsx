
import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="py-24">
      <div className="container mx-auto px-6 max-w-2xl">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-white mb-6">Get in Touch</h1>
          <p className="text-slate-400 text-lg mb-16 leading-relaxed">
            Have questions about how CodeGuardian can help your team? We'd love to hear from you.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="flex flex-col items-center p-8 bg-slate-900/30 border border-slate-800 rounded-2xl hover:border-orange-500/30 transition-all group">
              <div className="p-4 bg-orange-500/10 rounded-xl mb-6 group-hover:bg-orange-500/20 transition-colors">
                <svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
              </div>
              <h4 className="text-white font-bold text-xl mb-2">Email Us</h4>
              <p className="text-slate-500 font-medium">majaplus@gmail.com</p>
              <a href="mailto:majaplus@gmail.com" className="mt-4 text-orange-500 text-sm font-bold uppercase tracking-widest hover:text-orange-400 transition-colors">Send Email</a>
            </div>

            <div className="flex flex-col items-center p-8 bg-slate-900/30 border border-slate-800 rounded-2xl hover:border-green-500/30 transition-all group">
              <div className="p-4 bg-green-500/10 rounded-xl mb-6 group-hover:bg-green-500/20 transition-colors">
                <svg className="w-8 h-8 text-green-500" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.659 1.432 5.631 1.433h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
              </div>
              <h4 className="text-white font-bold text-xl mb-2">WhatsApp</h4>
              <p className="text-slate-500 font-medium">+966 50 478 3369</p>
              <a href="https://wa.me/966504783369?text=I'm%20interested" target="_blank" rel="noopener noreferrer" className="mt-4 text-green-500 text-sm font-bold uppercase tracking-widest hover:text-green-400 transition-colors">Chat Now</a>
            </div>
          </div>

          <div className="mt-20 pt-12 border-t border-slate-900">
            <p className="text-slate-500 text-sm">
              Our team typically responds within 24 hours. For urgent partnership inquiries, please include "PARTNER" in your subject line.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
