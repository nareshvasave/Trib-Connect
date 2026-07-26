'use client';

import React, { useState } from 'react';
import Avatar from '@/components/ui/Avatar';
import GlassCard from '@/components/ui/GlassCard';
import { MOCK_CONVERSATIONS, MOCK_MESSAGES, CURRENT_USER } from '@/lib/mock-data';
import { Message } from '@/lib/types';
import { 
  Send, 
  Video, 
  Phone, 
  Mic, 
  Paperclip, 
  Smile, 
  MoreVertical, 
  Sparkles, 
  X,
  Volume2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function MessengerPage() {
  const [activeConvId, setActiveConvId] = useState('conv_1');
  const [messages, setMessages] = useState<Message[]>(MOCK_MESSAGES);
  const [inputMessage, setInputMessage] = useState('');
  const [isVideoCallActive, setIsVideoCallActive] = useState(false);

  const activeConv = MOCK_CONVERSATIONS.find((c) => c.id === activeConvId) || MOCK_CONVERSATIONS[0];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const newMsg: Message = {
      id: `msg_${Date.now()}`,
      conversationId: activeConvId,
      senderId: CURRENT_USER.id,
      senderName: CURRENT_USER.name,
      senderAvatar: CURRENT_USER.avatar,
      content: inputMessage,
      messageType: 'TEXT',
      createdAt: 'Just now',
    };

    setMessages([...messages, newMsg]);
    setInputMessage('');
  };

  return (
    <div className="h-[calc(100vh-8rem)] max-w-5xl mx-auto flex flex-col md:flex-row gap-4">
      {/* Conversations List Panel */}
      <GlassCard className="w-full md:w-80 shrink-0 p-4 flex flex-col h-full">
        <div className="flex justify-between items-center pb-3 border-b border-gray-200/20">
          <h2 className="font-bold text-sm text-gray-800 dark:text-gray-100 flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-emerald-500" />
            <span>Messages</span>
          </h2>
          <span className="px-2 py-0.5 text-[10px] font-bold bg-emerald-500 text-white rounded-full">
            Realtime
          </span>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar space-y-2 mt-3">
          {MOCK_CONVERSATIONS.map((conv) => (
            <div
              key={conv.id}
              onClick={() => setActiveConvId(conv.id)}
              className={`p-3 rounded-2xl cursor-pointer transition-all flex items-center space-x-3 ${
                activeConvId === conv.id
                  ? 'bg-emerald-500/15 border border-emerald-500/30'
                  : 'hover:bg-gray-100/60 dark:hover:bg-gray-800/60'
              }`}
            >
              <Avatar src={conv.participantAvatar} alt={conv.participantName} size="md" isOnline />
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline">
                  <h4 className="font-bold text-xs text-gray-800 dark:text-gray-100 truncate">
                    {conv.participantName}
                  </h4>
                  <span className="text-[10px] text-gray-400">{conv.lastMessageTime}</span>
                </div>
                <p className="text-[11px] text-gray-500 dark:text-gray-400 truncate mt-0.5">
                  {conv.lastMessage}
                </p>
              </div>
              {conv.unreadCount > 0 && (
                <span className="w-4 h-4 rounded-full bg-emerald-500 text-white text-[9px] font-bold flex items-center justify-center">
                  {conv.unreadCount}
                </span>
              )}
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Active Conversation Chat Window */}
      <GlassCard className="flex-1 p-4 flex flex-col h-full">
        {/* Chat Header */}
        <div className="flex items-center justify-between pb-3 border-b border-gray-200/20">
          <div className="flex items-center space-x-3">
            <Avatar src={activeConv.participantAvatar} alt={activeConv.participantName} size="md" isOnline />
            <div>
              <h3 className="font-bold text-sm text-gray-800 dark:text-gray-100">{activeConv.participantName}</h3>
              <span className="text-[10px] text-emerald-500 font-semibold">{activeConv.participantTribe} Tribe • Active Now</span>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setIsVideoCallActive(true)}
              className="p-2 rounded-full liquid-glass text-emerald-500 hover:scale-105 transition-transform"
              title="Start LiveKit Video Call"
            >
              <Video className="w-4 h-4" />
            </button>
            <button className="p-2 rounded-full liquid-glass text-amber-500 hover:scale-105 transition-transform">
              <Phone className="w-4 h-4" />
            </button>
            <button className="p-2 rounded-full hover:bg-gray-200/20 text-gray-400">
              <MoreVertical className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Message Stream */}
        <div className="flex-1 overflow-y-auto no-scrollbar p-3 space-y-3">
          {messages.map((msg) => {
            const isMe = msg.senderId === CURRENT_USER.id;

            return (
              <div
                key={msg.id}
                className={`flex items-end space-x-2 ${isMe ? 'justify-end' : 'justify-start'}`}
              >
                {!isMe && <Avatar src={msg.senderAvatar} alt={msg.senderName} size="sm" />}
                <div
                  className={`max-w-xs sm:max-w-md p-3 rounded-2xl text-xs space-y-1 ${
                    isMe
                      ? 'bg-gradient-to-r from-emerald-600 to-emerald-500 text-white rounded-br-none shadow-md'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-100 rounded-bl-none'
                  }`}
                >
                  <p className="leading-relaxed">{msg.content}</p>

                  {/* Voice Note Simulation */}
                  {msg.messageType === 'VOICE' && (
                    <div className="flex items-center space-x-2 p-2 rounded-xl bg-black/20 text-white">
                      <Volume2 className="w-4 h-4 text-emerald-300" />
                      <div className="h-1 flex-1 bg-white/40 rounded-full" />
                      <span className="text-[10px]">0:14</span>
                    </div>
                  )}

                  <span className={`text-[9px] block text-right ${isMe ? 'text-emerald-100' : 'text-gray-400'}`}>
                    {msg.createdAt}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSendMessage} className="pt-3 border-t border-gray-200/20 flex items-center space-x-2">
          <button type="button" className="p-2 text-gray-400 hover:text-emerald-500">
            <Paperclip className="w-4 h-4" />
          </button>
          <button type="button" className="p-2 text-gray-400 hover:text-amber-500">
            <Mic className="w-4 h-4" />
          </button>
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="Type your message in Mundari, Santhal, or English..."
            className="flex-1 px-4 py-2.5 rounded-full text-xs bg-gray-100/80 dark:bg-gray-800/80 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
          <button
            type="submit"
            disabled={!inputMessage.trim()}
            className="p-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white disabled:opacity-50 transition-colors shadow-md"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </GlassCard>

      {/* LiveKit Video Call Modal Overlay */}
      <AnimatePresence>
        {isVideoCallActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <div className="relative w-full max-w-2xl h-[70vh] rounded-3xl overflow-hidden bg-gray-900 flex flex-col justify-between p-6 shadow-2xl border border-emerald-500/30">
              <div className="flex justify-between items-center text-white z-10">
                <div className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500 animate-ping" />
                  <h3 className="font-bold text-sm">LiveKit Encrypted Video Call</h3>
                </div>
                <button
                  onClick={() => setIsVideoCallActive(false)}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Video Grid Mock */}
              <div className="grid grid-cols-2 gap-4 flex-1 my-4">
                <div className="relative rounded-2xl overflow-hidden bg-gray-800 border border-white/10 flex items-center justify-center">
                  <img src={activeConv.participantAvatar} alt="Peer" className="w-full h-full object-cover" />
                  <span className="absolute bottom-3 left-3 px-2 py-1 rounded-md bg-black/60 text-white text-[10px] font-bold">
                    {activeConv.participantName}
                  </span>
                </div>
                <div className="relative rounded-2xl overflow-hidden bg-gray-800 border border-emerald-500/30 flex items-center justify-center">
                  <img src={CURRENT_USER.avatar} alt="Me" className="w-full h-full object-cover" />
                  <span className="absolute bottom-3 left-3 px-2 py-1 rounded-md bg-black/60 text-white text-[10px] font-bold">
                    You (Birsa Munda)
                  </span>
                </div>
              </div>

              {/* Call Controls */}
              <div className="flex items-center justify-center space-x-4">
                <button className="p-3 rounded-full bg-gray-800 text-white hover:bg-gray-700">
                  <Mic className="w-5 h-5" />
                </button>
                <button className="p-3 rounded-full bg-gray-800 text-white hover:bg-gray-700">
                  <Video className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setIsVideoCallActive(false)}
                  className="p-4 rounded-full bg-rose-600 hover:bg-rose-500 text-white font-bold shadow-lg"
                >
                  End Call
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
