
import React from 'react';
import { Car, Train, CreditCard, ChevronRight } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';

export const ClaimsSectors = () => (
  <section id="claims" className="py-32 px-8">
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-20">
        <SectionHeading subtitle="Target Sectors" title="Billions in Unclaimed Rebates" centered={false} />
        <p className="text-reaper-muted max-w-sm mb-4 font-medium italic border-l-4 border-reaper-gold pl-6">
          "Our mission is to return £500M to UK consumers by 2027 through automated agent persistence."
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { icon: Car, title: "Car Finance Redress", desc: "Automated scans of 2007-2021 PCP agreements for hidden discretionary commission." },
          { icon: Train, title: "Rail Delay Repay", desc: "Real-time ticket matching against national delay data. We file while you're still on the platform." },
          { icon: CreditCard, title: "Subscription Exit", desc: "Identification of 'Zombie Subscriptions' with automated DMCC Act termination notices." }
        ].map((item, i) => (
          <div key={i} className="border border-reaper-border p-10 hover:shadow-2xl transition-all group hover:-translate-y-2 bg-white">
            <item.icon className="text-reaper-gold mb-8 group-hover:scale-110 transition-transform" size={48} />
            <h3 className="text-3xl mb-4 text-reaper-accent leading-none">{item.title}</h3>
            <p className="text-reaper-muted text-sm leading-relaxed mb-10">{item.desc}</p>
            <div className="flex items-center gap-2 text-reaper-accent font-bold text-xs uppercase tracking-widest cursor-pointer hover:gap-4 transition-all">
              Learn More <ChevronRight size={14} />
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
