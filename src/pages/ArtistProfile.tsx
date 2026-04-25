import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { MOCK_ARTWORKS, MOCK_USERS, MOCK_REVIEWS } from '../services/mockData';
import { Star, MessageSquare, Instagram, Twitter, Globe, ArrowLeft } from 'lucide-react';
import { cn } from '../lib/utils';

export function ArtistProfile() {
  const { id } = useParams();
  const artist = MOCK_USERS.find(u => u.uid === id) || MOCK_USERS[0]; // Fallback to first artist for demo
  const artistArt = MOCK_ARTWORKS.filter(a => a.artistId === artist.uid);
  const artistReviews = MOCK_REVIEWS.filter(r => r.targetId === artist.uid);

  return (
    <div className="pb-40">
      {/* Cover Header */}
      <div className="h-80 bg-muted relative overflow-hidden">
        <div className="absolute inset-0 bg-ink/5" />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-10 -mt-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left: Bio & Info */}
          <aside className="lg:col-span-4 space-y-10">
            <div className="bg-paper p-10 border border-ink/10 shadow-2xl space-y-8">
              <div className="w-32 h-32 rounded-full overflow-hidden grayscale border-4 border-paper shadow-xl mx-auto lg:mx-0">
                <img src={artist.photoURL} alt={artist.displayName} className="w-full h-full object-cover" />
              </div>
              <div className="space-y-2 text-center lg:text-left">
                <h1 className="serif text-5xl italic-serif leading-none tracking-tighter">{artist.displayName}</h1>
                <p className="ui-label opacity-40 lowercase italic font-normal">Portrait & Digital Master</p>
              </div>
              
              <p className="text-lg serif leading-relaxed opacity-70 italic text-center lg:text-left">
                "{artist.bio}"
              </p>

              <div className="flex justify-center lg:justify-start gap-4">
                <button className="bg-ink text-paper px-8 py-3 ui-label hover:bg-black transition-all flex-1">
                  Commission
                </button>
                <button className="p-3 border border-ink/10 hover:border-ink transition-colors">
                  <MessageSquare className="w-4 h-4" />
                </button>
              </div>

              <div className="pt-8 border-t border-ink/5 space-y-4">
                <div className="flex items-center justify-between ui-label opacity-40 lowercase">
                  <span>Rating</span>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-current text-ink" />
                    <span>{artist.rating}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between ui-label opacity-40 lowercase">
                  <span>Patrons</span>
                  <span>{artist.reviewCount}</span>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <Instagram className="w-4 h-4 opacity-40 hover:opacity-100 cursor-pointer transition-opacity" />
                <Twitter className="w-4 h-4 opacity-40 hover:opacity-100 cursor-pointer transition-opacity" />
                <Globe className="w-4 h-4 opacity-40 hover:opacity-100 cursor-pointer transition-opacity" />
              </div>
            </div>
          </aside>

          {/* Right: Works & Reviews */}
          <main className="lg:col-span-8 pt-10">
            <div className="space-y-20">
              <section className="space-y-12">
                <div className="flex justify-between items-end border-b border-ink/10 pb-6">
                  <h2 className="text-4xl serif italic">The Collection</h2>
                  <p className="ui-label opacity-40">{artistArt.length} Pieces</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  {artistArt.map((art) => (
                    <Link key={art.id} to={`/artwork/${art.id}`} className="group block">
                      <div className="aspect-[3/4] bg-muted mb-6 overflow-hidden relative">
                        <img 
                          src={art.image} 
                          alt={art.title} 
                          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105" 
                        />
                         <div className="absolute bottom-6 left-6 text-white ui-label opacity-0 group-hover:opacity-100 transition-opacity">
                          ${art.price.toFixed(2)}
                        </div>
                      </div>
                      <h3 className="text-2xl mb-1">{art.title}</h3>
                    </Link>
                  ))}
                </div>
              </section>

              <section className="space-y-12">
                <div className="flex justify-between items-end border-b border-ink/10 pb-6">
                  <h2 className="text-4xl serif italic">Patronage</h2>
                  <p className="ui-label opacity-40">Verified Feedback</p>
                </div>
                <div className="space-y-10">
                  {artistReviews.length > 0 ? artistReviews.map((review) => (
                    <div key={review.id} className="space-y-4 max-w-2xl">
                      <div className="flex gap-1 text-ink">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={cn("w-3 h-3", i < review.rating ? "fill-current" : "opacity-20")} />
                        ))}
                      </div>
                      <p className="text-xl serif italic opacity-80 leading-relaxed">"{review.comment}"</p>
                      <p className="ui-label opacity-40 lowercase italic font-normal tracking-widest">— Verified Patron</p>
                    </div>
                  )) : (
                    <p className="ui-label opacity-40 italic">New artist. Be the first to commission.</p>
                  )}
                </div>
              </section>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
