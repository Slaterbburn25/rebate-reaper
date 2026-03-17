
import React from 'react';
import { motion } from 'motion/react';
import { TrendingUp, ArrowRight, AlertCircle } from 'lucide-react';
import { Button } from '../ui/Button';

interface ResultsProps {
  totalFound: number;
  count: number;
  onProceed: () => void;
}

export const Results = ({ totalFound, count, onProceed }: ResultsProps) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    className="flex-grow flex flex-col items-center justify-center p-8 text-center"
  >
    <div className="max-w-3xl w-full bg-white border-4 border-reaper-accent p-12 md:p-20 shadow-2xl relative">
      <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-reaper-accent text-white px-8 py-2 font-bold text-xs uppercase tracking-widest">
        Scan Results Finalized
      </div>

      <div className="text-reaper-muted uppercase tracking-[0.4em] text-xs font-bold mb-6">Total Recovery Identified</div>
      <h2 className="text-7xl md:text-9xl font-display text-reaper-accent mb-8 leading-none">
        £{totalFound.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
      </h2>

      <div className="inline-flex items-center gap-2 text-green-600 font-bold mb-12">
        <TrendingUp size={20} /> {count} actionable claims detected
      </div>

      <p className="text-reaper-muted mb-12 leading-relaxed max-w-lg mx-auto">
        Our AI has identified significant rebates across car finance, rail travel, and unused subscriptions. 
        You are legally entitled to retrieve these funds.
      </p>

      <Button onClick={onProceed} className="w-full py-6 text-xl">
        Authorize Retrieval <ArrowRight />
      </Button>

      <div className="mt-8 flex items-center justify-center gap-2 text-[10px] text-reaper-muted uppercase tracking-widest">
        <AlertCircle size={12} /> Legal Proofs Generated
      </div>
    </div>
  </motion.div>
);
