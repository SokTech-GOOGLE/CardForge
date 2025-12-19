
import React, { useState } from 'react';
import { CardConfig } from '../types';
import { CardIcons } from '../constants';

interface Props {
  config: CardConfig;
  isLoading?: boolean;
}

const CardPreview: React.FC<Props> = ({ config, isLoading }) => {
  const Icon = CardIcons[config.type];
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: x * 15, y: -y * 15 });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  const getPattern = () => {
    switch(config.pattern) {
      case 'MESH':
        return (
          <svg className="absolute inset-0 opacity-20" width="100%" height="100%">
            <pattern id="mesh" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
            <rect width="100%" height="100%" fill="url(#mesh)" />
          </svg>
        );
      case 'DOTS':
        return (
          <svg className="absolute inset-0 opacity-30" width="100%" height="100%">
            <pattern id="dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="white" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#dots)" />
          </svg>
        );
      case 'WAVES':
        return (
          <div className="absolute inset-0 opacity-20 overflow-hidden">
             <div className="absolute w-[200%] h-[200%] -top-1/2 -left-1/2 border-[20px] border-white/20 rounded-full animate-pulse" />
             <div className="absolute w-[150%] h-[150%] -top-1/4 -left-1/4 border-[10px] border-white/10 rounded-full" />
          </div>
        );
      default: return null;
    }
  };

  return (
    <div 
      className="perspective-1000 w-full max-w-[420px]"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div 
        className={`relative aspect-[1.58/1] rounded-[1.5rem] overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.6)] transition-all duration-200 ease-out border border-white/10 ${isLoading ? 'animate-pulse' : ''}`}
        style={{ 
          transform: `rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
          background: `linear-gradient(135deg, ${config.themeColor}, ${config.secondaryColor})` 
        }}
      >
        {/* Pattern & Shimmer */}
        {getPattern()}
        <div className="absolute inset-0 card-shimmer pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />

        {/* Content Layer */}
        <div className="relative h-full p-8 flex flex-col justify-between text-white drop-shadow-2xl">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-4">
              <div className="p-2.5 bg-white/15 rounded-xl backdrop-blur-xl border border-white/20 shadow-lg">
                <Icon className="w-6 h-6" />
              </div>
              <div className="space-y-0.5">
                <h3 className="font-extrabold text-xl leading-none uppercase tracking-widest">{config.title}</h3>
                <p className="text-[10px] text-white/60 font-bold uppercase tracking-widest">{config.issuer || 'CARDFORGE DIGITAL'}</p>
              </div>
            </div>
            
            {/* Contactless Icon */}
            <svg className="w-8 h-8 opacity-40 rotate-90" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
              <path d="M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z"/>
            </svg>
          </div>

          {(config.type === 'BANK' || config.type === 'VIRTUAL') && (
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-10 bg-gradient-to-br from-yellow-300 via-yellow-500 to-yellow-600 rounded-lg shadow-lg border border-yellow-200/30 overflow-hidden relative">
                 <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-black/20" />
                 <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-black/20" />
                 <div className="absolute inset-2 border border-black/10 rounded-sm" />
              </div>
            </div>
          )}

          {config.type === 'COUPON' || config.type === 'GIFT' ? (
             <div className="flex flex-col items-center justify-center flex-grow">
                <div className="bg-white/10 px-6 py-2 rounded-full backdrop-blur-md border border-white/20 mb-2">
                  <span className="text-3xl font-black font-mono tracking-tighter">
                    {config.discount || config.balance || 'PREMIUM'}
                  </span>
                </div>
                <p className="text-xs uppercase tracking-[0.2em] font-black opacity-90">{config.subtitle}</p>
             </div>
          ) : (
            <div className="space-y-6">
              <div className="font-mono text-2xl md:text-2xl tracking-[0.2em] font-medium drop-shadow-lg text-white/95">
                {config.cardNumber || '•••• •••• •••• ••••'}
              </div>
              <div className="flex justify-between items-end">
                <div className="space-y-1">
                  <p className="text-[9px] uppercase font-black tracking-widest text-white/50">Card Holder</p>
                  <p className="text-sm font-bold tracking-widest uppercase">ELITE MEMBER</p>
                </div>
                <div className="flex gap-8">
                  <div className="space-y-1">
                    <p className="text-[9px] uppercase font-black tracking-widest text-white/50">Expiry</p>
                    <p className="text-sm font-mono font-bold">{config.expiry || 'MM/YY'}</p>
                  </div>
                  {config.cvv && (
                     <div className="space-y-1">
                      <p className="text-[9px] uppercase font-black tracking-widest text-white/50">CVV</p>
                      <p className="text-sm font-mono font-bold">***</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* CSS for Perspective */}
      <style>{`
        .perspective-1000 { perspective: 1000px; }
      `}</style>
    </div>
  );
};

export default CardPreview;
