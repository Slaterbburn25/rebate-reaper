
import React from 'react';
import { motion } from 'motion/react';
import { Search } from 'lucide-react';

export const Scanning = () => (
  <motion.div 
    key="scanning"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="flex-grow flex flex-col items-center justify-center p-6"
  >
    <div className="relative w-48 h-48 mb-16">
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 border-[8px] border-reaper-surface border-t-reaper-gold rounded-full"
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Search className="text-reaper-accent" size={64} />
        </motion.div>
      </div>
    </div>
    
    <h2 className="text-5xl mb-4 text-reaper-accent">The Reaper is Scanning</h2>
    <div className="text-reaper-gold font-mono text-sm tracking-[0.4em] font-bold">
      <motion.span
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        IDENTIFYING_REBATES...
      </motion.span>
    </div>
    
    <div className="mt-16 max-w-md w-full space-y-4">
      <div className="h-2 bg-reaper-surface w-full overflow-hidden border border-reaper-border">
        <motion.div 
          initial={{ x: "-100%" }}
          animate={{ x: "0%" }}
          transition={{ duration: 3 }}
          className="h-full bg-reaper-accent"
        />
      </div>
      <div className="flex justify-between text-[10px] uppercase tracking-widest text-reaper-muted font-bold">
        <span>Searching Archives</span>
        <span>78% Complete</span>
      </div>
    </div>
  </motion.div>
);
