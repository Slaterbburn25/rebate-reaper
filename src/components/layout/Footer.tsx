
import React from 'react';
import { Skull, ArrowRight } from 'lucide-react';

export const Footer = () => (
  <footer className="border-t border-reaper-border bg-reaper-surface p-12 lg:p-20">
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row justify-between items-start gap-12 mb-20">
        <div className="max-w-xs">
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-reaper-accent p-1 text-white"><Skull size={20} /></div>
            <span className="font-display text-lg tracking-tighter text-reaper-accent uppercase">Rebate Reaper</span>
          </div>
          <p className="text-reaper-muted text-sm leading-relaxed mb-8">
            The world's first agentic CMC. Recovering billions in apathy-trapped capital for the modern consumer.
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
          <div className="space-y-6">
            <div className="text-[10px] uppercase tracking-widest font-bold text-reaper-accent">Navigation</div>
            <ul className="text-sm text-reaper-muted space-y-4 font-medium">
              <li><a href="#" className="hover:text-reaper-accent">Initialize Scan</a></li>
              <li><a href="#how-it-works" className="hover:text-reaper-accent">How it Works</a></li>
              <li><a href="#claims" className="hover:text-reaper-accent">Claim Sectors</a></li>
            </ul>
          </div>
          <div className="space-y-6">
            <div className="text-[10px] uppercase tracking-widest font-bold text-reaper-accent">Legal</div>
            <ul className="text-sm text-reaper-muted space-y-4 font-medium">
              <li><a href="#" className="hover:text-reaper-accent">Terms of Authority</a></li>
              <li><a href="#" className="hover:text-reaper-accent">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-reaper-accent">FCA Disclosure</a></li>
            </ul>
          </div>
          <div className="space-y-6 col-span-2 md:col-span-1">
            <div className="text-[10px] uppercase tracking-widest font-bold text-reaper-accent">Stay Updated</div>
            <div className="flex">
              <input type="email" className="bg-white border border-reaper-border p-3 text-xs w-full outline-none focus:border-reaper-accent" placeholder="Your Email" />
              <button className="bg-reaper-accent text-white px-4 py-3"><ArrowRight size={14} /></button>
            </div>
          </div>
        </div>
      </div>
      
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-12 border-t border-reaper-border text-[10px] uppercase tracking-[0.2em] font-bold text-reaper-muted">
        <div>© 2026 The Rebate Reaper. FCA Regulated CMC #129930.</div>
        <div className="flex gap-8">
          <span>Security Audited</span>
          <span>ISO 27001</span>
          <span>Agentic CMC v1.2</span>
        </div>
      </div>
    </div>
  </footer>
);
