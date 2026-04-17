import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { Send, Bot, User, ShieldAlert } from 'lucide-react';

const API_URL = 'http://localhost:5000/api/chat';

export default function Chatbot() {
  const [messages, setMessages] = useState([
    { role: 'ai', text: 'Hello! I am the NexCare AI Assistant powered by Gemini. I can help answer general health and medical questions. How can I assist you today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setInput('');
    setLoading(true);

    try {
      const res = await axios.post(API_URL, { message: userMessage });
      setMessages(prev => [...prev, { role: 'ai', text: res.data.reply }]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { role: 'ai', text: 'Error connecting to the AI service. Please ensure the backend is running and the Gemini API key is valid.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-160px)] card p-0 overflow-hidden" style={{ borderRadius: '1rem', border: '1px solid var(--border-color)' }}>
      
      {/* Chat Header */}
      <div className="bg-gradient-to-r from-primary to-secondary p-4 text-white flex items-center justify-between shadow-sm z-10">
        <div className="flex items-center gap-3">
          <div className="bg-white p-2 rounded-full text-primary">
            <Bot size={24} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.1rem', fontWeight: '600' }}>NexCare Medical AI</h2>
            <p style={{ fontSize: '0.85rem', opacity: 0.9 }}>Powered by Google Gemini</p>
          </div>
        </div>
      </div>

      {/* Warning Alert */}
      <div className="bg-amber-50 p-3 text-amber-800 flex items-center gap-2 border-b border-amber-200" style={{ fontSize: '0.85rem' }}>
        <ShieldAlert size={16} className="shrink-0" />
        <p>This AI provides general health information. It does not provide medical diagnoses or replace professional medical advice.</p>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4 bg-slate-50">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex gap-3 max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              
              <div className="shrink-0 mt-1">
                {msg.role === 'user' ? (
                  <div className="bg-gray-200 p-2 rounded-full text-gray-600"><User size={16}/></div>
                ) : (
                  <div className="bg-primary p-2 rounded-full text-white"><Bot size={16}/></div>
                )}
              </div>

              <div className={`p-4 rounded-2xl shadow-sm ${msg.role === 'user' ? 'bg-primary text-white rounded-tr-none' : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none'}`} style={{ lineHeight: '1.6' }}>
                {msg.text}
              </div>

            </div>
          </div>
        ))}
        
        {loading && (
          <div className="flex justify-start">
            <div className="flex gap-3 max-w-[80%]">
              <div className="shrink-0 mt-1"><div className="bg-primary p-2 rounded-full text-white"><Bot size={16}/></div></div>
              <div className="p-4 rounded-2xl rounded-tl-none bg-white border border-slate-200 text-slate-500 shadow-sm flex gap-1">
                <span className="animate-bounce">.</span><span className="animate-bounce" style={{animationDelay: '0.2s'}}>.</span><span className="animate-bounce" style={{animationDelay: '0.4s'}}>.</span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t" style={{ borderColor: 'var(--border-color)' }}>
        <form onSubmit={handleSend} className="flex gap-3">
          <input 
            type="text" 
            className="input-field flex-1 mb-0" 
            placeholder="Ask a health or medical question..." 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
            style={{ borderRadius: '9999px', padding: '0.75rem 1.5rem', margin: 0 }}
          />
          <button type="submit" className="btn btn-primary rounded-full px-6" disabled={loading || !input.trim()}>
            <Send size={18} />
          </button>
        </form>
      </div>

    </div>
  );
}
