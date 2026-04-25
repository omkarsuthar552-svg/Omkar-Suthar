import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Send, Image as ImageIcon, Circle, MoreHorizontal, Smile, Paperclip } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { cn } from '../lib/utils';

const MOCK_CHATS = [
  {
    id: 'chat_1',
    participant: { displayName: 'Elena Vance', photoURL: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200' },
    lastMessage: 'The first draft is ready for your review!',
    time: '2m ago',
    unread: true,
  },
  {
    id: 'chat_2',
    participant: { displayName: 'Julian Rivers', photoURL: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200' },
    lastMessage: 'I think the abstract lines should be thicker.',
    time: '1h ago',
    unread: false,
  }
];

const MOCK_MESSAGES = [
  { id: '1', senderId: 'artist_1', text: 'Hello! I received your commission request.', time: '10:30 AM' },
  { id: '2', senderId: 'buyer_1', text: 'Great! Did you see the reference photos I sent?', time: '10:32 AM' },
  { id: '3', senderId: 'artist_1', text: 'Yes, they are perfect. I can definitely work with this aesthetic.', time: '10:35 AM' },
  { id: '4', senderId: 'artist_1', text: 'The first draft is ready for your review!', time: '10:45 AM' },
];

export function Messages() {
  const { user } = useAuth();
  const [activeChat, setActiveChat] = useState(MOCK_CHATS[0]);
  const [message, setMessage] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      setMessage('');
    }
  };

  return (
    <div className="h-[calc(100vh-80px)] flex bg-white overflow-hidden">
      {/* Sidebar */}
      <aside className="w-full md:w-96 border-r border-ink/5 flex flex-col">
        <header className="p-8 space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="serif text-4xl">Studio Chat.</h1>
            <button className="p-2 hover:bg-ink/5 rounded-full"><MoreHorizontal className="w-5 h-5" /></button>
          </div>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/40" />
            <input 
              type="text" 
              placeholder="Search dialogues..." 
              className="w-full bg-paper/50 border border-ink/10 rounded-full pl-12 pr-4 py-3 text-sm focus:outline-none focus:border-accent"
            />
          </div>
        </header>

        <div className="flex-1 overflow-y-auto px-4 space-y-2">
          {MOCK_CHATS.map(chat => (
            <button 
              key={chat.id}
              onClick={() => setActiveChat(chat)}
              className={cn(
                "w-full p-4 rounded-3xl flex items-center gap-4 transition-all group",
                activeChat.id === chat.id ? "bg-ink text-paper shadow-xl shadow-ink/20" : "hover:bg-paper"
              )}
            >
              <div className="relative shrink-0">
                <div className="w-14 h-14 rounded-full overflow-hidden ring-2 ring-transparent group-hover:ring-accent transition-all">
                  <img src={chat.participant.photoURL} alt="" className="w-full h-full object-cover" />
                </div>
                {chat.unread && <div className="absolute top-0 right-0 w-3 h-3 bg-accent rounded-full border-2 border-white" />}
              </div>
              <div className="text-left flex-1 min-w-0">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-sm tracking-tight">{chat.participant.displayName}</span>
                  <span className={cn("text-[10px] uppercase font-bold", activeChat.id === chat.id ? "text-paper/40" : "text-ink/30")}>{chat.time}</span>
                </div>
                <p className={cn("text-xs truncate font-medium", activeChat.id === chat.id ? "text-paper/60" : "text-ink/40")}>
                  {chat.lastMessage}
                </p>
              </div>
            </button>
          ))}
        </div>
      </aside>

      {/* Main Chat */}
      <main className="flex-1 flex flex-col bg-paper/[0.3]">
        <header className="px-8 py-6 bg-white border-b border-ink/5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full overflow-hidden">
               <img src={activeChat.participant.photoURL} alt="" className="w-full h-full object-cover" />
            </div>
            <div>
              <h2 className="font-bold tracking-tight">{activeChat.participant.displayName}</h2>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-ink/40">Present in studio</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
             <button className="px-5 py-2 border border-ink/10 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-ink hover:text-paper transition-all">View Contract</button>
             <button className="p-2 hover:bg-ink/5 rounded-full"><MoreHorizontal className="w-5 h-5" /></button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 space-y-8 bg-paper/20">
          {MOCK_MESSAGES.map((msg, idx) => {
            const isMe = msg.senderId === user?.uid;
            return (
              <motion.div 
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className={cn("flex", isMe ? "justify-end" : "justify-start")}
              >
                <div className={cn(
                  "max-w-md p-6 rounded-3xl text-sm font-medium leading-relaxed shadow-sm ring-1 ring-ink/5",
                  isMe ? "bg-ink text-paper rounded-br-none" : "bg-white text-ink rounded-bl-none"
                )}>
                  {msg.text}
                  <div className={cn("mt-2 text-[10px] opacity-40 uppercase font-bold text-right")}>{msg.time}</div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <footer className="p-8 bg-white border-t border-ink/5">
          <form onSubmit={handleSendMessage} className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
               <button type="button" className="p-2 text-ink/40 hover:text-accent transition-colors"><Smile className="w-5 h-5" /></button>
               <button type="button" className="p-2 text-ink/40 hover:text-accent transition-colors"><Paperclip className="w-5 h-5" /></button>
            </div>
            <input 
              type="text" 
              placeholder="Script your response..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full bg-paper/50 border border-ink/10 rounded-full pl-24 pr-20 py-5 focus:outline-none focus:border-accent transition-all text-sm font-medium"
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 bg-ink text-paper p-3 rounded-full hover:bg-accent transition-all shadow-lg active:scale-95">
              <Send className="w-4 h-4" />
            </button>
          </form>
        </footer>
      </main>
    </div>
  );
}
