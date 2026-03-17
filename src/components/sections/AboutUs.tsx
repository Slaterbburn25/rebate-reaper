
import React from 'react';
import { Skull, Users } from 'lucide-react';

export const AboutUs = () => (
  <section id="about-us" className="py-32 px-8 bg-reaper-accent text-white relative overflow-hidden">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
      <div>
        <div className="text-reaper-gold text-xs uppercase tracking-[0.4em] font-bold mb-6">About the Reaper</div>
        <h2 className="text-5xl md:text-7xl font-display leading-[0.9] mb-10">THE MERCENARY <br /> <span className="text-reaper-gold">AI MODEL</span></h2>
        <p className="text-white/80 text-lg mb-12 leading-relaxed">
          Founded by a team of legal engineers and AI researchers, The Rebate Reaper was built to solve the "Administrative Burden" of recovery. 
          Large corporations bet on your apathy; we bet on our algorithms. 
        </p>
        <div className="flex items-center gap-12">
          <div>
            <div className="text-4xl font-display text-reaper-gold">£24M+</div>
            <div className="text-[10px] uppercase tracking-widest opacity-60">Reclaimed to Date</div>
          </div>
          <div>
            <div className="text-4xl font-display text-reaper-gold">85k</div>
            <div className="text-[10px] uppercase tracking-widest opacity-60">Active Agents</div>
          </div>
        </div>
      </div>
      <div className="relative">
        <div className="aspect-square bg-white/5 border border-white/10 p-12 flex items-center justify-center relative">
          <Skull size={200} className="text-white/10" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-12">
            <div className="bg-reaper-gold p-4 mb-6 shadow-2xl">
              <Users size={40} className="text-white" />
            </div>
            <div className="text-xl font-display uppercase italic tracking-tighter">"Efficiency through agentic persistence."</div>
            <div className="text-xs uppercase tracking-widest mt-4 opacity-60">— The Reaper Manifesto</div>
          </div>
        </div>
      </div>
    </div>
  </section>
);
