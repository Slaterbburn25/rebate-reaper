/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Skull, 
  Zap, 
  ShieldCheck, 
  ArrowRight, 
  TrendingUp, 
  Train, 
  Car, 
  CreditCard, 
  CheckCircle2,
  AlertCircle,
  Loader2,
  ChevronRight,
  LogOut,
  Settings,
  Bell
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Types ---

interface Claim {
  id: string;
  type: 'car_finance' | 'rail_delay' | 'subscription';
  title: string;
  description: string;
  estimatedValue: number;
  confidence: number;
  action: string;
  status: 'pending' | 'reaping' | 'reaped';
}

// --- Mock Data ---

const MOCK_EMAILS = [
  { subject: "Your BMW Finance Agreement", body: "Agreement PCP-9921 from 2018. Discretionary commission details included." },
  { subject: "Trainline Receipt: London to Manchester", body: "Delayed by 45 minutes on Feb 12th." },
  { subject: "Subscription Confirmation: Gym Membership", body: "Monthly charge of £45.00. No usage detected in 6 months." }
];

// --- Components ---

const Button = ({ 
  children, 
  className, 
  variant = 'primary', 
  ...props 
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'ghost' }) => {
  const variants = {
    primary: "bg-reaper-accent text-black hover:bg-white transition-colors",
    secondary: "border border-white/20 hover:bg-white/10 transition-colors",
    ghost: "text-reaper-muted hover:text-white transition-colors"
  };
  
  return (
    <button 
      className={cn(
        "px-6 py-3 font-display uppercase text-sm tracking-widest flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

const ClaimCard = ({ claim, onReap }: { claim: Claim; onReap: (id: string) => void; key?: string }) => {
  const Icon = claim.type === 'car_finance' ? Car : claim.type === 'rail_delay' ? Train : CreditCard;
  
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="border border-white/10 p-6 bg-white/5 group hover:border-reaper-accent/50 transition-colors relative overflow-hidden"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-reaper-accent/10 text-reaper-accent">
          <Icon size={24} />
        </div>
        <div className="text-right">
          <div className="text-xs text-reaper-muted uppercase tracking-widest mb-1">Estimated Recovery</div>
          <div className="text-2xl font-display text-reaper-accent">£{claim.estimatedValue.toFixed(2)}</div>
        </div>
      </div>
      
      <h3 className="text-lg mb-2">{claim.title}</h3>
      <p className="text-sm text-reaper-muted mb-6 line-clamp-2">{claim.description}</p>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-[10px] uppercase tracking-widest text-reaper-muted">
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
            <span className="flex items-center gap-1">Reap <ArrowRight size={14} /></span>
          )}
        </Button>
      </div>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [step, setStep] = useState<'landing' | 'onboarding' | 'scanning' | 'monetization' | 'dashboard'>('landing');
  const [claims, setClaims] = useState<Claim[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const [totalFound, setTotalFound] = useState(0);

  const [billingTier, setBillingTier] = useState<'none' | 'solo' | 'pro'>('none');
  const [royaltyRate, setRoyaltyRate] = useState(0.15);
  const [logs, setLogs] = useState<string[]>([]);

  const addLog = (msg: string) => {
    setLogs(prev => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 10));
  };

  const startOnboarding = () => setStep('onboarding');
  
  const handleScan = async () => {
    setStep('scanning');
    setIsScanning(true);
    addLog("Initializing secure handshake...");
    
    try {
      const response = await fetch('/api/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emailData: MOCK_EMAILS })
      });
      
      const data = await response.json();
      setClaims(data.map((c: any) => ({ ...c, status: 'pending' })));
      const found = data.reduce((acc: number, c: any) => acc + c.estimatedValue, 0);
      setTotalFound(found);
      
      setTimeout(() => {
        setStep('monetization');
        setIsScanning(false);
        addLog(`Scan complete. Identified £${found.toFixed(2)} in potential rebates.`);
      }, 3000);
    } catch (error) {
      console.error(error);
      setIsScanning(false);
      setStep('dashboard');
    }
  };

  const reapClaim = (id: string) => {
    const claim = claims.find(c => c.id === id);
    if (!claim) return;

    setClaims(prev => prev.map(c => c.id === id ? { ...c, status: 'reaping' } : c));
    addLog(`🤖 Agent initializing for ${claim.type} claim ${id}...`);
    
    setTimeout(() => {
      addLog(`🌍 Navigating to ${claim.type} portal...`);
      setTimeout(() => {
        addLog(`📝 Filling details: Estimated £${claim.estimatedValue.toFixed(2)}...`);
        setTimeout(() => {
          addLog(`📎 Uploading LPA authorization...`);
          setTimeout(() => {
            setClaims(prev => prev.map(c => c.id === id ? { ...c, status: 'reaped' } : c));
            addLog(`✅ SUCCESS: Claim ${id} filed. Proof captured.`);
          }, 1000);
        }, 1000);
      }, 1000);
    }, 1000);
  };

  const reapAll = () => {
    claims.forEach(c => {
      if (c.status === 'pending') reapClaim(c.id);
    });
  };

  const handleSelectTier = (tier: 'solo' | 'pro', rate: number) => {
    addLog(`Authorizing ${tier} tier...`);
    // Simulated Stripe/Payment Gate
    setTimeout(() => {
      setBillingTier(tier);
      setRoyaltyRate(rate);
      setStep('dashboard');
      addLog(`Authorization successful. Welcome to ${tier === 'solo' ? 'Solo Hit' : 'Pro Reaper'} tier.`);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="border-b border-white/10 px-6 py-4 flex justify-between items-center bg-reaper-bg/80 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <Skull className="text-reaper-accent" size={28} />
          <span className="font-display text-xl tracking-tighter">The Rebate Reaper</span>
        </div>
        
        {step === 'dashboard' && (
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-2 text-reaper-muted text-xs uppercase tracking-widest">
              <Bell size={14} />
              <span>Next Sweep: April 17</span>
            </div>
            <div className="w-8 h-8 bg-reaper-accent rounded-full flex items-center justify-center text-black font-bold text-xs">
              SS
            </div>
          </div>
        )}
      </nav>

      <main className="flex-grow flex flex-col">
        <AnimatePresence mode="wait">
          {step === 'landing' && (
            <motion.section 
              key="landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-grow flex flex-col items-center justify-center p-6 text-center"
            >
              <div className="max-w-4xl">
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="inline-block px-4 py-1 border border-reaper-accent/30 text-reaper-accent text-[10px] uppercase tracking-[0.3em] mb-8"
                >
                  Agentic Financial Recovery
                </motion.div>
                
                <h1 className="text-[12vw] md:text-[8vw] leading-[0.85] mb-8 animate-slam">
                  Stop Paying <br />
                  <span className="text-reaper-accent">The Apathy Tax</span>
                </h1>
                
                <p className="text-reaper-muted text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light leading-relaxed">
                  The Reaper identifies and claws back funds from corporations and government entities automatically. 
                  Zero friction. Zero effort. 100% results.
                </p>
                
                <div className="flex flex-col md:flex-row gap-4 justify-center">
                  <Button onClick={startOnboarding} className="text-lg px-12 py-6">
                    Initialize Scan <ArrowRight />
                  </Button>
                  <Button variant="secondary" className="text-lg px-12 py-6">
                    How it works
                  </Button>
                </div>
              </div>
              
              <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-12 text-left max-w-6xl w-full">
                {[
                  { icon: Car, title: "Car Finance Redress", desc: "Scan 2007-2021 PCP/HP agreements for hidden commission." },
                  { icon: Train, title: "Rail Delay Repay", desc: "Automated 15/30/60 claims matched against real-time data." },
                  { icon: CreditCard, title: "Subscription Assassin", desc: "Kill zombie subs using DMCC Act 'Easy-Exit' mandates." }
                ].map((item, i) => (
                  <div key={i} className="border-l border-white/10 pl-6">
                    <item.icon className="text-reaper-accent mb-4" size={32} />
                    <h3 className="text-xl mb-2">{item.title}</h3>
                    <p className="text-reaper-muted text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.section>
          )}

          {step === 'onboarding' && (
            <motion.section 
              key="onboarding"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-grow flex items-center justify-center p-6"
            >
              <div className="max-w-md w-full bg-white/5 border border-white/10 p-10">
                <h2 className="text-3xl mb-4">Grant Authority</h2>
                <p className="text-reaper-muted mb-8 text-sm leading-relaxed">
                  To identify your "Found Money", the Reaper needs limited access to scan your email metadata and transaction history.
                </p>
                
                <div className="space-y-4 mb-10">
                  <div className="flex items-start gap-4 p-4 border border-white/5 bg-white/2">
                    <ShieldCheck className="text-green-500 mt-1" size={20} />
                    <div>
                      <div className="text-sm font-bold">Limited Power of Attorney</div>
                      <div className="text-xs text-reaper-muted">Authorizes the AI to file claims on your behalf.</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 border border-white/5 bg-white/2">
                    <Zap className="text-reaper-accent mt-1" size={20} />
                    <div>
                      <div className="text-sm font-bold">Zero-Audit Infrastructure</div>
                      <div className="text-xs text-reaper-muted">We only see metadata. Your content remains private.</div>
                    </div>
                  </div>
                </div>
                
                <Button onClick={handleScan} className="w-full py-4">
                  Connect & Scan <ArrowRight />
                </Button>
                
                <p className="text-[10px] text-reaper-muted mt-6 text-center uppercase tracking-widest">
                  Secure OAuth 2.0 via Google / Outlook
                </p>
              </div>
            </motion.section>
          )}

          {step === 'scanning' && (
            <motion.section 
              key="scanning"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-grow flex flex-col items-center justify-center p-6"
            >
              <div className="relative w-32 h-32 mb-12">
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 border-4 border-reaper-accent/20 border-t-reaper-accent rounded-full"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Skull className="text-reaper-accent animate-pulse" size={48} />
                </div>
              </div>
              
              <h2 className="text-4xl mb-4">The Reaper is Scanning</h2>
              <div className="text-reaper-muted font-mono text-sm tracking-widest">
                <motion.span
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  PARSING_METADATA...
                </motion.span>
              </div>
              
              <div className="mt-12 max-w-sm w-full space-y-2">
                <div className="h-1 bg-white/10 w-full overflow-hidden">
                  <motion.div 
                    initial={{ x: "-100%" }}
                    animate={{ x: "0%" }}
                    transition={{ duration: 3 }}
                    className="h-full bg-reaper-accent"
                  />
                </div>
                <div className="flex justify-between text-[10px] uppercase tracking-widest text-reaper-muted">
                  <span>Searching Archives</span>
                  <span>78% Complete</span>
                </div>
              </div>
            </motion.section>
          )}

          {step === 'monetization' && (
            <motion.section 
              key="monetization"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex-grow flex flex-col items-center justify-center p-6"
            >
              <h2 className="text-4xl mb-2 text-center">Choose Your Reaper Tier</h2>
              <p className="text-reaper-muted mb-12 text-center max-w-lg">
                The Reaper requires authorization and a success-fee agreement to begin the retrieval process.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl w-full">
                {/* Solo Hit */}
                <div className="border border-white/10 bg-white/5 p-8 flex flex-col">
                  <div className="text-reaper-accent mb-4"><Zap size={32} /></div>
                  <h3 className="text-2xl mb-2">Solo Hit</h3>
                  <div className="text-4xl font-display mb-6">£4.99 <span className="text-sm font-sans text-reaper-muted">/ one-off</span></div>
                  <ul className="text-sm text-reaper-muted space-y-4 mb-10 flex-grow">
                    <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-reaper-accent" /> Immediate filing for all current claims</li>
                    <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-reaper-accent" /> 15% Performance Royalty</li>
                    <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-reaper-accent" /> Standard Agent Priority</li>
                  </ul>
                  <Button onClick={() => handleSelectTier('solo', 0.15)} className="w-full">Select Solo Hit</Button>
                </div>
                
                {/* Pro Reaper */}
                <div className="border-2 border-reaper-accent bg-reaper-accent/5 p-8 flex flex-col relative overflow-hidden">
                  <div className="absolute top-4 right-[-35px] bg-reaper-accent text-black text-[10px] font-bold py-1 px-10 rotate-45">RECOMMENDED</div>
                  <div className="text-reaper-accent mb-4"><Skull size={32} /></div>
                  <h3 className="text-2xl mb-2">Pro Reaper</h3>
                  <div className="text-4xl font-display mb-6">£2.99 <span className="text-sm font-sans text-reaper-muted">/ month</span></div>
                  <ul className="text-sm text-reaper-muted space-y-4 mb-10 flex-grow">
                    <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-reaper-accent" /> Continuous 24/7 Sweep & File</li>
                    <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-reaper-accent" /> 12% Performance Royalty</li>
                    <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-reaper-accent" /> FOS Escalation (Pro-Only)</li>
                    <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-reaper-accent" /> High-Priority Agent Queue</li>
                  </ul>
                  <Button onClick={() => handleSelectTier('pro', 0.12)} className="w-full">Go Pro Reaper</Button>
                </div>
              </div>
            </motion.section>
          )}

          {step === 'dashboard' && (
            <motion.section 
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex-grow p-6 md:p-12 max-w-7xl mx-auto w-full"
            >
              <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
                <div>
                  <div className="text-reaper-muted text-xs uppercase tracking-[0.3em] mb-4">Total Found Money</div>
                  <h2 className="text-7xl md:text-9xl leading-none">£{totalFound.toFixed(2)}</h2>
                </div>
                
                <div className="flex flex-col gap-4 w-full md:w-auto">
                  <Button onClick={reapAll} className="px-12 py-6 text-lg">
                    Reap All Claims <Zap size={20} />
                  </Button>
                  <div className="text-[10px] text-reaper-muted uppercase tracking-widest text-center">
                    15% Performance Fee Applies
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence>
                  {claims.map(claim => (
                    <ClaimCard key={claim.id} claim={claim} onReap={reapClaim} />
                  ))}
                </AnimatePresence>
                
                {claims.length === 0 && (
                  <div className="col-span-full border border-dashed border-white/10 p-20 flex flex-col items-center justify-center text-reaper-muted">
                    <AlertCircle size={48} className="mb-4 opacity-20" />
                    <p className="uppercase tracking-widest text-sm">No new claims identified in this cycle.</p>
                  </div>
                )}
              </div>

              {/* War Room / Logs */}
              <div className="mt-16 bg-black border border-white/10 p-6 font-mono text-xs relative overflow-hidden">
                <div className="flex items-center gap-2 mb-4 text-reaper-accent">
                  <div className="w-2 h-2 rounded-full bg-reaper-accent animate-pulse" />
                  <span className="uppercase tracking-widest font-bold">Live Execution Log (The War Room)</span>
                </div>
                <div className="space-y-2 h-40 overflow-y-auto custom-scrollbar">
                  {logs.map((log, i) => (
                    <div key={i} className={cn(
                      "opacity-0 animate-in fade-in slide-in-from-left-2 fill-mode-forwards",
                      i === 0 ? "text-white" : "text-reaper-muted"
                    )} style={{ animationDelay: `${i * 100}ms` }}>
                      {log}
                    </div>
                  ))}
                  {logs.length === 0 && <div className="text-reaper-muted/30 italic">Awaiting agent activation...</div>}
                </div>
                
                {/* Decoration */}
                <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                  <Skull size={100} />
                </div>
              </div>
              
              {/* Stats / Activity */}
              <div className="mt-24 grid grid-cols-1 md:grid-cols-4 gap-8 border-t border-white/10 pt-12">
                {[
                  { label: "Active Claims", value: claims.filter(c => c.status !== 'pending').length },
                  { label: "Success Rate", value: "94.2%" },
                  { label: "Total Reaped", value: `£${claims.filter(c => c.status === 'reaped').reduce((acc, c) => acc + c.estimatedValue, 0).toFixed(2)}` },
                  { label: "Next Billing", value: "17 Apr" }
                ].map((stat, i) => (
                  <div key={i}>
                    <div className="text-[10px] text-reaper-muted uppercase tracking-widest mb-2">{stat.label}</div>
                    <div className="text-2xl font-display">{stat.value}</div>
                  </div>
                ))}
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 p-6 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-reaper-muted">
        <div>© 2026 The Rebate Reaper. FCA Regulated CMC.</div>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">Terms of Authority</a>
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">DMCC Compliance</a>
        </div>
      </footer>
    </div>
  );
}
