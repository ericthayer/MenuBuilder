
import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, Send, X, Loader2 } from 'lucide-react';
import { GeminiService } from '../services/geminiService';
import { ChatMessage } from '../types';

const AIChatAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));
      const response = await GeminiService.chat(history, userMsg);
      setMessages(prev => [...prev, { role: 'model', text: response || "I'm not sure how to answer that." }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "Error connecting to culinary matrix. Please try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen ? (
        <div className="bg-white rounded-xl shadow-2xl w-80 md:w-96 flex flex-col border border-gray-200 overflow-hidden h-[500px]">
          <div className="bg-[#a51c24] text-white p-4 flex justify-between items-center">
            <h3 className="font-bold font-stencil">Chef Assistant</h3>
            <button onClick={() => setIsOpen(false)} aria-label="Close chat">
              <X size={20} />
            </button>
          </div>
          
          <div ref={scrollRef} className="flex-grow p-4 overflow-y-auto bg-gray-50 space-y-4">
            {messages.length === 0 && (
              <p className="text-gray-500 text-center italic mt-10">Ask about our sauces, pasta types, or dietary options!</p>
            )}
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-lg p-3 text-sm ${
                  msg.role === 'user' ? 'bg-[#008c45] text-white' : 'bg-white border border-gray-200 text-gray-800'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-200 rounded-lg p-3">
                  <Loader2 className="animate-spin text-[#a51c24]" size={20} />
                </div>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-gray-200 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask anything..."
              className="flex-grow border rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#a51c24]"
            />
            <button
              onClick={handleSend}
              disabled={isLoading}
              className="bg-[#a51c24] text-white p-2 rounded-full hover:bg-red-800 transition-colors disabled:opacity-50"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-[#a51c24] text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform flex items-center gap-2 font-bold"
          aria-label="Open AI Assistant"
        >
          <MessageCircle size={24} />
          <span className="hidden md:inline">Ask Chef</span>
        </button>
      )}
    </div>
  );
};

export default AIChatAssistant;
