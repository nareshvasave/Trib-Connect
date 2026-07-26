'use client';

import React, { useState } from 'react';
import GlassCard from '@/components/ui/GlassCard';
import Avatar from '@/components/ui/Avatar';
import { Bot, Send, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
}

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: 'ai',
      text: 'Johar! I am your Adivasi AI Cultural & Rights Companion. Ask me anything about the Forest Rights Act (FRA 2006), PESA Act, tribal schemes, Ol Chiki translation, or organic farming advisory.',
    },
  ]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userText = input;
    setMessages((prev) => [...prev, { sender: 'user', text: userText }]);
    setInput('');
    setIsThinking(true);

    setTimeout(() => {
      let reply = 'According to the Scheduled Tribes and Other Traditional Forest Dwellers (Recognition of Forest Rights) Act, 2006 (FRA), tribal families residing on forest lands prior to 13 December 2005 are eligible for land title rights up to 4 hectares. You can apply through your local Gram Sabha.';
      if (userText.toLowerCase().includes('ol chiki') || userText.toLowerCase().includes('santhal')) {
        reply = 'In Ol Chiki (Santali script), "Johar" means respectful greetings. The script was invented by Pandit Raghunath Murmu in 1925.';
      } else if (userText.toLowerCase().includes('mahua') || userText.toLowerCase().includes('msp')) {
        reply = 'The Govt MSP for dry Mahua flowers in 2026 is ₹36 per kg. Bastar Mandi is currently purchasing at ₹42 per kg.';
      }

      setMessages((prev) => [...prev, { sender: 'ai', text: reply }]);
      setIsThinking(false);
    }, 1000);
  };

  return (
    <div className="h-[calc(100vh-8rem)] max-w-3xl mx-auto flex flex-col">
      <GlassCard className="flex-1 p-5 flex flex-col h-full border border-emerald-500/30">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-gray-200/20">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-amber-500 flex items-center justify-center text-white font-bold shadow-md">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-extrabold text-sm text-gray-800 dark:text-gray-100 flex items-center space-x-1.5">
                <span>Adivasi AI Companion</span>
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              </h2>
              <span className="text-[10px] text-emerald-500 font-semibold">Trained on FRA 2006, PESA Act & Tribal Heritage</span>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto no-scrollbar p-3 space-y-3">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex items-start space-x-2 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {m.sender === 'ai' && (
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center text-xs font-bold">
                  🤖
                </div>
              )}
              <div
                className={`max-w-md p-3.5 rounded-2xl text-xs leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-emerald-600 text-white rounded-br-none'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-100 rounded-bl-none border border-emerald-500/20'
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}

          {isThinking && (
            <div className="flex items-center space-x-2 text-xs text-gray-400 italic">
              <span>Adivasi AI is consulting tribal legal archives...</span>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} className="pt-3 border-t border-gray-200/20 flex items-center space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about Forest Rights (FRA), PESA, Ol Chiki, or Mandi rates..."
            className="flex-1 px-4 py-2.5 rounded-full text-xs bg-gray-100/80 dark:bg-gray-800/80 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            className="p-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white disabled:opacity-50 transition-colors shadow-md"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </GlassCard>
    </div>
  );
}
