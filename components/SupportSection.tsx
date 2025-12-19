
import React, { useState, useEffect } from 'react';
import { SUPPORT_INFO } from '../constants';

const SupportSection: React.FC = () => {
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setShowNotification(true);
      setTimeout(() => setShowNotification(false), 5000);
    }, 45000); // Remind every 45 seconds

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="support" className="py-20 px-6">
      <div className="max-w-4xl mx-auto glass rounded-3xl p-8 md:p-12 relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500/10 blur-[100px] rounded-full" />
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-purple-500/10 blur-[100px] rounded-full" />

        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-semibold uppercase tracking-wider">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Support the Creator
          </div>
          
          <h2 className="text-4xl font-bold mb-4">Subscribe to the <span className="gradient-text">Elite Tier</span></h2>
          <p className="text-slate-400 text-lg mb-10 max-w-2xl">
            Support the development of CardForge AI and unlock premium exports and custom AI themes. Your contribution helps us keep the servers running and features growing!
          </p>

          <div className="grid md:grid-cols-2 gap-6 w-full max-w-2xl mb-12">
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 text-left hover:border-blue-500/30 transition-colors">
              <h4 className="text-blue-400 font-bold mb-2 flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>
                MoMo (LBR)
              </h4>
              <p className="text-2xl font-mono text-white mb-1">{SUPPORT_INFO.momo}</p>
              <p className="text-xs text-slate-500">Recommended Subscription: $5 - $20 USD</p>
            </div>
            
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 text-left hover:border-purple-500/30 transition-colors">
              <h4 className="text-purple-400 font-bold mb-2 flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/></svg>
                UBA Bank
              </h4>
              <p className="text-lg font-mono text-white mb-1 line-clamp-1">{SUPPORT_INFO.uba}</p>
              <p className="text-xs text-slate-500">Global & Local Wire Transfers</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <a 
              href={SUPPORT_INFO.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-8 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold transition-all hover:scale-105 active:scale-95"
            >
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              Follow Creator
            </a>
            <button className="px-8 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold transition-all">
              Send Confirmation
            </button>
          </div>
        </div>
      </div>

      {/* Reminder Notification */}
      <div className={`fixed bottom-6 right-6 z-[9999] transition-all duration-500 transform ${showNotification ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'}`}>
        <div className="bg-blue-600 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-4 max-w-sm border border-blue-400/30 backdrop-blur-md">
          <div className="bg-white/20 p-2 rounded-full animate-bounce">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          </div>
          <div className="text-sm">
            <p className="font-bold">Support CardForge!</p>
            <p className="opacity-80">Subscribe to help us maintain this project.</p>
          </div>
          <button onClick={() => setShowNotification(false)} className="ml-2 hover:opacity-50 transition-opacity">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default SupportSection;
