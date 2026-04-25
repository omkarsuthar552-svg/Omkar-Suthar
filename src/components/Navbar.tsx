import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Search, ShoppingBag, MessageSquare, User, Palette } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export function Navbar() {
  const { user, logout, login } = useAuth();

  return (
    <nav className="sticky top-0 z-50 w-full bg-paper border-b border-ink/5 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 md:px-10 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 bg-accent flex items-center justify-center rotate-45 group-hover:rotate-90 transition-transform duration-500">
            <Palette className="w-5 h-5 text-white -rotate-45 group-hover:-rotate-90 transition-transform duration-500" />
          </div>
          <span className="font-bold text-xl tracking-tighter uppercase font-sans">Fylora<span className="text-accent">X</span>Studio</span>
        </Link>

        <div className="hidden md:flex items-center gap-12">
          <Link to="/explore" className="ui-label hover:text-accent transition-colors">/Explore</Link>
          <Link to="/custom-order" className="ui-label hover:text-accent transition-colors">/Commissions</Link>
          <Link to="/artists" className="ui-label hover:text-accent transition-colors">/Artists</Link>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden lg:flex items-center h-4 w-px bg-ink/5 mx-2"></div>
          
          {user ? (
            <div className="flex items-center gap-6">
              <Link to="/messages" className="ui-label hover:text-accent transition-colors">
                _messages
              </Link>
              <Link to="/orders" className="ui-label hover:text-accent transition-colors">_account</Link>
              <button 
                onClick={logout}
                className="ui-label text-red-400 hover:text-red-300 transition-colors"
              >
                [logout]
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-8">
              <button 
                onClick={() => login('buyer')}
                className="ui-label hover:text-accent transition-all"
              >
                Login
              </button>
              <button 
                onClick={() => login('artist')}
                className="bg-accent text-white px-6 py-2 ui-label hover:bg-white hover:text-accent transition-all border border-accent/20"
              >
                Artist Portal
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
