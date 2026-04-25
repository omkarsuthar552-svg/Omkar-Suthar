import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Filter, Search, ChevronDown, SlidersHorizontal, Grid, List as ListIcon, Star } from 'lucide-react';
import { MOCK_ARTWORKS } from '../services/mockData';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

const CATEGORIES = ['All', 'Digital Art', 'Sketches', 'Abstract', 'Portraits', 'Landscape'];

export function Explore() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('Newest');

  const filteredArtworks = MOCK_ARTWORKS.filter(art => {
    const matchesCategory = activeCategory === 'All' || art.category === activeCategory;
    const matchesSearch = art.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          art.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-24 pb-40 bg-paper">
      <div className="max-w-7xl mx-auto px-4 md:px-10">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-20 border-b border-ink/5 pb-16">
          <div className="space-y-4">
            <p className="ui-label text-accent font-bold">Terminal Access</p>
            <h1 className="text-8xl font-black uppercase leading-none tracking-tighter">Archive.</h1>
          </div>
          
          <div className="flex gap-4">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/20 group-focus-within:text-accent transition-colors" />
              <input 
                type="text" 
                placeholder="Query database..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full md:w-80 bg-muted/50 border border-ink/10 rounded-none pl-12 pr-6 py-4 ui-label font-medium lowercase focus:outline-none focus:border-accent/40 transition-all"
              />
            </div>
            <button className="ui-label border border-ink/10 px-10 py-4 hover:border-accent hover:text-accent transition-all bg-muted/50">Filters</button>
          </div>
        </header>

        <div className="flex flex-col lg:flex-row gap-20">
          {/* Sidebar */}
          <aside className="w-full lg:w-48 space-y-16">
            <div className="space-y-8">
              <p className="ui-label text-accent">_category</p>
              <ul className="space-y-4">
                {CATEGORIES.map(cat => (
                   <li key={cat}>
                    <button 
                      onClick={() => setActiveCategory(cat)}
                      className={cn(
                        "ui-label transition-all hover:text-accent flex items-center gap-3",
                        activeCategory === cat ? "text-accent" : "text-ink/20"
                      )}
                    >
                      <span className={cn("w-1.5 h-1.5 rounded-full transition-all", activeCategory === cat ? "bg-accent scale-100" : "bg-transparent scale-0")} />
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Grid */}
          <main className="flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-12">
              <AnimatePresence mode="popLayout">
                {filteredArtworks.map((art, idx) => (
                  <motion.div
                    key={art.id}
                    layoutAuto
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="group"
                  >
                    <Link to={`/artwork/${art.id}`} className="block">
                      <div className="aspect-[3/4] bg-muted mb-8 relative overflow-hidden border border-ink/5">
                        <img 
                          src={art.image} 
                          alt={art.title}
                          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110 brightness-50 group-hover:brightness-100"
                        />
                        <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-paper/80 to-transparent">
                          <p className="ui-label text-white mb-2">${art.price.toFixed(0)}</p>
                           <h3 className="text-2xl font-bold uppercase tracking-tight text-white">{art.title}</h3>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <p className="ui-label opacity-40 lowercase">{art.category}</p>
                        <div className="h-px flex-1 mx-4 bg-ink/5" />
                        <ArrowRight className="w-4 h-4 text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
