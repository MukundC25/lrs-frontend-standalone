/**
 * Zustand store for application state management
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  AppState,
  Mood,
  AvailableTime,
  Interest,
  PlaylistItem,
  ToastState,
} from './types';
import { generateUserSession } from '../app/api';

interface AppStore extends AppState {
  // Actions
  setMood: (mood: Mood) => void;
  setAvailableTime: (time: AvailableTime) => void;
  setInterests: (interests: Interest[]) => void;
  addInterest: (interest: Interest) => void;
  removeInterest: (interest: Interest) => void;
  setCurrentPlaylist: (playlist: PlaylistItem[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
  reset: () => void;
  generateNewSession: () => void;
}

interface ToastStore {
  toasts: ToastState[];
  addToast: (toast: Omit<ToastState, 'id'>) => void;
  removeToast: (id: string) => void;
  clearToasts: () => void;
}

// Initial state
const initialState: AppState = {
  mood: 'happy',
  availableTime: 30,
  interests: ['lifestyle'],
  currentPlaylist: [],
  isLoading: false,
  error: null,
  userSession: generateUserSession(),
};

// Main app store
export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      ...initialState,

      setMood: (mood) => {
        set({ mood });
      },

      setAvailableTime: (availableTime) => {
        set({ availableTime });
      },

      setInterests: (interests) => {
        set({ interests });
      },

      addInterest: (interest) => {
        const currentInterests = get().interests;
        if (!currentInterests.includes(interest)) {
          set({ interests: [...currentInterests, interest] });
        }
      },

      removeInterest: (interest) => {
        const currentInterests = get().interests;
        const newInterests = currentInterests.filter((i) => i !== interest);
        // Ensure at least one interest is selected
        if (newInterests.length > 0) {
          set({ interests: newInterests });
        }
      },

      setCurrentPlaylist: (currentPlaylist) => {
        set({ currentPlaylist });
      },

      setLoading: (isLoading) => {
        set({ isLoading });
      },

      setError: (error) => {
        set({ error });
      },

      clearError: () => {
        set({ error: null });
      },

      reset: () => {
        set({
          ...initialState,
          userSession: generateUserSession(),
        });
      },

      generateNewSession: () => {
        set({ userSession: generateUserSession() });
      },
    }),
    {
      name: 'lifestyle-recommender-store',
      partialize: (state) => ({
        mood: state.mood,
        availableTime: state.availableTime,
        interests: state.interests,
        userSession: state.userSession,
      }),
    }
  )
);

// Toast store (not persisted)
export const useToastStore = create<ToastStore>((set, get) => ({
  toasts: [],

  addToast: (toast) => {
    const id = `toast_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const newToast: ToastState = {
      ...toast,
      id,
      duration: toast.duration || 5000,
    };

    set((state) => ({
      toasts: [...state.toasts, newToast],
    }));

    // Auto-remove toast after duration
    if (newToast.duration && newToast.duration > 0) {
      setTimeout(() => {
        get().removeToast(id);
      }, newToast.duration);
    }
  },

  removeToast: (id) => {
    set((state) => ({
      toasts: state.toasts.filter((toast) => toast.id !== id),
    }));
  },

  clearToasts: () => {
    set({ toasts: [] });
  },
}));

// Selectors for common state combinations
export const useRecommendationParams = () => {
  const { mood, availableTime, interests, userSession } = useAppStore();
  return { mood, availableTime, interests, userSession };
};

export const usePlaylistState = () => {
  const { currentPlaylist, isLoading, error } = useAppStore();
  return { currentPlaylist, isLoading, error };
};

// Helper hooks
export const useToast = () => {
  const { addToast } = useToastStore();

  const toast = {
    success: (title: string, description?: string) =>
      addToast({ title, description, type: 'success' }),
    error: (title: string, description?: string) =>
      addToast({ title, description, type: 'error' }),
    info: (title: string, description?: string) =>
      addToast({ title, description, type: 'info' }),
    warning: (title: string, description?: string) =>
      addToast({ title, description, type: 'warning' }),
  };

  return toast;
};
