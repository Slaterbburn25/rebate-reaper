
import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Zap, ArrowRight } from 'lucide-react';
import { Button } from '../ui/Button';

interface OnboardingProps {
  onScan: () => void;
}

export const Onboarding = ({ onScan }: OnboardingProps) => (
  <motion.div 
    key="onboarding"
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 1.05 }}
    className="flex-grow flex items-center justify-center p-6"
  >
    <div className="max-w-2xl w-full bg-white border border-reaper-border p-12 md:p-20 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 p-8 opacity-5">
        <ShieldCheck size={120} />
      </div>
      
      <h2 className="text-5xl mb-6 text-reaper-accent">Grant Authority</h2>
      <p className="text-reaper-muted mb-12 text-lg leading-relaxed">
        To identify your "Found Money", the Reaper needs limited access to scan your email metadata and transaction history.
      </p>
      
      <div className="space-y-6 mb-12">
        <div className="flex items-start gap-6 p-6 border border-reaper-border bg-reaper-surface group hover:border-reaper-accent transition-colors">
          <div className="bg-white p-3 border border-reaper-border group-hover:border-reaper-accent text-reaper-accent">
            <ShieldCheck size={24} />
          </div>
          <div>
            <div className="text-lg font-bold text-reaper-accent">Limited Power of Attorney</div>
            <div className="text-sm text-reaper-muted">Authorizes the AI to file claims on your behalf. Standard CMC protection.</div>
          </div>
        </div>
        <div className="flex items-start gap-6 p-6 border border-reaper-border bg-reaper-surface group hover:border-reaper-accent transition-colors">
          <div className="bg-white p-3 border border-reaper-border group-hover:border-reaper-accent text-reaper-accent">
            <Zap size={24} />
          </div>
          <div>
            <div className="text-lg font-bold text-reaper-accent">Zero-Audit Infrastructure</div>
            <div className="text-sm text-reaper-muted">We only see metadata. Your content remains encrypted and private.</div>
          </div>
        </div>
      </div>
      
      <Button onClick={onScan} className="w-full py-6 text-lg">
        Establish Connection & Scan <ArrowRight />
      </Button>
      
      <p className="text-[10px] text-reaper-muted mt-10 text-center uppercase tracking-[0.3em] font-bold">
        Secure OAuth 2.0 via Google / Microsoft / Trainline
      </p>
    </div>
  </motion.div>
);
