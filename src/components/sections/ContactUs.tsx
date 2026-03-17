
import React from 'react';
import { Mail, Phone, MapPin, Zap } from 'lucide-react';
import { Button } from '../ui/Button';

export const ContactUs = () => (
  <section id="contact" className="py-32 px-8">
    <div className="max-w-7xl mx-auto">
      <div className="bg-reaper-surface border border-reaper-border grid grid-cols-1 lg:grid-cols-3 overflow-hidden">
        <div className="p-12 lg:p-20 bg-reaper-accent text-white lg:col-span-1">
          <h2 className="text-4xl mb-8">Reach the <br />War Room</h2>
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <Mail className="text-reaper-gold" size={20} />
              <div>
                <div className="text-xs uppercase tracking-widest opacity-60 mb-1">Email</div>
                <div className="font-bold">ops@rebatereaper.com</div>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Phone className="text-reaper-gold" size={20} />
              <div>
                <div className="text-xs uppercase tracking-widest opacity-60 mb-1">Phone</div>
                <div className="font-bold">+44 (0) 20 7946 0123</div>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <MapPin className="text-reaper-gold" size={20} />
              <div>
                <div className="text-xs uppercase tracking-widest opacity-60 mb-1">Headquarters</div>
                <div className="font-bold">The City, London, EC2V</div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="p-12 lg:p-20 lg:col-span-2">
          <h3 className="text-3xl mb-8 text-reaper-accent">Send an Inquiry</h3>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-8" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-reaper-muted">Full Name</label>
              <input type="text" className="w-full bg-white border border-reaper-border p-4 focus:border-reaper-accent outline-none transition-colors" placeholder="John Doe" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-reaper-muted">Email Address</label>
              <input type="email" className="w-full bg-white border border-reaper-border p-4 focus:border-reaper-accent outline-none transition-colors" placeholder="john@example.com" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-reaper-muted">Your Message</label>
              <textarea rows={4} className="w-full bg-white border border-reaper-border p-4 focus:border-reaper-accent outline-none transition-colors" placeholder="How can the Reaper help you?"></textarea>
            </div>
            <Button className="md:col-span-2 py-6">Send Transmission <Zap size={18} /></Button>
          </form>
        </div>
      </div>
    </div>
  </section>
);
