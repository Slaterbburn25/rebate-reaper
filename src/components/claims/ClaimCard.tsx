
import React from 'react';
import { motion } from 'motion/react';
import { 
  Car, 
  Train, 
  CreditCard, 
  ArrowRight, 
  Loader2, 
  CheckCircle2 
} from 'lucide-react';
import { Claim } from '../../types';
import { Button } from '../ui/Button';

interface ClaimCardProps {
  claim: Claim;
  onReap: (id: string) => void;
}

export const ClaimCard = ({ claim, onReap }: ClaimCardProps) => {
  const Icon = claim.type === 'car_finance' ? Car : claim.type === 'rail_delay' ? Train : CreditCard;
  
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="border border-reaper-border p-8 bg-white group hover:border-reaper-accent transition-colors relative overflow-hidden shadow-sm hover:shadow-xl"
    >
      <div className="flex justify-between items-start mb-6">
        <div className="p-4 bg-reaper-surface text-reaper-accent border border-reaper-border group-hover:border-reaper-accent/30 transition-colors">
          <Icon size={28} />
        </div>
        <div className="text-right">
          <div className="text-[10px] text-reaper-muted uppercase tracking-[0.2em] mb-1 font-bold">Estimated Recovery</div>
          <div className="text-3xl font-display text-reaper-accent">£{claim.estimatedValue.toFixed(2)}</div>
        </div>
      </div>
      
      <h3 className="text-xl mb-3 text-reaper-ink">{claim.title}</h3>
      <p className="text-sm text-reaper-muted mb-8 line-clamp-2 leading-relaxed">{claim.description}</p>
      
      <div className="flex items-center justify-between border-t border-reaper-border pt-6">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-[10px] uppercase tracking-widest text-reaper-muted font-bold">
            {Math.round(claim.confidence * 100)}% Confidence
          </span>
        </div>
        
        <Button 
          variant="ghost" 
          className="p-0 h-auto group-hover:text-reaper-accent"
          onClick={() => onReap(claim.id)}
          disabled={claim.status !== 'pending'}
        >
          {claim.status === 'reaping' ? (
            <Loader2 className="animate-spin" size={18} />
          ) : claim.status === 'reaped' ? (
            <CheckCircle2 size={18} className="text-green-500" />
          ) : (
            <span className="flex items-center gap-1 font-bold">Authorize Reap <ArrowRight size={14} /></span>
          )}
        </Button>
      </div>
    </motion.div>
  );
};
