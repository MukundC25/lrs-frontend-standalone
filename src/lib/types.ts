// Core types for the application

export type Mood = 'energized' | 'calm' | 'stressed' | 'happy' | 'tired';

export type Interest = 'lifestyle' | 'learning';

export type Domain = 'workout' | 'recipe' | 'course';

export type AvailableTime = 5 | 10 | 30 | 60 | 120;

export type FeedbackAction = 'like' | 'dislike';

export interface PlaylistItem {
  domain: Domain;
  id: string;
  item_id: string;
  title: string;
  duration_min: number;
  tags: string[];
  mood_match: string[];
  image: string;
  score: number;
  difficulty?: string;
  description?: string;
  score_breakdown: {
    overall: number;
    content: number;
    collaborative: number;
    mood: number;
    time: number;
  };
}

export interface RecommendationRequest {
  mood: Mood;
  available_minutes: AvailableTime;
  interests: Interest[];
  limit?: number;
  user_session?: string;
}

export interface RecommendationResponse {
  playlist: PlaylistItem[];
  total_duration: number;
  mood: Mood;
  available_minutes: number;
  interests: Interest[];
}

export interface FeedbackRequest {
  item_id: string;
  domain: Domain;
  action: FeedbackAction;
  user_session?: string;
}

export interface FeedbackResponse {
  status: string;
  message: string;
}

export interface HealthResponse {
  status: string;
  version: string;
  app_name: string;
}

export interface MetadataResponse {
  data_summary: {
    total_items: number;
    domains: Record<string, number>;
    moods: string[];
    duration_range: {
      min: number;
      max: number;
    };
  };
  configuration: {
    mood_options: Mood[];
    time_options: AvailableTime[];
    interest_options: Interest[];
    max_recommendations: number;
  };
  features: {
    collaborative_filtering: boolean;
    content_filtering: boolean;
    mood_mapping: boolean;
    time_optimization: boolean;
  };
}

export interface SimilarItemsResponse {
  item_id: string;
  similar_items: PlaylistItem[];
  count: number;
}

export interface QuickSuggestionsResponse {
  available_minutes: number;
  domain?: Domain;
  suggestions: PlaylistItem[];
  count: number;
}

// UI State types
export interface AppState {
  mood: Mood;
  availableTime: AvailableTime;
  interests: Interest[];
  currentPlaylist: PlaylistItem[];
  isLoading: boolean;
  error: string | null;
  userSession: string;
}

export interface ToastState {
  id: string;
  title: string;
  description?: string;
  type: 'success' | 'error' | 'info' | 'warning';
  duration?: number;
}

// Component props types
export interface MoodSelectorProps {
  selectedMood: Mood;
  onMoodChange: (mood: Mood) => void;
  disabled?: boolean;
}

export interface TimeSliderProps {
  selectedTime: AvailableTime;
  onTimeChange: (time: AvailableTime) => void;
  disabled?: boolean;
}

export interface InterestToggleProps {
  selectedInterests: Interest[];
  onInterestsChange: (interests: Interest[]) => void;
  disabled?: boolean;
}

export interface CardItemProps {
  item: PlaylistItem;
  onLike: (itemId: string) => void;
  onDislike: (itemId: string) => void;
  showFeedback?: boolean;
  className?: string;
}

export interface PlaylistRailProps {
  items: PlaylistItem[];
  onItemClick?: (item: PlaylistItem) => void;
  onLike: (itemId: string) => void;
  onDislike: (itemId: string) => void;
}

// Utility types
export type ApiError = {
  message: string;
  status?: number;
  code?: string;
};

export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

// Mood emoji mapping
export const MOOD_EMOJIS: Record<Mood, string> = {
  energized: '⚡',
  calm: '🧘',
  stressed: '😰',
  happy: '😊',
  tired: '😴',
};

// Domain emoji mapping
export const DOMAIN_EMOJIS: Record<Domain, string> = {
  workout: '💪',
  recipe: '🍽️',
  course: '📚',
};

// Time labels
export const TIME_LABELS: Record<AvailableTime, string> = {
  5: '5 min',
  10: '10 min',
  30: '30 min',
  60: '1 hour',
  120: '2 hours',
};

// Interest labels
export const INTEREST_LABELS: Record<Interest, string> = {
  lifestyle: 'Lifestyle',
  learning: 'Learning',
};
