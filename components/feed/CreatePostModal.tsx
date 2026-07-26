'use client';

import React, { useState, useRef } from 'react';
import Avatar from '../ui/Avatar';
import { useAuth } from '../auth/AuthContext';
import { compressImage } from '@/lib/image-compressor';
import { Image, BarChart2, MapPin, Sparkles, X, Globe, Upload } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface CreatePostModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPostCreated: (postData: any) => void;
}

export default function CreatePostModal({ isOpen, onClose, onPostCreated }: CreatePostModalProps) {
  const { currentUser } = useAuth();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [content, setContent] = useState('');
  const [selectedTribe, setSelectedTribe] = useState(currentUser?.tribe || 'Santhal');
  const [showPoll, setShowPoll] = useState(false);
  const [mediaPreview, setMediaPreview] = useState<string | null>(null);
  const [isCompressing, setIsCompressing] = useState(false);

  if (!isOpen) return null;

  const handleDeviceFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsCompressing(true);
      const reader = new FileReader();
      reader.onload = async (event) => {
        if (event.target?.result) {
          const compressed = await compressImage(event.target.result as string, 1000, 1000, 0.75);
          setMediaPreview(compressed);
          setIsCompressing(false);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() && !mediaPreview) return;

    const postPayload = {
      content,
      mediaUrl: mediaPreview || undefined,
      mediaType: mediaPreview ? ('IMAGE' as const) : undefined,
    };

    onPostCreated(postPayload);
    setContent('');
    setMediaPreview(null);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="liquid-glass w-full max-w-lg rounded-3xl p-5 shadow-2xl border border-emerald-500/30"
        >
          {/* Hidden File Input for Device Photo Upload */}
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleDeviceFileUpload}
            accept="image/*,video/*"
            className="hidden"
          />

          {/* Header */}
          <div className="flex justify-between items-center pb-3 border-b border-gray-200/20">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-emerald-500" />
              <h3 className="font-bold text-base text-gray-800 dark:text-gray-100">Create Community Post</h3>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-gray-200/20 text-gray-500 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            {/* User Details & Tribe Selector */}
            <div className="flex items-center space-x-3">
              <Avatar src={currentUser?.avatar || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80'} alt={currentUser?.name || 'User'} size="md" />
              <div>
                <h4 className="font-bold text-sm text-gray-800 dark:text-gray-100">{currentUser?.name || 'Adivasi Member'}</h4>
                <div className="flex items-center space-x-2 mt-0.5">
                  <select
                    value={selectedTribe}
                    onChange={(e) => setSelectedTribe(e.target.value)}
                    className="text-[11px] font-semibold px-2 py-0.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 focus:outline-none"
                  >
                    <option value="Santhal">Santhal Tribe</option>
                    <option value="Gond">Gond Tribe</option>
                    <option value="Bhil">Bhil Tribe</option>
                    <option value="Munda">Munda Tribe</option>
                    <option value="Khasi">Khasi Tribe</option>
                  </select>

                  <span className="flex items-center text-[10px] text-gray-400">
                    <Globe className="w-3 h-3 mr-1" /> Public
                  </span>
                </div>
              </div>
            </div>

            {/* Post Text Input Field */}
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Share cultural wisdom, village news, craft story, or post an image..."
              rows={3}
              className="w-full bg-transparent border-none text-sm text-gray-800 dark:text-gray-100 placeholder-gray-400 focus:outline-none resize-none"
            />

            {/* Device Photo Upload Trigger */}
            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full py-2.5 px-4 rounded-2xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 font-bold text-xs flex items-center justify-center space-x-2 transition-all"
              >
                <Upload className="w-4 h-4 text-emerald-500" />
                <span>{isCompressing ? 'Optimizing Image...' : 'Choose Photo / Video from Device'}</span>
              </button>
            </div>

            {/* Image Preview Container */}
            {mediaPreview && (
              <div className="relative rounded-2xl overflow-hidden max-h-56 border border-emerald-500/30 shadow-md">
                <img src={mediaPreview} alt="Device upload preview" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => setMediaPreview(null)}
                  className="absolute top-2 right-2 p-1.5 bg-black/70 text-white rounded-full hover:bg-black"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Action Bar */}
            <div className="flex items-center justify-between pt-3 border-t border-gray-200/20">
              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="p-2 rounded-full hover:bg-emerald-500/10 text-emerald-500 transition-colors"
                  title="Upload Photo from Device"
                >
                  <Image className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setShowPoll(!showPoll)}
                  className="p-2 rounded-full hover:bg-amber-500/10 text-amber-500 transition-colors"
                  title="Add Poll"
                >
                  <BarChart2 className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  className="p-2 rounded-full hover:bg-indigo-500/10 text-indigo-500 transition-colors"
                  title="Add Location"
                >
                  <MapPin className="w-5 h-5" />
                </button>
              </div>

              <button
                type="submit"
                disabled={(!content.trim() && !mediaPreview) || isCompressing}
                className="px-5 py-2 rounded-full bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 disabled:opacity-50 text-white font-bold text-xs shadow-md transition-all"
              >
                Publish Post
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
