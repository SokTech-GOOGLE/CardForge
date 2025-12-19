
import React from 'react';

const ProcessDiagram: React.FC = () => {
  return (
    <div className="w-full max-w-4xl mx-auto py-12 px-4">
      <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative">
        {/* Connection Line Desktop */}
        <div className="hidden md:block absolute top-12 left-20 right-20 h-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 z-0 opacity-20" />

        {/* Step 1 */}
        <div className="flex flex-col items-center gap-4 z-10 relative">
          <div className="w-24 h-24 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center backdrop-blur-xl group transition-all duration-300 hover:scale-110 shadow-[0_0_20px_rgba(59,130,246,0.2)]">
            <svg className="w-10 h-10 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </div>
          <div className="text-center">
            <h4 className="font-bold text-white">Describe</h4>
            <p className="text-xs text-slate-400 max-w-[120px]">Tell AI what kind of card you need</p>
          </div>
        </div>

        {/* Step 2 */}
        <div className="flex flex-col items-center gap-4 z-10 relative">
          <div className="w-24 h-24 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center backdrop-blur-xl group transition-all duration-300 hover:scale-110 shadow-[0_0_20px_rgba(168,85,247,0.2)]">
            <svg className="w-10 h-10 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div className="text-center">
            <h4 className="font-bold text-white">Generate</h4>
            <p className="text-xs text-slate-400 max-w-[120px]">Gemini AI builds your design instantly</p>
          </div>
        </div>

        {/* Step 3 */}
        <div className="flex flex-col items-center gap-4 z-10 relative">
          <div className="w-24 h-24 rounded-full bg-pink-500/10 border border-pink-500/20 flex items-center justify-center backdrop-blur-xl group transition-all duration-300 hover:scale-110 shadow-[0_0_20px_rgba(236,72,153,0.2)]">
            <svg className="w-10 h-10 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          </div>
          <div className="text-center">
            <h4 className="font-bold text-white">Deploy</h4>
            <p className="text-xs text-slate-400 max-w-[120px]">Export and use your digital assets</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProcessDiagram;
