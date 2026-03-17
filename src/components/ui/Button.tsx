
import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'gold';
}

export const Button = ({ 
  children, 
  className, 
  variant = 'primary', 
  ...props 
}: ButtonProps) => {
  const variants = {
    primary: "bg-reaper-accent text-white hover:opacity-90 transition-opacity shadow-lg shadow-reaper-accent/20",
    secondary: "border border-reaper-accent text-reaper-accent hover:bg-reaper-accent/5 transition-colors",
    ghost: "text-reaper-muted hover:text-reaper-accent transition-colors",
    gold: "bg-reaper-gold text-white hover:opacity-90 transition-opacity"
  };
  
  return (
    <button 
      className={cn(
        "px-8 py-4 font-sans font-semibold text-sm uppercase tracking-[0.15em] flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed rounded-none transition-all",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};
