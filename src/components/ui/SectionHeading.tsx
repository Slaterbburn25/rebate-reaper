
import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SectionHeadingProps {
  subtitle: string;
  title: string;
  centered?: boolean;
  className?: string;
}

export const SectionHeading = ({ subtitle, title, centered = true, className }: SectionHeadingProps) => (
  <div className={cn("mb-16", centered && "text-center", className)}>
    <div className="text-reaper-gold font-sans text-xs uppercase tracking-[0.4em] font-bold mb-4">{subtitle}</div>
    <h2 className="text-4xl md:text-5xl font-display text-reaper-accent leading-[0.95]">{title}</h2>
  </div>
);
