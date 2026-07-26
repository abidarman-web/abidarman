import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'text-lg gap-1.5',
    md: 'text-2xl gap-2',
    lg: 'text-4xl gap-3',
  };

  const boxSizes = {
    sm: 'w-6 h-6 text-xs',
    md: 'w-8 h-8 text-base',
    lg: 'w-12 h-12 text-2xl',
  };

  return (
    <div className={`inline-flex items-center font-extrabold tracking-wider ${sizeClasses[size]} ${className}`}>
      {/* 3D Pixel Voxel Block Icon */}
      <div className={`relative flex items-center justify-center bg-stone-700 dark:bg-stone-800 text-stone-100 rounded border-2 border-stone-500 shadow-[2px_2px_0px_#1c1917] font-mono select-none ${boxSizes[size]}`}>
        <span className="drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">M</span>
        <div className="absolute top-0.5 left-0.5 right-0.5 h-1 bg-stone-400/40 rounded-t-sm" />
      </div>

      <span className="bg-gradient-to-r from-stone-800 via-stone-700 to-amber-600 dark:from-stone-100 dark:via-stone-200 dark:to-orange-400 bg-clip-text text-transparent font-black tracking-tight drop-shadow-sm font-sans">
        MegaPlay
      </span>
    </div>
  );
};
