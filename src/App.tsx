/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

// Types
import { Claim } from './types';

// Data
import { MOCK_EMAILS } from './data/mockData';

// Layout
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';

// Sections
import { Hero } from './components/sections/Hero';
import { HowItWorks } from './components/sections/HowItWorks';
import { ClaimsSectors } from './components/sections/ClaimsSectors';
import { AboutUs } from './components/sections/AboutUs';
import { ContactUs } from './components/sections/ContactUs';
import { Auth } from './components/sections/Auth';
import { Portal } from './components/sections/Portal';
import { Onboarding } from './components/sections/Onboarding';
import { Scanning } from './components/sections/Scanning';
import { Results } from './components/sections/Results';
import { Monetization } from './components/sections/Monetization';
import { Dashboard } from './components/sections/Dashboard';

type AppStep = 'landing' | 'auth' | 'portal' | 'onboarding' | 'scanning' | 'results' | 'monetization' | 'dashboard';

export default function App() {
  const [step, setStep] = useState<AppStep>('landing');
  const [claims, setClaims] = useState<Claim[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const [totalFound, setTotalFound] = useState(0);

  const [billingTier, setBillingTier] = useState<'none' | 'solo' | 'pro'>('none');
  const [royaltyRate, setRoyaltyRate] = useState(0.15);
  const [logs, setLogs] = useState<string[]>([]);

  const addLog = (msg: string) => {
    setLogs(prev => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 10));
  };

  const startAuth = () => setStep('auth');
  const handleAuthenticated = () => setStep('portal');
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
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error("Server Error Response:", errorText);
        throw new Error(`Server returned ${response.status}: ${errorText}`);
      }

      const data = await response.json();
      console.log("Scan Data Received:", data);
      
      if (Array.isArray(data)) {
        setClaims(data.map((c: any) => ({ ...c, status: 'pending' })));
        const found = data.reduce((acc: number, c: any) => acc + (c.estimatedValue || 0), 0);
        setTotalFound(found);
        
        setTimeout(() => {
          setStep('results');
          setIsScanning(false);
          addLog(`Scan complete. Identified £${found.toFixed(2)} in potential rebates.`);
        }, 3000);
      } else {
        console.error("Invalid Data Format (not an array):", data);
        throw new Error("Invalid response format: Expected an array of claims.");
      }
    } catch (error) {
      console.error("Scan Process Failed:", error);
      setIsScanning(false);
      addLog(`❌ Scan failed: ${error.message}`);
      // Fallback: If it fails, show an empty dashboard instead of crashing
      setClaims([]);
      setStep('dashboard');
    }
  };

  const proceedToMonetization = () => setStep('monetization');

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
    setTimeout(() => {
      setBillingTier(tier);
      setRoyaltyRate(rate);
      setStep('dashboard');
      addLog(`Authorization successful. Welcome to ${tier === 'solo' ? 'Solo Info' : 'Pro Reaper'} tier.`);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar step={step} />

      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {step === 'landing' && (
            <motion.div 
              key="landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Hero onStart={startAuth} />
              <HowItWorks />
              <ClaimsSectors />
              <AboutUs />
              <ContactUs />
            </motion.div>
          )}

          {step === 'auth' && (
            <Auth onAuthenticated={handleAuthenticated} />
          )}

          {step === 'portal' && (
            <Portal onStartScan={startOnboarding} />
          )}

          {step === 'onboarding' && (
            <Onboarding onScan={handleScan} />
          )}

          {step === 'scanning' && (
            <Scanning />
          )}

          {step === 'results' && (
            <Results 
              totalFound={totalFound} 
              count={claims.length} 
              onProceed={proceedToMonetization} 
            />
          )}

          {step === 'monetization' && (
            <Monetization onSelectTier={handleSelectTier} />
          )}

          {step === 'dashboard' && (
            <Dashboard 
              claims={claims}
              totalFound={totalFound}
              logs={logs}
              billingTier={billingTier}
              onReap={reapClaim}
              onReapAll={reapAll}
            />
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
