'use client';

import React, { useState } from 'react';
import Avatar from '../ui/Avatar';
import { VerifiedBadge, TribeBadge } from '../ui/Badge';
import { Post, ReactionType } from '@/lib/types';
import { 
  Heart, 
  MessageCircle, 
  Share2, 
  Bookmark, 
  MoreHorizontal, 
  MapPin, 
  Send,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface PostItemProps {
  post: Post;
}

const REACTION_EMOJIS: Record<ReactionType, { emoji: string; label: string; color: string }> = {
  LIKE: { emoji: '👍', label: 'Like', color: 'text-blue-500' },
  LOVE: { emoji: '❤️', label: 'Love', color: 'text-rose-500' },
  CARE: { emoji: '🥰', label: 'Care', color: 'text-amber-500' },
  LAUGH: { emoji: '😆', label: 'Haha', color: 'text-yellow-500' },
  WOW: { emoji: '😮', label: 'Wow', color: 'text-indigo-500' },
  SAD: { emoji: '😢', label: 'Sad', color: 'text-blue-400' },
  ANGRY: { emoji: '😡', label: 'Angry', color: 'text-rose-600' },
};

export default function PostItem({ post }: PostItemProps) {
  const [userReaction, setUserReaction] = useState<ReactionType | null>(null);
  const [showReactionPicker, setShowReactionPicker] = useState(false);
  const [reactionsList, setReactionsList] = useState(post.reactions);
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState<{ author: string; text: string; time: string }[]>([
    { author: 'Birsa Munda', text: 'Johar! Wonderful initiative for our community.', time: '1h ago' },
  ]);
  const [newComment, setNewComment] = useState('');
  const [isSaved, setIsSaved] = useState(false);
  const [pollVotes, setPollVotes] = useState(post.pollOptions);

  const handleSelectReaction = (type: ReactionType) => {
    setUserReaction(type);
    setShowReactionPicker(false);
    
    // Update reaction counts
    const updated = reactionsList.map(r => r.type === type ? { ...r, count: r.count + 1 } : r);
    if (!updated.some(r => r.type === type)) {
      updated.push({ type, count: 1 });
    }
    setReactionsList(updated);
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setComments([...comments, { author: 'Birsa Munda', text: newComment, time: 'Just now' }]);
    setNewComment('');
  };

  const handleVotePoll = (idx: number) => {
    if (!pollVotes) return;
    const copy = [...pollVotes];
    copy[idx].votes += 1;
    setPollVotes(copy);
  };

  const totalPollVotes = pollVotes?.reduce((acc, curr) => acc + curr.votes, 0) || 1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="liquid-glass rounded-3xl p-5 shadow-lg border border-white/20 dark:border-gray-800 space-y-4"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Avatar src={post.authorAvatar} alt={post.authorName} size="md" />
          <div>
            <div className="flex items-center space-x-1.5">
              <h4 className="font-bold text-sm text-gray-800 dark:text-gray-100">{post.authorName}</h4>
              {post.isVerified && <VerifiedBadge />}
              <span className="text-xs text-gray-400">@{post.authorUsername}</span>
            </div>
            <div className="flex items-center space-x-2 mt-0.5">
              <TribeBadge name={post.authorTribe} />
              {post.location && (
                <span className="text-[10px] text-gray-400 flex items-center">
                  <MapPin className="w-3 h-3 mr-0.5 text-amber-500" /> {post.location}
                </span>
              )}
              <span className="text-[10px] text-gray-400">• {post.createdAt}</span>
            </div>
          </div>
        </div>

        <button className="p-2 rounded-full hover:bg-gray-200/20 text-gray-400 hover:text-gray-600 transition-colors">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      {/* Post Text Content */}
      <p className="text-sm text-gray-800 dark:text-gray-200 leading-relaxed">
        {post.content}
      </p>

      {/* Post Media Image/Video */}
      {post.mediaUrl && (
        <div className="rounded-2xl overflow-hidden shadow-md max-h-96">
          <img
            src={post.mediaUrl}
            alt="Post content"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>
      )}

      {/* Poll Options (If Any) */}
      {pollVotes && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 space-y-2.5">
          <h5 className="font-bold text-xs text-emerald-700 dark:text-emerald-300">Community Poll</h5>
          {pollVotes.map((opt, idx) => {
            const pct = Math.round((opt.votes / totalPollVotes) * 100);
            return (
              <button
                key={idx}
                onClick={() => handleVotePoll(idx)}
                className="w-full text-left relative overflow-hidden rounded-xl p-2.5 bg-white/60 dark:bg-gray-800/60 border border-emerald-500/20 flex justify-between items-center text-xs font-semibold hover:border-emerald-500 transition-all"
              >
                <div
                  className="absolute inset-0 bg-emerald-500/20 transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
                <span className="relative z-10 text-gray-800 dark:text-gray-100">{opt.option}</span>
                <span className="relative z-10 text-emerald-600 dark:text-emerald-400 font-bold">{pct}%</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Reactions Summary Bar */}
      <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 pt-2 border-t border-gray-200/20">
        <div className="flex items-center space-x-1">
          {reactionsList.map((r) => (
            <span key={r.type} title={r.type}>
              {REACTION_EMOJIS[r.type].emoji}
            </span>
          ))}
          <span className="font-bold text-gray-700 dark:text-gray-300 ml-1">
            {reactionsList.reduce((acc, curr) => acc + curr.count, 0)}
          </span>
        </div>
        <div className="flex items-center space-x-3">
          <button onClick={() => setShowComments(!showComments)} className="hover:underline">
            {comments.length + post.commentsCount} Comments
          </button>
          <span>{post.sharesCount} Shares</span>
        </div>
      </div>

      {/* Action Buttons (Multi-reaction, Comment, Share, Save) */}
      <div className="flex items-center justify-between pt-2 border-t border-gray-200/20 relative">
        {/* Reaction Trigger */}
        <div className="relative">
          <button
            onMouseEnter={() => setShowReactionPicker(true)}
            onClick={() => handleSelectReaction(userReaction ? userReaction : 'LOVE')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl font-bold text-xs transition-colors ${
              userReaction
                ? REACTION_EMOJIS[userReaction].color
                : 'text-gray-600 dark:text-gray-300 hover:bg-emerald-500/10'
            }`}
          >
            <span>{userReaction ? REACTION_EMOJIS[userReaction].emoji : '❤️'}</span>
            <span>{userReaction ? REACTION_EMOJIS[userReaction].label : 'React'}</span>
          </button>

          {/* Liquid Glass Reaction Popover Picker */}
          <AnimatePresence>
            {showReactionPicker && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: -45, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.9 }}
                onMouseLeave={() => setShowReactionPicker(false)}
                className="absolute left-0 bottom-full mb-1 z-30 liquid-glass rounded-full px-3 py-1.5 flex items-center space-x-2 shadow-2xl border border-emerald-500/30"
              >
                {(Object.keys(REACTION_EMOJIS) as ReactionType[]).map((type) => (
                  <button
                    key={type}
                    onClick={() => handleSelectReaction(type)}
                    className="text-lg hover:scale-130 transition-transform p-1"
                    title={REACTION_EMOJIS[type].label}
                  >
                    {REACTION_EMOJIS[type].emoji}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Comment Toggle */}
        <button
          onClick={() => setShowComments(!showComments)}
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-gray-600 dark:text-gray-300 hover:bg-emerald-500/10 transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-emerald-500" />
          <span>Comment</span>
        </button>

        {/* Share Button */}
        <button className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-gray-600 dark:text-gray-300 hover:bg-emerald-500/10 transition-colors">
          <Share2 className="w-4 h-4 text-amber-500" />
          <span>Share</span>
        </button>

        {/* Bookmark Button */}
        <button
          onClick={() => setIsSaved(!isSaved)}
          className={`p-2 rounded-xl transition-colors ${
            isSaved ? 'text-emerald-500 bg-emerald-500/10' : 'text-gray-400 hover:text-emerald-500'
          }`}
          title="Save Post"
        >
          <Bookmark className="w-4 h-4" />
        </button>
      </div>

      {/* Nested Comments Drawer */}
      {showComments && (
        <div className="pt-3 border-t border-gray-200/20 space-y-3">
          <div className="space-y-2">
            {comments.map((c, i) => (
              <div key={i} className="p-2.5 rounded-2xl bg-gray-100/60 dark:bg-gray-800/60 text-xs">
                <div className="flex justify-between font-bold text-gray-800 dark:text-gray-200">
                  <span>{c.author}</span>
                  <span className="text-[10px] text-gray-400 font-normal">{c.time}</span>
                </div>
                <p className="text-gray-700 dark:text-gray-300 mt-1">{c.text}</p>
              </div>
            ))}
          </div>

          <form onSubmit={handleAddComment} className="flex items-center space-x-2">
            <input
              type="text"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Write a comment..."
              className="flex-1 px-4 py-2 rounded-full text-xs bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-100 focus:outline-none focus:border-emerald-500"
            />
            <button
              type="submit"
              disabled={!newComment.trim()}
              className="p-2 rounded-full bg-emerald-500 text-white disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}
    </motion.div>
  );
}
