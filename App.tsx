
import React, { useState, useEffect } from 'react';
import { CardConfig, CardType, AppSection } from './types';
import { CardIcons, SUPPORT_INFO } from './constants';
import { autoGenerateTheme } from './services/geminiService';
import { generateCardNumber, generateExpiry, generateCVV, generateBalance, generateDiscount } from './utils/cardUtils';
import CardPreview from './components/CardPreview';
import ProcessDiagram from './components/ProcessDiagram';
import SupportSection from './components/SupportSection';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<AppSection>(AppSection.HOME);
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentConfig, setCurrentConfig] = useState<CardConfig | null>(null);

  const forgeCard = async (type: CardType) => {
    setIsGenerating(true);
    setActiveSection(AppSection.GENERATOR);
    
    try {
      // 1. Get a beautiful design theme automatically from Gemini
      const theme = await autoGenerateTheme(type);
      
      // 2. Automatically populate with realistic mock data
      const config: CardConfig = {
        type,
        title: theme.title || `${type} CARD`,
        subtitle: theme.subtitle || 'PREMIUM DIGITAL ASSET',
        themeColor: theme.themeColor || '#1e293b',
        secondaryColor: theme.secondaryColor || '#0f172a',
        pattern: theme.pattern as any || 'MESH',
        issuer: theme.issuer || 'CARDFORGE AI',
        cardNumber: generateCardNumber(type),
        expiry: generateExpiry(),
        cvv: generateCVV(),
        balance: type === 'GIFT' ? generateBalance() : undefined,
        discount: type === 'COUPON' ? generateDiscount() : undefined
      };
      
      setCurrentConfig(config);
    } catch (error) {
      console.error('Forge failed:', error);
      // Fallback local generation if AI fails
      setCurrentConfig({
        type,
        title: `${type} ELITE`,
        subtitle: 'SECURE ASSET',
        themeColor: '#0f172a',
        secondaryColor: '#312e81',
        pattern: 'MESH',
        cardNumber: generateCardNumber(type),
        expiry: generateExpiry(),
        cvv: generateCVV()
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen selection:bg-blue-500/30">
      {/* Advanced Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-[100] glass border-b border-white/5 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => setActiveSection(AppSection.HOME)}
          >
            <div className="bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-600 p-2 rounded-xl transform transition-all group-hover:rotate-12 group-hover:scale-110 shadow-lg shadow-blue-500/20">
               <CardIcons.VIRTUAL className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tighter leading-none">CARDFORGE <span className="text-blue-400">AI</span></span>
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-slate-500">Professional Studio</span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-10 text-sm font-bold uppercase tracking-widest">
            <button onClick={() => setActiveSection(AppSection.HOME)} className={`transition-all hover:text-blue-400 ${activeSection === AppSection.HOME ? 'text-blue-400' : 'text-slate-400'}`}>Home</button>
            <button onClick={() => setActiveSection(AppSection.GENERATOR)} className={`transition-all hover:text-blue-400 ${activeSection === AppSection.GENERATOR ? 'text-blue-400' : 'text-slate-400'}`}>Forge</button>
            <button onClick={() => setActiveSection(AppSection.SUPPORT)} className={`transition-all hover:text-blue-400 ${activeSection === AppSection.SUPPORT ? 'text-blue-400' : 'text-slate-400'}`}>Support</button>
            <a href={SUPPORT_INFO.facebook} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-500 transition-colors">Follow</a>
          </div>

          <button 
            onClick={() => forgeCard('VIRTUAL')}
            className="hidden sm:block px-6 py-2.5 rounded-full bg-white text-black font-black text-xs uppercase tracking-widest hover:bg-blue-400 hover:text-white transition-all transform active:scale-95 shadow-xl"
          >
            Quick Forge
          </button>
        </div>
      </nav>

      <main className="pt-24">
        {activeSection === AppSection.HOME && (
          <div className="animate-in fade-in slide-in-from-top-4 duration-1000">
            {/* Massive Hero Section */}
            <header className="px-6 py-20 md:py-32 max-w-7xl mx-auto text-center relative">
               <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-blue-600/10 blur-[150px] rounded-full -z-10" />
               <div className="mb-8 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-black uppercase tracking-[0.3em]">
                 Powered by Advanced Neural Design
               </div>
               <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter leading-[0.9]">
                 AUTOMATIC <br />
                 <span className="gradient-text">CARD GENIUS</span>
               </h1>
               <p className="text-slate-400 text-lg md:text-2xl max-w-3xl mx-auto mb-16 leading-relaxed font-medium">
                 The world's most advanced automatic card forge. Generate high-fidelity bank cards, virtual assets, and gifts with zero manual entry.
               </p>

               {/* Automatic Forge Buttons */}
               <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto mb-20">
                 {[
                   { type: 'BANK' as CardType, label: 'Bank Card', color: 'from-blue-600 to-cyan-500' },
                   { type: 'VIRTUAL' as CardType, label: 'Virtual Card', color: 'from-purple-600 to-pink-500' },
                   { type: 'GIFT' as CardType, label: 'Gift Card', color: 'from-orange-500 to-yellow-500' },
                   { type: 'COUPON' as CardType, label: 'Smart Coupon', color: 'from-emerald-500 to-teal-500' }
                 ].map((item) => (
                    <button 
                      key={item.type}
                      onClick={() => forgeCard(item.type)}
                      className={`group relative p-8 rounded-3xl bg-slate-900 border border-white/5 overflow-hidden transition-all hover:scale-105 hover:border-white/20 hover:shadow-2xl shadow-blue-500/5`}
                    >
                      <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-5 transition-opacity`} />
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:rotate-12 transition-transform`}>
                        {React.createElement(CardIcons[item.type], { className: "w-7 h-7 text-white" })}
                      </div>
                      <span className="block font-black uppercase tracking-widest text-sm text-white group-hover:text-blue-400 transition-colors">{item.label}</span>
                    </button>
                 ))}
               </div>

               <div className="pt-10 border-t border-white/5">
                  <ProcessDiagram />
               </div>
            </header>
          </div>
        )}

        {activeSection === AppSection.GENERATOR && (
          <div className="max-w-7xl mx-auto px-6 py-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="flex flex-col lg:flex-row gap-16 items-start">
               {/* Display Area */}
               <div className="flex-[1.4] w-full flex flex-col items-center">
                  <div className="w-full relative py-20 px-4 flex items-center justify-center rounded-[4rem] bg-gradient-to-b from-slate-900 to-slate-950 border border-white/5 shadow-inner">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.1)_0%,transparent_70%)]" />
                    
                    {currentConfig || isGenerating ? (
                      <CardPreview config={currentConfig || { type: 'BANK', title: 'Forging...', themeColor: '#0f172a', secondaryColor: '#1e293b', subtitle: 'Auto-Generating...' }} isLoading={isGenerating} />
                    ) : null}
                  </div>

                  {!isGenerating && currentConfig && (
                    <div className="mt-12 flex flex-wrap justify-center gap-6 w-full max-w-2xl">
                       <button className="flex-1 min-w-[180px] py-4 px-8 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-black uppercase tracking-widest text-xs transition-all flex items-center justify-center gap-3">
                         <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                         Copy PAN
                       </button>
                       <button className="flex-1 min-w-[180px] py-4 px-8 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black uppercase tracking-widest text-xs transition-all shadow-xl shadow-blue-500/20 flex items-center justify-center gap-3">
                         <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                         Export Card
                       </button>
                    </div>
                  )}
               </div>

               {/* Auto Forge Controls */}
               <div className="flex-1 w-full space-y-8">
                  <div className="glass p-10 rounded-[2.5rem] border-white/10 shadow-2xl relative overflow-hidden">
                     <div className="relative z-10">
                        <h2 className="text-3xl font-black mb-2 uppercase tracking-tighter">Automatic <span className="text-blue-500">Forge</span></h2>
                        <p className="text-slate-400 text-sm mb-8 font-medium">Click any asset type to instantly regenerate a full digital card with fresh design and data.</p>
                        
                        <div className="space-y-4">
                           {(['BANK', 'VIRTUAL', 'GIFT', 'COUPON'] as CardType[]).map(t => (
                              <button 
                                key={t}
                                onClick={() => forgeCard(t)}
                                disabled={isGenerating}
                                className={`w-full p-5 rounded-2xl flex items-center justify-between transition-all border ${currentConfig?.type === t ? 'bg-blue-600/10 border-blue-500 text-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.15)]' : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10'}`}
                              >
                                <div className="flex items-center gap-4">
                                  {React.createElement(CardIcons[t], { className: "w-5 h-5" })}
                                  <span className="font-bold uppercase tracking-widest text-xs">{t} ASSET</span>
                                </div>
                                <svg className={`w-4 h-4 transition-transform ${isGenerating && currentConfig?.type === t ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                </svg>
                              </button>
                           ))}
                        </div>
                     </div>
                  </div>

                  {currentConfig && (
                    <div className="p-8 rounded-[2.5rem] bg-slate-900/50 border border-white/5 space-y-6">
                       <h3 className="text-xs font-black uppercase tracking-[0.3em] text-blue-500">Asset Manifest</h3>
                       <div className="space-y-3">
                          <div className="flex justify-between items-center text-sm py-3 border-b border-white/5">
                            <span className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Title</span>
                            <span className="font-mono text-white">{currentConfig.title}</span>
                          </div>
                          <div className="flex justify-between items-center text-sm py-3 border-b border-white/5">
                            <span className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Identity</span>
                            <span className="font-mono text-white">{currentConfig.cardNumber?.slice(0, 9)} ••••</span>
                          </div>
                          <div className="flex justify-between items-center text-sm py-3 border-b border-white/5">
                            <span className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Aesthetic</span>
                            <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 text-[10px] font-black uppercase">{currentConfig.pattern}</span>
                          </div>
                       </div>
                    </div>
                  )}
               </div>
            </div>
          </div>
        )}

        {activeSection === AppSection.SUPPORT && (
          <div className="animate-in fade-in slide-in-from-right-10 duration-700">
             <SupportSection />
          </div>
        )}
      </main>

      {/* Persistent Support Reminder logic handled in SupportSection */}

      {/* Professional Footer */}
      <footer className="border-t border-white/5 py-20 px-6 bg-slate-950">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
           <div className="col-span-2 space-y-6">
             <div className="flex items-center gap-3">
               <div className="bg-slate-800 p-2 rounded-xl">
                 <CardIcons.VIRTUAL className="w-5 h-5 text-white" />
               </div>
               <span className="text-2xl font-black tracking-tighter uppercase">CARDFORGE <span className="text-blue-500">STUDIO</span></span>
             </div>
             <p className="text-slate-500 max-w-md leading-relaxed">
               The premier destination for automatic digital card generation. Our proprietary design engine uses advanced heuristics to create high-fidelity assets for testing, display, and development.
             </p>
             <div className="flex gap-4">
               <a href={SUPPORT_INFO.facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
               </a>
             </div>
           </div>
           
           <div className="space-y-6">
              <h4 className="text-xs font-black uppercase tracking-[0.3em] text-white">Platform</h4>
              <ul className="space-y-3 text-sm text-slate-500">
                <li><button onClick={() => setActiveSection(AppSection.HOME)} className="hover:text-white transition-colors">Home Studio</button></li>
                <li><button onClick={() => setActiveSection(AppSection.GENERATOR)} className="hover:text-white transition-colors">Card Forge</button></li>
                <li><button onClick={() => setActiveSection(AppSection.SUPPORT)} className="hover:text-white transition-colors">Creator Support</button></li>
              </ul>
           </div>

           <div className="space-y-6">
              <h4 className="text-xs font-black uppercase tracking-[0.3em] text-white">Creator</h4>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                <p className="text-white font-bold">{SUPPORT_INFO.creator}</p>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest">Lead Engineer</p>
                <a href={SUPPORT_INFO.facebook} target="_blank" className="text-blue-400 text-xs block pt-2 hover:underline">Follow Profile</a>
              </div>
           </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 text-center">
           <p className="text-slate-600 text-[10px] uppercase tracking-[0.4em] font-black">© 2024 CARDFORGE AI. Designed for Deployment Excellence.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
