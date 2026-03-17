
import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, User, ArrowRight, ShieldCheck } from 'lucide-react';
import { Button } from '../ui/Button';

interface AuthProps {
  onAuthenticated: () => void;
}

export const Auth = ({ onAuthenticated }: AuthProps) => {
  const [mode, setMode] = useState<'login' | 'register'>('register');

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex-grow flex items-center justify-center p-6 bg-reaper-surface"
    >
      <div className="max-w-md w-full bg-white border border-reaper-border p-10 shadow-2xl">
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-1 bg-reaper-accent text-white text-[10px] uppercase tracking-widest font-bold">
            <ShieldCheck size={12} /> Secure Access
          </div>
        </div>

        <h2 className="text-4xl font-display text-reaper-accent text-center mb-2">
          {mode === 'register' ? 'Join the Hunt' : 'Welcome Back'}
        </h2>
        <p className="text-reaper-muted text-center text-sm mb-10">
          {mode === 'register' 
            ? 'Create your mercenary account to begin the retrieval.' 
            : 'Access your secure War Room portal.'}
        </p>

        <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onAuthenticated(); }}>
          {mode === 'register' && (
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-reaper-muted">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-reaper-muted" size={18} />
                <input 
                  type="text" 
                  required
                  className="w-full bg-reaper-surface border border-reaper-border p-4 pl-12 focus:border-reaper-accent outline-none transition-colors" 
                  placeholder="Slater Burn" 
                />
              </div>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-reaper-muted">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-reaper-muted" size={18} />
              <input 
                type="email" 
                required
                className="w-full bg-reaper-surface border border-reaper-border p-4 pl-12 focus:border-reaper-accent outline-none transition-colors" 
                placeholder="ops@mercenary.com" 
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-reaper-muted">Secret Key</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-reaper-muted" size={18} />
              <input 
                type="password" 
                required
                className="w-full bg-reaper-surface border border-reaper-border p-4 pl-12 focus:border-reaper-accent outline-none transition-colors" 
                placeholder="••••••••" 
              />
            </div>
          </div>

          <Button type="submit" className="w-full py-5 text-lg">
            {mode === 'register' ? 'Deploy Account' : 'Enter War Room'} <ArrowRight size={18} />
          </Button>
        </form>

        <div className="mt-8 pt-8 border-t border-reaper-border text-center text-xs">
          <span className="text-reaper-muted">
            {mode === 'register' ? 'Already a mercenary?' : 'New to the Reaper?'}
          </span>
          <button 
            onClick={() => setMode(mode === 'register' ? 'login' : 'register')}
            className="ml-2 text-reaper-accent font-bold uppercase tracking-widest hover:underline"
          >
            {mode === 'register' ? 'Sign In' : 'Create Account'}
          </button>
        </div>
      </div>
    </motion.div>
  );
};
