
import React from 'react';
import { motion } from 'motion/react';
import { Zap, Skull, CheckCircle2 } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';

interface MonetizationProps {
  onSelectTier: (tier: 'solo' | 'pro', rate: number) => void;
}

export const Monetization = ({ onSelectTier }: MonetizationProps) => (
  <motion.div 
    key="monetization"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0 }}
    className="flex-grow flex flex-col items-center justify-center p-6 py-24"
  >
    <SectionHeading subtitle="Authorization Required" title="Authorize Your Personal Reaper" />
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl w-full">
      {/* Solo Hit */}
      <div className="border border-reaper-border bg-white p-12 flex flex-col shadow-sm hover:shadow-xl transition-shadow">
        <div className="text-reaper-gold mb-6 border-b border-reaper-border pb-6"><Zap size={40} /></div>
        <h3 className="text-3xl mb-2 text-reaper-accent font-display">Solo Info</h3>
        <div className="text-5xl font-display mb-8 text-reaper-accent">£4.99 <span className="text-sm font-sans text-reaper-muted font-bold tracking-normal uppercase">/ One-Off</span></div>
        <ul className="text-sm text-reaper-muted space-y-6 mb-12 flex-grow font-medium">
          <li className="flex items-center gap-4"><CheckCircle2 size={20} className="text-reaper-gold" /> Complete report of all identified rebates</li>
          <li className="flex items-center gap-4"><CheckCircle2 size={20} className="text-reaper-gold" /> Step-by-step manual filing instructions</li>
          <li className="flex items-center gap-4"><CheckCircle2 size={20} className="text-reaper-gold" /> No commission on recovered funds</li>
        </ul>
        <Button onClick={() => onSelectTier('solo', 0)} variant="secondary" className="w-full">Select Solo Info</Button>
      </div>
      
      {/* Pro Reaper */}
      <div className="border-4 border-reaper-accent bg-reaper-surface p-12 flex flex-col relative shadow-2xl">
        <div className="absolute top-6 right-[-45px] bg-reaper-gold text-white text-[10px] font-bold py-2 px-14 rotate-45 shadow-lg">RECOMMENDED</div>
        <div className="text-reaper-accent mb-6 border-b border-reaper-border pb-6"><Skull size={40} /></div>
        <h3 className="text-3xl mb-2 text-reaper-accent font-display">Pro Reaper</h3>
        <div className="text-5xl font-display mb-8 text-reaper-accent">£2.99 <span className="text-sm font-sans text-reaper-muted font-bold tracking-normal uppercase">/ month</span></div>
        <ul className="text-sm text-reaper-muted space-y-6 mb-12 flex-grow font-medium">
          <li className="flex items-center gap-4"><CheckCircle2 size={20} className="text-reaper-accent" /> Full Agentic Retrieval (We file for you)</li>
          <li className="flex items-center gap-4"><CheckCircle2 size={20} className="text-reaper-accent" /> 15% Performance Commission</li>
          <li className="flex items-center gap-4"><CheckCircle2 size={20} className="text-reaper-accent" /> 24/7 Monitoring for new apathy taxes</li>
          <li className="flex items-center gap-4"><CheckCircle2 size={20} className="text-reaper-accent" /> Automated escalation to FOS/Ombudsman</li>
        </ul>
        <Button onClick={() => onSelectTier('pro', 0.15)} className="w-full shadow-2xl text-lg py-6">Activate Pro Reaper</Button>
      </div>
    </div>
  </motion.div>
);
