'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Post } from '@/lib/types';
import { MOCK_POSTS } from '@/lib/mock-data';

interface AuthContextType {
  currentUser: User | null;
  posts: Post[];
  isLoading: boolean;
  login: (email: string, pass: string) => Promise<boolean>;
  register: (userData: Partial<User>) => Promise<boolean>;
  logout: () => void;
  addPost: (newPost: Partial<Post>) => void;
  updateProfile: (updatedFields: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType>({
  currentUser: null,
  posts: MOCK_POSTS,
  isLoading: true,
  login: async () => true,
  register: async () => true,
  logout: () => {},
  addPost: () => {},
  updateProfile: () => {},
});

function safeSetLocalStorage(key: string, data: any) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (err) {
    console.warn(`localStorage setItem failed for ${key}:`, err);
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [posts, setPosts] = useState<Post[]>(MOCK_POSTS);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('adivasi_user');
      if (savedUser) {
        const parsed = JSON.parse(savedUser);
        if (parsed && parsed.id && parsed.id !== 'usr_default') {
          setCurrentUser(parsed);
        }
      }

      const savedPosts = localStorage.getItem('adivasi_posts');
      if (savedPosts) {
        setPosts(JSON.parse(savedPosts));
      }
    } catch (e) {
      console.error('Error loading session from localStorage:', e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = async (email: string, pass: string): Promise<boolean> => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: pass }),
      });
      const data = await res.json();
      if (data.success && data.user) {
        const userObj: User = {
          id: data.user.id || `usr_${Date.now()}`,
          name: data.user.name || 'Registered Tribal Member',
          username: data.user.username || 'registered_user',
          email,
          avatar: data.user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
          coverPhoto: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&auto=format&fit=crop&q=80',
          bio: 'Indigenous tribal citizen preserving heritage.',
          role: 'USER',
          isVerified: true,
          tribe: data.user.tribe || 'Santhal',
          village: data.user.village || 'Ranchi',
          district: data.user.district || 'Ranchi',
          state: data.user.state || 'Jharkhand',
          languages: ['Hindi', 'English'],
          followersCount: 10,
          followingCount: 5,
        };
        setCurrentUser(userObj);
        safeSetLocalStorage('adivasi_user', userObj);
        document.cookie = `adivasi_session=${userObj.id}; path=/; max-age=604800`;
        return true;
      }
    } catch (err) {
      console.error(err);
    }
    return false;
  };

  const register = async (userData: Partial<User>): Promise<boolean> => {
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
      });
      const data = await res.json();
      
      const newUser: User = {
        id: data.user?.id || `usr_${Date.now()}`,
        name: userData.name || 'New Member',
        username: userData.username || 'tribal_user',
        email: userData.email || 'user@adivasiconnect.org',
        avatar: userData.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        coverPhoto: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&auto=format&fit=crop&q=80',
        bio: 'Indigenous tribal citizen preserving heritage & forest rights.',
        role: 'USER',
        isVerified: true,
        tribe: userData.tribe || 'Santhal',
        village: userData.village || 'Ranchi',
        district: userData.district || 'Ranchi',
        state: userData.state || 'Jharkhand',
        languages: ['Hindi', 'English'],
        followersCount: 1,
        followingCount: 1,
      };

      setCurrentUser(newUser);
      safeSetLocalStorage('adivasi_user', newUser);
      document.cookie = `adivasi_session=${newUser.id}; path=/; max-age=604800`;
      return true;
    } catch (err) {
      console.error(err);
    }
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('adivasi_user');
    document.cookie = 'adivasi_session=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
  };

  const addPost = (newPostData: Partial<Post>) => {
    if (!currentUser) return;
    const createdPost: Post = {
      id: `pst_${Date.now()}`,
      authorId: currentUser.id,
      authorName: currentUser.name,
      authorUsername: currentUser.username,
      authorAvatar: currentUser.avatar,
      authorTribe: currentUser.tribe,
      isVerified: currentUser.isVerified,
      content: newPostData.content || '',
      mediaUrl: newPostData.mediaUrl,
      mediaType: newPostData.mediaType || (newPostData.mediaUrl ? 'IMAGE' : undefined),
      tribeTag: `${currentUser.tribe} Heritage`,
      location: `${currentUser.district}, ${currentUser.state}`,
      reactions: [{ type: 'LOVE', count: 1 }],
      commentsCount: 0,
      sharesCount: 0,
      createdAt: 'Just now',
    };

    const updated = [createdPost, ...posts];
    setPosts(updated);
    safeSetLocalStorage('adivasi_posts', updated);
  };

  const updateProfile = (updatedFields: Partial<User>) => {
    if (!currentUser) return;
    const updated = {
      ...currentUser,
      ...updatedFields,
    };
    setCurrentUser(updated);
    safeSetLocalStorage('adivasi_user', updated);

    // Update avatar/name on posts authored by this user
    const updatedPosts = posts.map(p => {
      if (p.authorUsername === currentUser.username || p.authorId === currentUser.id) {
        return {
          ...p,
          authorName: updated.name,
          authorAvatar: updated.avatar,
          authorTribe: updated.tribe,
        };
      }
      return p;
    });
    setPosts(updatedPosts);
    safeSetLocalStorage('adivasi_posts', updatedPosts);
  };

  return (
    <AuthContext.Provider value={{ currentUser, posts, isLoading, login, register, logout, addPost, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
