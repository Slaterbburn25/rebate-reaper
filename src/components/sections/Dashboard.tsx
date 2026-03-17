
import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, AlertCircle, Skull, Download, ShieldCheck, Search, FileText } from 'lucide-react';
import { Claim } from '../../types';
import { Button } from '../ui/Button';
import { ClaimCard } from '../claims/ClaimCard';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface DashboardProps {
  claims: Claim[];
  totalFound: number;
  logs: string[];
  billingTier: string;
  onReap: (id: string) => void;
  onReapAll: () => void;
}

export const Dashboard = ({ claims, totalFound, logs, billingTier, onReap, onReapAll }: DashboardProps) => {
  const isSolo = billingTier === 'solo';

  return (
    <motion.div 
      key="dashboard"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex-grow p-8 md:p-20 max-w-7xl mx-auto w-full"
    >
      <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-24">
        <div className="border-l-8 border-reaper-gold pl-10">
          <div className="text-reaper-muted text-xs uppercase tracking-[0.4em] mb-4 font-bold">
            {isSolo ? 'Identification Report Ready' : 'Authenticated Recovery Potential'}
          </div>
          <h2 className="text-8xl md:text-[10rem] leading-none text-reaper-accent font-display">£{totalFound.toFixed(2)}</h2>
        </div>
        
        <div className="flex flex-col gap-4 w-full md:w-auto">
          {isSolo ? (
            <Button className="px-16 py-8 text-xl bg-reaper-gold">
              Download Full Report <Download size={24} />
            </Button>
          ) : (
            <Button onClick={onReapAll} className="px-16 py-8 text-xl">
              Reap All Claims <Zap size={24} />
            </Button>
          )}
          <div className="text-[10px] text-reaper-muted uppercase tracking-[0.2em] text-center font-bold">
            {isSolo ? 'No further commission applies' : '15% Performance Fee Deducted at Source'}
          </div>
        </div>
      </div>

      {isSolo && (
        <div className="mb-16 p-8 bg-reaper-surface border-l-4 border-reaper-gold">
          <div className="flex items-center gap-4 mb-4 text-reaper-accent">
            <ShieldCheck size={24} />
            <h3 className="text-2xl font-display uppercase tracking-tight">Manual Retrieval Active</h3>
          </div>
          <p className="text-reaper-muted max-w-2xl leading-relaxed">
            You have chosen the **Solo Info** path. Below are the verified details our AI identified. 
            Download your report for the specific claim reference numbers and template letters needed to retrieve these funds manually.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        <AnimatePresence>
          {claims.map(claim => (
            <div key={claim.id} className="relative">
              <ClaimCard claim={claim} onReap={onReap} />
              {isSolo && (
                <div className="absolute top-4 right-4 bg-reaper-gold text-white text-[8px] font-bold px-3 py-1 uppercase tracking-widest">
                  Verified
                </div>
              )}
            </div>
          ))}
        </AnimatePresence>
        
        {claims.length === 0 && (
          <div className="col-span-full border-2 border-dashed border-reaper-border p-32 flex flex-col items-center justify-center text-reaper-muted bg-reaper-surface">
            <AlertCircle size={64} className="mb-6 opacity-20" />
            <p className="uppercase tracking-[0.3em] text-sm font-bold">Awaiting Next Retrieval Cycle</p>
          </div>
        )}
      </div>

      {/* War Room / Logs - Only show active logs if Pro */}
      <div className="mt-24 bg-reaper-accent p-10 font-mono text-xs relative overflow-hidden shadow-2xl">
        <div className="flex items-center gap-3 mb-8 text-reaper-gold">
          <div className={cn("w-3 h-3 rounded-full bg-reaper-gold", !isSolo && "animate-pulse")} />
          <span className="uppercase tracking-[0.4em] font-bold text-sm">
            {isSolo ? 'Asset Identification Log' : 'Agentic Execution Log (The War Room)'}
          </span>
        </div>
        <div className="space-y-3 h-48 overflow-y-auto custom-scrollbar">
          {logs.map((log, i) => (
            <div key={i} className={cn(
              "opacity-0 animate-in fade-in slide-in-from-left-4 fill-mode-forwards font-medium",
              i === 0 ? "text-white" : "text-white/40"
            )} style={{ animationDelay: `${i * 100}ms` }}>
              {log}
            </div>
          ))}
          {logs.length === 0 && <div className="text-white/20 italic tracking-widest">ESTABLISHING CONNECTION...</div>}
        </div>
        
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none text-white">
          {isSolo ? <FileText size={120} /> : <Skull size={120} />}
        </div>
      </div>
      
      {/* Stats / Activity */}
      <div className="mt-32 grid grid-cols-1 md:grid-cols-4 gap-12 border-t border-reaper-border pt-16">
        {[
          { label: isSolo ? "Total Reports" : "Active Claims", value: claims.length },
          { label: "Success Audit", value: "94.2%" },
          { label: isSolo ? "Potential Value" : "Asset Retrieval", value: `£${totalFound.toFixed(2)}` },
          { label: "Status", value: isSolo ? 'MANUAL' : 'REAPING' }
        ].map((stat, i) => (
          <div key={i} className="flex flex-col gap-2">
            <div className="text-[10px] text-reaper-muted uppercase tracking-[0.4em] font-bold">{stat.label}</div>
            <div className="text-3xl font-display text-reaper-accent">{stat.value}</div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};
