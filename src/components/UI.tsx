import React from 'react';
import { cn } from '../lib/utils';

export function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("bg-brand-card rounded-[24px] p-6 shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-brand-border", className)}>
      {children}
    </div>
  );
}

export function Button({ 
  children, 
  variant = 'primary', 
  className, 
  ...props 
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'danger' | 'ghost' }) {
  const variants = {
    primary: "bg-brand-accent text-white hover:opacity-90",
    secondary: "bg-brand-accent-soft text-brand-accent hover:bg-blue-100",
    danger: "bg-brand-negative text-white hover:bg-red-600",
    ghost: "bg-transparent hover:bg-brand-accent-soft text-brand-muted hover:text-brand-accent",
  };

  return (
    <button 
      className={cn("px-4 py-2 rounded-[12px] font-medium transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none text-sm", variants[variant], className)}
      {...props}
    >
      {children}
    </button>
  );
}

export function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "flex h-11 w-full rounded-[12px] border border-brand-border bg-white px-4 py-2 text-sm placeholder:text-brand-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent/20 focus-visible:border-brand-accent disabled:cursor-not-allowed disabled:opacity-50 transition-all",
        className
      )}
      {...props}
    />
  );
}

export function Select({ className, children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        "flex h-11 w-full rounded-[12px] border border-brand-border bg-white px-4 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent/20 focus-visible:border-brand-accent disabled:cursor-not-allowed disabled:opacity-50 transition-all",
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
}
