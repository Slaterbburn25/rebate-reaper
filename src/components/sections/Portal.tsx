
import React from 'react';
import { motion } from 'motion/react';
import { Zap, ArrowRight, ShieldCheck, Search } from 'lucide-react';
import { Button } from '../ui/Button';

interface PortalProps {
  onStartScan: () => void;
}

export const Portal = ({ onStartScan }: PortalProps) => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="flex-grow flex flex-col items-center justify-center p-8 text-center"
  >
    <div className="max-w-2xl">
      <div className="bg-reaper-accent/10 p-6 inline-block mb-8">
        <ShieldCheck className="text-reaper-accent" size={48} />
      </div>
      <h2 className="text-5xl font-display text-reaper-accent mb-6">Commander Dashboard</h2>
      <p className="text-reaper-muted text-lg mb-12 leading-relaxed">
        Your account is active. Deploy the Reaper to scan your digital footprint for unclaimed capital. 
        We search for car finance redress, rail delays, and subscription traps in real-time.
      </p>
      <Button onClick={onStartScan} className="px-16 py-8 text-xl">
        Deploy Reaper <Zap size={24} />
      </Button>
    </div>
  </motion.div>
);
