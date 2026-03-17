
import React from 'react';
import { Skull, Bell } from 'lucide-react';

interface NavbarProps {
  step: string;
}

export const Navbar = ({ step }: NavbarProps) => (
  <nav className="border-b border-reaper-border px-8 py-5 flex justify-between items-center bg-white/80 backdrop-blur-lg sticky top-0 z-50">
    <div className="flex items-center gap-3">
      <div className="bg-reaper-accent p-1.5 text-white">
        <Skull size={24} />
      </div>
      <span className="font-display text-2xl tracking-tighter text-reaper-accent uppercase">The Rebate Reaper</span>
    </div>
    
    <div className="hidden md:flex items-center gap-8">
      {['How it works', 'Claims', 'About Us', 'Contact'].map((link) => (
        <a key={link} href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-xs uppercase tracking-[0.2em] font-bold text-reaper-muted hover:text-reaper-accent transition-colors">
          {link}
        </a>
      ))}
      {step === 'dashboard' && (
        <div className="flex items-center gap-4 pl-8 border-l border-reaper-border">
          <div className="w-8 h-8 bg-reaper-gold text-white rounded-none flex items-center justify-center font-bold text-xs">
            SS
          </div>
        </div>
      )}
    </div>
  </nav>
);
