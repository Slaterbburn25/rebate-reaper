
import React from 'react';
import { Zap, Scale, Building2 } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';

export const HowItWorks = () => (
  <section id="how-it-works" className="py-32 px-8 bg-reaper-surface border-y border-reaper-border">
    <div className="max-w-7xl mx-auto">
      <SectionHeading subtitle="Why Rebate Reaper" title="The Future of Financial Agency" />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
        {[
          { 
            icon: Zap, 
            title: "Agentic Automation", 
            desc: "Unlike standard 'no-win-no-fee' lawyers, our AI files directly into corporate portals in seconds, not months." 
          },
          { 
            icon: Scale, 
            title: "DMCC Compliant", 
            desc: "Built on the 2024 Digital Markets & Consumer Act, ensuring your right to easy-exit and fair play is enforced." 
          },
          { 
            icon: Building2, 
            title: "Regulated CMC", 
            desc: "The Rebate Reaper is a fully registered Claims Management Company, providing a layer of trust standard AI tools lack." 
          }
        ].map((item, i) => (
          <div key={i} className="flex flex-col gap-6 group">
            <div className="w-16 h-16 bg-white border border-reaper-border flex items-center justify-center text-reaper-accent group-hover:border-reaper-accent transition-colors">
              <item.icon size={32} />
            </div>
            <h3 className="text-2xl text-reaper-accent">{item.title}</h3>
            <p className="text-reaper-muted leading-relaxed font-medium">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
