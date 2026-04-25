import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, Palette, Star, Plus, Settings, 
  DollarSign, Clock, CheckCircle, Truck, MessageSquare,
  ArrowRight, Camera, X
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { MOCK_ARTWORKS, MOCK_ORDERS, MOCK_USERS } from '../services/mockData';
import { cn } from '../lib/utils';
import { OrderStatus } from '../types';

export function Dashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'orders' | 'collection' | 'reviews'>('orders');
  
  // Role detection
  const isArtist = user?.role === 'artist';

  if (isArtist) {
    return <ArtistDashboard user={user!} />;
  }
  return <BuyerDashboard user={user!} />;
}

function ArtistDashboard({ user }: { user: any }) {
  const artistArt = MOCK_ARTWORKS.filter(a => a.artistId === user.uid);
  const [localOrders, setLocalOrders] = useState(MOCK_ORDERS.filter(o => o.artistId === user.uid));

  const updateStatus = (orderId: string) => {
    setLocalOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        const nextStatus: OrderStatus = o.status === 'pending' ? 'in-progress' : o.status === 'in-progress' ? 'shipped' : 'delivered';
        return { ...o, status: nextStatus };
      }
      return o;
    }));
  };

  const orders = localOrders;

  const stats = [
    { label: 'Revenue', value: '$12,450', icon: DollarSign, color: 'text-green-400' },
    { label: 'Ops', value: orders.filter(o => o.status !== 'delivered').length.toString(), icon: ShoppingBag, color: 'text-blue-400' },
    { label: 'Archive', value: artistArt.length.toString(), icon: Palette, color: 'text-purple-400' },
    { label: 'Score', value: user.rating?.toString() || '0.0', icon: Star, color: 'text-accent' },
  ];

  return (
    <div className="pt-24 pb-40 px-4 md:px-10 max-w-7xl mx-auto bg-paper">
      <header className="mb-24 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
        <div className="space-y-4">
          <p className="ui-label text-accent font-bold">Protocol Dashboard</p>
          <h1 className="text-8xl font-black uppercase leading-none tracking-tighter">HQ_V.01</h1>
        </div>
        <button className="bg-accent text-white px-10 py-5 ui-label border border-accent/20 hover:bg-white hover:text-accent transition-all flex items-center gap-3">
          <Plus className="w-4 h-4" /> Unveil Artifact
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 mb-24">
        {stats.map((stat, idx) => (
          <div key={idx} className="p-12 border border-ink/5 bg-muted/40 group hover:border-accent/40 transition-all">
            <stat.icon className={cn("w-6 h-6 mb-12", stat.color)} />
            <p className="ui-label text-ink/20 lowercase tracking-widest mb-1">{stat.label}</p>
            <p className="text-5xl font-black tracking-tight">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
        <section className="lg:col-span-8 space-y-16">
          <div className="flex justify-between items-end border-b border-ink/5 pb-8">
            <h2 className="text-4xl font-bold uppercase tracking-tighter">Active Protocols</h2>
            <p className="ui-label text-accent opacity-100">{orders.length} Active</p>
          </div>
          <div className="space-y-1">
            {orders.map((order) => (
              <div key={order.id} className="p-10 border-b border-ink/5 flex flex-col md:flex-row items-center gap-10 group hover:bg-muted/30 transition-colors">
                <div className="w-24 h-24 bg-muted grayscale group-hover:grayscale-0 transition-all border border-ink/10 overflow-hidden">
                   <img src={MOCK_ARTWORKS.find(a => a.id === order.artworkId)?.image} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 space-y-4">
                  <div className="flex gap-4 items-center">
                    <span className={cn(
                      "ui-label text-[9px] px-3 py-1 border font-bold",
                      order.status === 'delivered' ? "border-green-500/30 text-green-500" : "border-accent/30 text-accent"
                    )}>[{order.status}]</span>
                    <span className="ui-label opacity-20 mono">ID_{order.id}</span>
                  </div>
                  <h4 className="text-2xl font-bold uppercase tracking-tight">{order.type === 'custom' ? 'Custom_Commission' : 'Listing_Order'}</h4>
                  <p className="ui-label lowercase">
                    {MOCK_USERS.find(u => u.uid === order.buyerId)?.displayName} // ETA: {new Date(order.estimatedDelivery || '').toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right space-y-4">
                  <p className="text-4xl font-black">${order.price}</p>
                  <button 
                    onClick={() => updateStatus(order.id)}
                    className="ui-label border border-ink/10 px-8 py-3 hover:border-accent hover:text-accent transition-all bg-paper/50"
                  >
                    {order.status === 'delivered' ? 'Deployed' : 'Advance_Phase'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <aside className="lg:col-span-4 space-y-16">
          <div className="flex justify-between items-end border-b border-ink/5 pb-8">
            <h2 className="text-4xl font-bold uppercase tracking-tighter">Archive</h2>
            <Plus className="w-5 h-5 text-accent cursor-pointer hover:rotate-90 transition-transform" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            {artistArt.map(art => (
              <div key={art.id} className="aspect-square bg-muted grayscale hover:grayscale-0 transition-all overflow-hidden border border-ink/5 group">
                <img src={art.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}

function BuyerDashboard({ user }: { user: any }) {
  const orders = MOCK_ORDERS.filter(o => o.buyerId === user.uid);
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const handleSubmitReview = () => {
    setReviewSubmitted(true);
    setTimeout(() => {
      setShowReviewModal(false);
      setReviewSubmitted(false);
    }, 2000);
  };

  return (
    <div className="pt-24 pb-40 px-4 md:px-10 max-w-7xl mx-auto bg-paper">
      <header className="mb-24 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
        <div className="space-y-4">
          <p className="ui-label text-accent font-bold">Patron Interface</p>
          <h1 className="text-8xl font-black uppercase leading-none tracking-tighter">Vault.</h1>
        </div>
      </header>

      <div className="space-y-1">
        <div className="flex justify-between items-end border-b border-ink/5 pb-8 mb-16">
          <h2 className="text-4xl font-bold uppercase tracking-tighter">Acquisition History</h2>
          <p className="ui-label text-accent">{orders.length} Entries</p>
        </div>

        {orders.map((order) => (
          <div key={order.id} className="p-12 border border-ink/5 bg-muted/20 mb-10 space-y-12 group hover:border-accent/40 transition-colors">
            <div className="flex flex-col md:flex-row justify-between items-start gap-12">
              <div className="flex gap-10">
                <div className="w-40 h-40 bg-muted grayscale group-hover:grayscale-0 transition-all border border-ink/5 overflow-hidden">
                  <img src={MOCK_ARTWORKS.find(a => a.id === order.artworkId)?.image} className="w-full h-full object-cover" />
                </div>
                <div className="space-y-4">
                  <div className="flex gap-4 items-center">
                    <span className="ui-label opacity-20 mono text-xs">ID_{order.id}</span>
                    <span className="ui-label text-[10px] px-3 py-1 border border-accent/20 text-accent font-bold">[{order.status}]</span>
                  </div>
                  <h3 className="text-4xl font-black tracking-tighter uppercase leading-none">
                    {MOCK_ARTWORKS.find(a => a.id === order.artworkId)?.title || 'Custom Commision'}
                  </h3>
                  <p className="ui-label lowercase">
                    By_Artist: {MOCK_USERS.find(u => u.uid === order.artistId)?.displayName}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-5xl font-black mb-8">${order.price.toFixed(0)}</p>
                {order.status === 'delivered' ? (
                  <button 
                    onClick={() => {setSelectedOrder(order.id); setShowReviewModal(true);}}
                    className="ui-label bg-accent text-white px-10 py-4 border border-accent/20 hover:bg-white hover:text-accent transition-all"
                  >
                    Submit_Review
                  </button>
                ) : (
                  <div className="space-y-2">
                    <p className="ui-label text-accent">Arrival_Estimation</p>
                    <p className="text-2xl font-bold uppercase tracking-tight">{new Date(order.estimatedDelivery || '').toLocaleDateString()}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Tracking Progress */}
            <div className="pt-12 border-t border-ink/5">
              <p className="ui-label opacity-20 lowercase mb-12">_provenance_flow</p>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                {[
                  { label: 'Confirmed', icon: CheckCircle, active: true },
                  { label: 'In Studio', icon: Palette, active: order.status !== 'pending' },
                  { label: 'In Transit', icon: Truck, active: order.status === 'shipped' || order.status === 'delivered' },
                  { label: 'Acquired', icon: ShoppingBag, active: order.status === 'delivered' }
                ].map((step, i) => (
                  <div key={i} className={cn("flex flex-col items-center gap-4 transition-all", step.active ? "text-accent" : "opacity-10 scale-90 grayscale")}>
                    <step.icon className="w-6 h-6" />
                    <span className="ui-label text-[9px] font-bold tracking-[0.2em]">{step.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Artist Updates */}
            {order.updates && order.updates.length > 0 && (
              <div className="bg-paper/50 p-10 border border-ink/5">
                <p className="ui-label text-accent mb-6">_artist_comm</p>
                <div className="space-y-6">
                  {order.updates.map((update, i) => (
                    <div key={i} className="flex gap-6">
                      <div className="w-1 h-auto bg-accent/20 rounded-full" />
                      <div>
                        <p className="font-mono text-xs opacity-60 leading-relaxed italic">"{update.text}"</p>
                        <p className="ui-label opacity-30 text-[9px] mt-2 tracking-widest">{new Date(update.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Review Modal */}
      <AnimatePresence>
        {showReviewModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setShowReviewModal(false)}
              className="absolute inset-0 bg-paper/80 backdrop-blur-xl" 
            />
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              className="bg-paper w-full max-w-2xl p-16 border border-ink/10 relative z-10 shadow-[0_0_100px_rgba(139,92,246,0.1)] space-y-12"
            >
              <button 
                onClick={() => setShowReviewModal(false)}
                className="absolute top-8 right-8 text-accent hover:rotate-90 transition-transform"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="space-y-4">
                <p className="ui-label text-accent font-bold">Artifact Reflection</p>
                <h3 className="text-6xl font-black uppercase leading-none tracking-tighter">Feedback_Portal.</h3>
              </div>

              <div className="space-y-16">
                {reviewSubmitted ? (
                  <div className="py-24 text-center space-y-8">
                    <CheckCircle className="w-16 h-16 mx-auto text-accent" />
                    <h4 className="text-4xl font-black uppercase tracking-tight">Status: Received</h4>
                    <p className="ui-label lowercase tracking-widest">Your perspective has been encrypted into the provenance.</p>
                  </div>
                ) : (
                  <>
                    <div className="space-y-6">
                      <p className="ui-label opacity-40 lowercase italic">_quality_metric</p>
                      <div className="flex gap-6">
                        {[1,2,3,4,5].map(s => (
                          <Star key={s} className="w-10 h-10 cursor-pointer opacity-10 hover:opacity-100 hover:text-accent transition-all duration-300" />
                        ))}
                      </div>
                    </div>

                    <div className="space-y-6">
                      <p className="ui-label opacity-40 lowercase italic">_testament</p>
                      <textarea 
                        placeholder="Log your experience with this manifestation..."
                        className="w-full bg-transparent border-b border-ink/10 py-6 font-mono text-sm focus:outline-none focus:border-accent transition-colors min-h-[160px] resize-none"
                      />
                    </div>

                    <button 
                      onClick={handleSubmitReview}
                      className="w-full py-6 bg-accent text-white ui-label font-bold tracking-[0.3em] hover:bg-white hover:text-accent border border-accent/20 transition-all duration-500"
                    >
                      INITIALIZE_SUBMISSION
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

