import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { MOCK_ARTWORKS, MOCK_USERS } from '../services/mockData';
import { ShoppingCart, Heart, Share2, Info, Check, MessageSquare, Star, ArrowLeft } from 'lucide-react';
import { cn } from '../lib/utils';

export function ArtworkDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [orderInitiated, setOrderInitiated] = useState(false);

  const artwork = MOCK_ARTWORKS.find(a => a.id === id);
  const artist = artwork ? MOCK_USERS.find(u => u.uid === artwork.artistId) : null;

  if (!artwork || !artist) {
    return (
      <div className="pt-40 pb-60 text-center">
        <h2 className="serif text-4xl mb-4">Masterpiece Not Found</h2>
        <Link to="/explore" className="text-accent underline underline-offset-4">Return to Gallery</Link>
      </div>
    );
  }

  const handlePurchase = () => {
    setOrderInitiated(true);
    setTimeout(() => {
      setOrderInitiated(false);
      alert('Order Placed Successfully! (Demo Only)');
      navigate('/orders');
    }, 2000);
  };

  return (
    <div className="pt-20 pb-40">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-ink/40 hover:text-ink mb-12 transition-colors"
        >
          <ArrowLeft className="w-3 h-3" /> Back to Collection
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl bg-ink/5 border border-ink/5 ring-1 ring-ink/5">
              <img src={artwork.image} alt={artwork.title} className="w-full h-full object-cover" />
            </div>
            
            <div className="grid grid-cols-3 gap-6">
              {[1,2,3].map(i => (
                <div key={i} className="aspect-square rounded-2xl overflow-hidden border border-ink/10 cursor-pointer hover:border-accent transition-all opacity-40 hover:opacity-100 bg-white">
                  <img src={artwork.image} alt="detail" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all" />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Details Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col justify-center"
          >
            <div className="space-y-6 mb-12">
              <div className="flex items-center justify-between">
                <span className="ui-label text-accent font-bold">Status: [Verified_Artifact]</span>
                <div className="flex gap-6">
                  <button onClick={() => setIsWishlisted(!isWishlisted)} className={cn("transition-all", isWishlisted ? "text-accent" : "hover:text-accent")}>
                    <Heart className={cn("w-5 h-5", isWishlisted && "fill-current")} />
                  </button>
                  <button className="hover:text-accent transition-all">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <h1 className="text-8xl font-black uppercase leading-[0.8] tracking-tighter">{artwork.title}.</h1>
              <div className="flex items-center gap-6 pt-8 border-t border-ink/5">
                <Link to={`/artist/${artist.uid}`} className="flex items-center gap-3 group">
                  <div className="w-10 h-10 bg-muted grayscale group-hover:grayscale-0 transition-all border border-ink/10 overflow-hidden">
                    <img src={artist.photoURL} alt={artist.displayName} className="w-full h-full object-cover" />
                  </div>
                  <span className="ui-label text-ink group-hover:text-accent transition-colors">By_{artist.displayName}</span>
                </Link>
                <div className="flex items-center gap-2">
                  <Star className="w-3 h-3 text-accent fill-current" />
                  <span className="ui-label">{artist.rating}</span>
                </div>
              </div>
            </div>

            <div className="bg-muted/50 p-10 border border-ink/5 space-y-12">
              <div className="flex justify-between items-end">
                <p className="ui-label text-accent">_acquisition_value</p>
                <p className="text-6xl font-bold">${artwork.price.toFixed(0)}</p>
              </div>

              <div className="space-y-6">
                <h4 className="ui-label">_manifesto</h4>
                <p className="text-xl font-light leading-relaxed opacity-60">
                  {artwork.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-8 pt-8 border-t border-ink/5">
                <div>
                  <p className="ui-label mb-2">Medium</p>
                  <p className="mono text-sm uppercase">{artwork.category}</p>
                </div>
                <div>
                  <p className="ui-label mb-2">Encryption</p>
                  <p className="mono text-sm uppercase">SHA-256 Verified</p>
                </div>
              </div>

              <div className="space-y-4">
                <button 
                  onClick={handlePurchase}
                  disabled={orderInitiated}
                  className={cn(
                    "w-full py-6 text-center ui-label bg-accent text-white hover:bg-white hover:text-accent border border-accent/20 transition-all flex items-center justify-center gap-3",
                    orderInitiated && "opacity-50 cursor-not-allowed"
                  )}
                >
                  {orderInitiated ? "Transacting_Protocol..." : <><ShoppingCart className="w-4 h-4" /> Initialize_Acquisition</>}
                </button>
                <button className="w-full py-5 border border-ink/10 ui-label hover:border-accent hover:text-accent transition-all flex items-center justify-center gap-2 bg-paper/50">
                  <MessageSquare className="w-4 h-4" /> Establish_Channel
                </button>
              </div>
            </div>
            
            <p className="mt-8 text-center text-[10px] uppercase tracking-[0.2em] text-ink/30 font-medium">Secure Transactions Encrypted via Fylora Guard</p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
