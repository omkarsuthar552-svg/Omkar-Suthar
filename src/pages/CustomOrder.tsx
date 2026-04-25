import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Upload, Camera, Send, CheckCircle2, ChevronRight, Palette, Sparkles, MessageCircle } from 'lucide-react';
import { cn } from '../lib/utils';
import { useNavigate } from 'react-router-dom';

const STEPS = [
  { icon: Palette, label: 'Concept' },
  { icon: Camera, label: 'Reference' },
  { icon: MessageCircle, label: 'Artist' },
  { icon: Send, label: 'Submit' }
];

export function CustomOrder() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    description: '',
    budget: 500,
    artistPreference: 'Elena Vance',
    category: 'Portrait'
  });
  const navigate = useNavigate();

  const handleNext = () => setStep(s => Math.min(s + 1, 4));
  const handlePrev = () => setStep(s => Math.max(s - 1, 1));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Commission Request Sent! The artist will contact you via Direct Messages.');
    navigate('/messages');
  };

  return (
    <div className="pt-20 pb-40 min-h-screen bg-gradient-to-b from-paper to-white">
      <div className="max-w-4xl mx-auto px-4">
        <header className="text-center mb-20 space-y-4">
          <span className="display text-xs tracking-[0.4em] uppercase text-accent font-bold">Bespoke Creations</span>
          <h1 className="serif text-6xl md:text-8xl">The Atelier.</h1>
          <p className="text-ink/60 font-light max-w-xl mx-auto">
            A sanctuary for collaboration. Bridge the gap between your imagination and an artist's hand.
          </p>
        </header>

        {/* Stepper */}
        <div className="flex justify-between items-center mb-20 relative">
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-ink/10 -z-10" />
          {STEPS.map((s, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <div 
                className={cn(
                  "w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 border-2",
                  step >= idx + 1 ? "bg-ink border-ink text-paper shadow-lg shadow-ink/20" : "bg-paper border-ink/10 text-ink/30"
                )}
              >
                <s.icon className="w-5 h-5" />
              </div>
              <span className={cn("mt-3 text-[10px] font-bold uppercase tracking-widest transition-colors", step >= idx + 1 ? "text-ink" : "text-ink/30")}>
                {s.label}
              </span>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-2xl p-8 md:p-16 border border-ink/5 overflow-hidden relative">
          <div className="absolute top-0 right-0 p-8">
             <Sparkles className="w-12 h-12 text-accent/10" />
          </div>

          {step === 1 && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
              className="space-y-10"
            >
              <div className="space-y-4">
                <h3 className="serif text-4xl">Define the Vision</h3>
                <p className="text-sm text-ink/50 font-medium uppercase tracking-wider">Describe your dream masterpiece in detail.</p>
              </div>
              <textarea 
                className="w-full bg-paper/50 border border-ink/10 rounded-2xl p-6 min-h-[200px] focus:outline-none focus:border-accent transition-colors text-lg"
                placeholder="I envision a portrait that captures the feeling of solitude in a crowded terminal..."
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink/40">Select Category</label>
                  <select 
                    className="w-full bg-paper/50 border border-ink/10 rounded-xl p-4 text-sm font-semibold focus:outline-none"
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                  >
                    <option>Portrait</option>
                    <option>Concept Art</option>
                    <option>Abstract Energy</option>
                    <option>Landscape</option>
                  </select>
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink/40">Investment Ceiling (${formData.budget})</label>
                  <input 
                    type="range" min="100" max="5000" step="50"
                    className="w-full accent-accent bg-paper border-none h-1.5 rounded-full appearance-none cursor-pointer"
                    value={formData.budget}
                    onChange={(e) => setFormData({...formData, budget: parseInt(e.target.value)})}
                  />
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
              className="space-y-10 text-center py-10"
            >
              <div className="w-32 h-32 bg-accent/5 rounded-full flex items-center justify-center mx-auto mb-8 border border-accent/10">
                <Upload className="w-10 h-10 text-accent" />
              </div>
              <div className="space-y-4">
                <h3 className="serif text-4xl">Visual References</h3>
                <p className="text-sm text-ink/60 max-w-sm mx-auto">
                  Upload a photo, a sketch, or a color palette to guide the artist's eye.
                </p>
              </div>
              <div className="border-2 border-dashed border-ink/10 rounded-3xl p-20 hover:border-accent/40 transition-colors cursor-pointer group">
                <p className="text-xs font-bold uppercase tracking-widest text-ink/30 group-hover:text-accent">Drag & Drop Reference Artifacts</p>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
              className="space-y-10"
            >
              <h3 className="serif text-4xl">Artisan Selection</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {['Elena Vance', 'Julian Rivers', 'Open Call (Recommended)'].map(artist => (
                  <button 
                    key={artist}
                    type="button"
                    onClick={() => setFormData({...formData, artistPreference: artist})}
                    className={cn(
                      "p-6 rounded-2xl border transition-all text-left group",
                      formData.artistPreference === artist ? "border-ink bg-ink text-paper shadow-xl" : "border-ink/10 hover:border-accent"
                    )}
                  >
                    <p className="text-sm font-bold uppercase tracking-widest mb-1">{artist}</p>
                    <p className={cn("text-xs transition-colors", formData.artistPreference === artist ? "text-paper/60" : "text-ink/40 group-hover:text-accent")}>
                      {artist.includes('Open') ? 'Blast to all verified studio artists' : 'Direct commission request'}
                    </p>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              className="text-center py-10 space-y-10"
            >
              <div className="w-32 h-32 bg-green-50 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-12 h-12 text-green-500" />
              </div>
              <div className="space-y-4">
                <h3 className="serif text-5xl">Review Transmission</h3>
                <p className="text-ink/60">Your request is ready for the atelier.</p>
              </div>
              <div className="p-8 bg-paper/50 rounded-2xl border border-ink/5 text-left space-y-4">
                <div className="flex justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-ink/30">Artist</span>
                  <span className="text-sm font-bold">{formData.artistPreference}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-ink/30">Budget</span>
                  <span className="text-sm font-bold text-accent">${formData.budget}</span>
                </div>
                <div className="pt-4 border-t border-ink/5">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-ink/30">Description</span>
                  <p className="text-sm mt-2 font-medium italic">"{formData.description || 'N/A'}"</p>
                </div>
              </div>
            </motion.div>
          )}

          <div className="mt-16 flex items-center justify-between">
            <button 
              type="button"
              onClick={handlePrev}
              disabled={step === 1}
              className={cn("text-xs font-bold uppercase tracking-widest transition-all", step === 1 ? "opacity-0 invisible" : "text-ink/40 hover:text-ink")}
            >
              Back
            </button>
            <button 
              type={step === 4 ? "submit" : "button"}
              onClick={step === 4 ? undefined : handleNext}
              className="bg-ink text-paper px-10 py-5 rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:bg-accent transition-all flex items-center gap-2 shadow-xl shadow-ink/20"
            >
              {step === 4 ? 'Transmit Proposal' : 'Continue'} <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
