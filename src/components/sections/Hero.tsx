
import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, ArrowRight, TrendingUp } from 'lucide-react';
import { Button } from '../ui/Button';

interface HeroProps {
  onStart: () => void;
}

export const Hero = ({ onStart }: HeroProps) => (
  <section className="relative overflow-hidden pt-24 pb-32 px-8">
    <div className="max-w-7xl mx-auto flex flex-col items-center text-center relative z-10">
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="inline-flex items-center gap-2 px-6 py-2 border-l-4 border-reaper-gold bg-reaper-surface text-reaper-accent text-[10px] uppercase tracking-[0.4em] font-bold mb-12 shadow-sm"
      >
        <ShieldCheck size={14} className="text-reaper-gold" />
        Regulated Financial Retrieval
      </motion.div>
      
      <h1 className="text-[14vw] md:text-[9vw] leading-[0.85] mb-12 text-reaper-accent animate-slam">
        RECOVER <br />
        <span className="text-reaper-gold">YOUR MONEY</span>
      </h1>
      
      <p className="text-reaper-muted text-lg md:text-2xl max-w-3xl mx-auto mb-16 font-medium leading-relaxed">
        Stop paying the 'Apathy Tax'. Our proprietary AI agent identifies and files for the financial rebates you are legally owed.
      </p>
      
      <div className="flex flex-col md:flex-row gap-6 justify-center w-full md:w-auto">
        <Button onClick={onStart} className="text-lg px-16 py-8">
          Initialize Scan <ArrowRight />
        </Button>
        <Button variant="secondary" className="text-lg px-16 py-8">
          Our Performance <TrendingUp size={20} />
        </Button>
      </div>
    </div>

    {/* Geometric Decoration */}
    <div className="absolute top-0 right-0 w-1/3 h-full bg-reaper-surface -z-10 translate-x-1/2 -skew-x-12" />
    <div className="absolute bottom-0 left-0 w-64 h-64 border border-reaper-border -z-10 -translate-x-1/2 translate-y-1/2 rotate-45" />
  </section>
);
