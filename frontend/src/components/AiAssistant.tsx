import { useState } from 'react';
import { X, Send, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function AiAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([{ role: 'ai', text: 'Hi! I am your AeroVerse AI. Try asking: "Find me flights to Tokyo".' }]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const navigate = useNavigate();

  const handleSend = () => {
    if (!input.trim()) return;
    const userText = input;
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      if (userText.toLowerCase().includes('tokyo') || userText.toLowerCase().includes('japan') || userText.toLowerCase().includes('hnd')) {
        setMessages(prev => [...prev, { role: 'ai', text: 'I found some great flights to Tokyo (HND) for you! Redirecting to search...' }]);
        setTimeout(() => {
           navigate('/dashboard/search?dest=HND');
           setIsOpen(false);
        }, 1500);
      } else {
        setMessages(prev => [...prev, { role: 'ai', text: "I can help you find flights, manage your bookings, or check your loyalty status! What would you like to do next?" }]);
      }
    }, 1200);
  };

  return (
    <>
      <button onClick={() => setIsOpen(true)} className="fixed bottom-6 right-6 w-14 h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-2xl flex items-center justify-center transition-transform hover:scale-110 z-50 group">
        <Sparkles className="w-6 h-6 group-hover:animate-pulse" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.95 }} className="fixed bottom-24 right-6 w-[340px] sm:w-[400px] bg-white/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/40 overflow-hidden z-50 flex flex-col h-[500px]">
            <div className="bg-slate-900/90 backdrop-blur-md p-4 flex justify-between items-center text-white border-b border-slate-700">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-blue-400" />
                </div>
                <span className="font-bold tracking-wide">AeroVerse AI</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white transition-colors"><X className="w-5 h-5" /></button>
            </div>
            
            <div className="flex-1 p-4 overflow-y-auto bg-slate-50/50 space-y-4">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-3.5 rounded-2xl shadow-sm ${msg.role === 'user' ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-white border border-slate-100 text-slate-700 rounded-tl-none font-medium'}`}>
                    <p className="text-sm leading-relaxed">{msg.text}</p>
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white border border-slate-100 text-slate-500 rounded-2xl rounded-tl-none shadow-sm p-4 flex space-x-1.5 items-center">
                    <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '0.15s' }}></div>
                    <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }}></div>
                  </div>
                </div>
              )}
            </div>
            
            <div className="p-4 bg-white/80 backdrop-blur-md border-t border-slate-200">
              <div className="flex items-center space-x-2 relative">
                <input type="text" value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSend()} placeholder="Ask about flights, destinations..." className="flex-1 bg-slate-100/80 rounded-xl pl-4 pr-12 py-3 outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium transition-shadow placeholder:text-slate-400" />
                <button onClick={handleSend} disabled={!input.trim()} className="absolute right-1.5 w-9 h-9 bg-blue-600 disabled:bg-slate-300 text-white rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors">
                  <Send className="w-4 h-4 ml-0.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
