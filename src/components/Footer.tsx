import React from 'react';
import { Palette, Instagram, Twitter, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="px-10 py-16 border-t border-ink/5 bg-paper flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="flex flex-col md:flex-row gap-8 md:gap-16 items-center">
        <Link to="/" className="font-bold text-lg tracking-tighter uppercase font-sans">FYLORA<span className="text-accent">X</span>STUDIO</Link>
        <div className="grid grid-cols-3 gap-8">
          <Link to="/terms" className="ui-label hover:text-accent transition-colors">/Terms</Link>
          <Link to="/privacy" className="ui-label hover:text-accent transition-colors">/Security</Link>
          <Link to="/shipping" className="ui-label hover:text-accent transition-colors">/Global</Link>
        </div>
      </div>
      <div className="flex items-center gap-6">
        <div className="w-1 h-1 bg-accent rounded-full animate-pulse" />
        <div className="ui-label mono opacity-20">
          NODE_ALPHA_2026 // ALL_RIGHTS_RESERVED
        </div>
      </div>
    </footer>
  );
}
