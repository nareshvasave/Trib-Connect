'use client';

import React, { useState, useRef } from 'react';
import { useAuth } from '../auth/AuthContext';
import Avatar from '../ui/Avatar';
import { compressImage } from '@/lib/image-compressor';
import { X, Upload, Camera, Save } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function EditProfileModal({ isOpen, onClose }: EditProfileModalProps) {
  const { currentUser, updateProfile } = useAuth();
  const avatarInputRef = useRef<HTMLInputElement | null>(null);
  const coverInputRef = useRef<HTMLInputElement | null>(null);

  const [name, setName] = useState(currentUser?.name || '');
  const [bio, setBio] = useState(currentUser?.bio || '');
  const [village, setVillage] = useState(currentUser?.village || '');
  const [district, setDistrict] = useState(currentUser?.district || '');
  const [state, setState] = useState(currentUser?.state || '');
  const [tribe, setTribe] = useState(currentUser?.tribe || 'Santhal');
  const [avatar, setAvatar] = useState(currentUser?.avatar || '');
  const [coverPhoto, setCoverPhoto] = useState(currentUser?.coverPhoto || '');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen || !currentUser) return null;

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsProcessing(true);
      const reader = new FileReader();
      reader.onload = async (evt) => {
        if (evt.target?.result) {
          const compressed = await compressImage(evt.target.result as string, 400, 400, 0.8);
          setAvatar(compressed);
          setIsProcessing(false);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsProcessing(true);
      const reader = new FileReader();
      reader.onload = async (evt) => {
        if (evt.target?.result) {
          const compressed = await compressImage(evt.target.result as string, 1200, 400, 0.7);
          setCoverPhoto(compressed);
          setIsProcessing(false);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name,
      bio,
      village,
      district,
      state,
      tribe,
      avatar,
      coverPhoto,
    });
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="liquid-glass w-full max-w-lg rounded-3xl p-6 shadow-2xl border border-emerald-500/30 overflow-y-auto max-h-[90vh]"
        >
          {/* Hidden File Inputs */}
          <input type="file" ref={avatarInputRef} onChange={handleAvatarUpload} accept="image/*" className="hidden" />
          <input type="file" ref={coverInputRef} onChange={handleCoverUpload} accept="image/*" className="hidden" />

          {/* Header */}
          <div className="flex justify-between items-center pb-3 border-b border-gray-200/20">
            <h3 className="font-extrabold text-base text-gray-800 dark:text-gray-100">Edit Profile & Display Picture</h3>
            <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-200/20 text-gray-400">
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSave} className="mt-4 space-y-4 text-xs">
            {/* Cover Photo Upload Preview & Button */}
            <div>
              <span className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">Cover Photo</span>
              <div className="relative h-28 rounded-2xl overflow-hidden bg-gray-800 border border-emerald-500/30">
                <img src={coverPhoto} alt="Cover" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => coverInputRef.current?.click()}
                  className="absolute bottom-2 right-2 px-3 py-1.5 rounded-xl bg-black/70 hover:bg-black text-white font-bold text-[10px] flex items-center space-x-1"
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>{isProcessing ? 'Compressing...' : 'Upload Cover from Device'}</span>
                </button>
              </div>
            </div>

            {/* Profile Photo (DP) Upload Preview & Button */}
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Avatar src={avatar} alt={name} size="xl" className="ring-4 ring-emerald-500/40" />
                <button
                  type="button"
                  onClick={() => avatarInputRef.current?.click()}
                  className="absolute bottom-0 right-0 p-1.5 rounded-full bg-emerald-500 text-white shadow-lg hover:bg-emerald-600"
                  title="Change Profile Photo from Device"
                >
                  <Camera className="w-4 h-4" />
                </button>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => avatarInputRef.current?.click()}
                  className="py-2 px-4 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-bold text-xs border border-emerald-500/30 flex items-center space-x-1.5 transition-all"
                >
                  <Upload className="w-4 h-4" />
                  <span>{isProcessing ? 'Compressing Image...' : 'Upload Profile Photo (DP)'}</span>
                </button>
                <span className="text-[10px] text-gray-400 block mt-1">PNG, JPG or WEBP from device</span>
              </div>
            </div>

            {/* Form Fields */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-100"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">Tribe Affiliation</label>
                <select
                  value={tribe}
                  onChange={(e) => setTribe(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-100"
                >
                  <option value="Santhal">Santhal Tribe</option>
                  <option value="Gond">Gond Tribe</option>
                  <option value="Bhil">Bhil Tribe</option>
                  <option value="Munda">Munda Tribe</option>
                  <option value="Khasi">Khasi Tribe</option>
                  <option value="Toda">Toda Tribe</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">Bio</label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={2}
                className="w-full p-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-100 resize-none"
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">Village</label>
                <input
                  type="text"
                  value={village}
                  onChange={(e) => setVillage(e.target.value)}
                  className="w-full p-2 rounded-xl bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-100"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">District</label>
                <input
                  type="text"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full p-2 rounded-xl bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-100"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1 text-gray-700 dark:text-gray-300">State</label>
                <input
                  type="text"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full p-2 rounded-xl bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-100"
                />
              </div>
            </div>

            {/* Save Button */}
            <div className="pt-2 border-t border-gray-200/20 flex justify-end space-x-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isProcessing}
                className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold flex items-center space-x-1.5 shadow-md"
              >
                <Save className="w-4 h-4" />
                <span>Save Profile Changes</span>
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
