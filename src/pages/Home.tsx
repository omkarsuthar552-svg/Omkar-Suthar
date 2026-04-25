import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Star, Image as ImageIcon, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MOCK_ARTWORKS, MOCK_USERS } from '../services/mockData';
import { cn } from '../lib/utils';

export function Home() {
  const featuredArtist = MOCK_USERS[0];
  const latestArt = MOCK_ARTWORKS.slice(0, 3);

  return (
    <div className="flex flex-col bg-paper">
      {/* Hero Section */}
      <section className="relative h-[90vh] border-b border-ink/10 grid grid-cols-12 gap-0 overflow-hidden">
        <aside className="col-span-12 lg:col-span-4 border-r border-ink/5 p-12 flex flex-col justify-between">
          <div className="space-y-12">
            <p className="ui-label text-accent font-bold">Protocol v2.0</p>
            <h2 className="text-7xl leading-[0.9] font-black tracking-tighter uppercase font-sans">Digital <br />Aesthetics <br />Archive</h2>
            <p className="font-mono text-[11px] leading-relaxed opacity-40 max-w-xs">
              A peer-to-peer atelier connecting visionaries across the digital void. Hand-curated artifacts for the modern observer.
            </p>
          </div>

          <div className="space-y-1">
             {[
               { id: '01', l: 'Charcoal Studies', v: '128' },
               { id: '02', l: 'Digital Voids', v: '94' },
               { id: '03', l: 'Neon Brutalism', v: 'LIVE', live: true }
             ].map(item => (
               <div key={item.id} className={cn("flex justify-between py-4 border-b border-ink/5 ui-label lowercase", item.live && "text-accent")}>
                 <span className="mono opacity-20 mr-4">[{item.id}]</span>
                 <span className="flex-1">{item.l}</span>
                 <span className={cn(item.live ? "font-bold" : "opacity-30")}>{item.v}</span>
               </div>
             ))}
          </div>
        </aside>

        <div className="col-span-12 lg:col-span-8 bg-muted relative group overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero"
            className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105 brightness-[0.4] grayscale contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-paper via-transparent to-transparent opacity-60" />
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="h-px w-24 bg-accent/50 rotate-45" />
          </div>
          <div className="absolute bottom-16 left-16 text-white max-w-xl">
            <h1 className="text-4xl font-mono uppercase tracking-[0.3em] font-light leading-snug mb-8 opacity-80">Establishing the new <span className="text-accent font-bold">equilibrium</span> for decentralized art curation.</h1>
            <div className="flex gap-8">
              <Link to="/explore" className="bg-accent text-white px-10 py-5 ui-label border border-accent/20 hover:bg-white hover:text-accent transition-all duration-500">Initialize Exploration</Link>
              <Link to="/custom-order" className="border border-white/20 text-white px-10 py-5 ui-label hover:bg-white/10 transition-all">Secure Commission</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Feed */}
      <section className="py-32 max-w-7xl mx-auto px-4 md:px-10">
        <div className="flex justify-between items-end mb-24">
          <div className="space-y-4">
            <h3 className="text-6xl font-black uppercase tracking-tighter">Recent Ops</h3>
            <p className="ui-label text-accent">Real-time Acquisition Stream</p>
          </div>
          <Link to="/explore" className="ui-label border border-ink/20 px-8 py-4 hover:border-accent hover:text-accent transition-all mono">
            [See All]
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {latestArt.map((artwork, idx) => (
            <motion.div
              key={artwork.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className="group"
            >
              <div className="relative aspect-[3/4] bg-muted overflow-hidden mb-8 border border-ink/5">
                <img 
                  src={artwork.image} 
                  alt={artwork.title}
                  className="w-full h-full object-cover transition-all duration-[1.5s] grayscale group-hover:grayscale-0 group-hover:scale-105 brightness-75 group-hover:brightness-100"
                />
                <div className="absolute top-0 right-0 p-4">
                   <div className="bg-paper border border-ink/10 px-3 py-1 ui-label text-[9px] font-bold">
                     ${artwork.price.toFixed(0)}
                   </div>
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-xl font-bold uppercase tracking-tight mb-2">{artwork.title}</h4>
                  <Link to={`/artist/${featuredArtist.uid}`} className="ui-label hover:text-accent transition-colors flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                    {featuredArtist.displayName}
                  </Link>
                </div>
                <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all text-accent" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Custom Commission CTA */}
      <section className="py-32 px-4">
        <div className="max-w-5xl mx-auto bg-paper shadow-2xl rounded-3xl overflow-hidden border border-ink/5 relative">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="p-12 md:p-20 space-y-8 flex flex-col justify-center">
              <span className="display text-xs tracking-[0.3em] uppercase text-accent font-medium">Bespoke Concierge</span>
              <h2 className="serif text-5xl leading-tight">Your vision, <br />brought to life.</h2>
              <p className="text-ink/60 leading-relaxed font-light">
                Commission a one-of-a-kind piece tailored to your personal aesthetic. Send us a reference or a dream, and our artists will handle the rest.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-ink/40">
                  <ImageIcon className="w-4 h-4 text-accent" /> Upload Concept
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-ink/40">
                  <Send className="w-4 h-4 text-accent" /> Direct Dialogue
                </div>
              </div>
              <button className="bg-accent text-paper px-10 py-5 rounded-full text-sm font-semibold uppercase tracking-widest hover:scale-105 transition-all shadow-xl shadow-accent/20">
                Begin Commission
              </button>
            </div>
            <div className="hidden md:block relative">
              <img 
                src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=1000" 
                alt="Commission"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-paper via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
