export type TabType = 'shakumaku' | 'madinaty';

export interface Governorate {
  id: string;
  nameKey: string;
  nameEn: string;
}

export interface Category {
  id: string;
  nameKey: string;
  nameEn: string;
  icon: string;
}

export interface Business {
  id: string;
  name: string;
  categoryId: string;
  governorateId: string;
  imageUrl: string;
  rating: number;
  lastActive: string;
  description: string;
  address: string;
}

export interface Post {
  id: string;
  businessId?: string;
  userId?: string;
  authorName: string;
  authorImage: string;
  categoryId?: string;
  timestamp: string;
  content: string;
  imageUrl?: string;
  videoUrl?: string; // For reels/videos
  likes: number;
  comments: number;
  shares: number;
  isLiked?: boolean;
}

export interface Story {
  id: string;
  authorName: string;
  authorImage: string;
  imageUrl: string;
  timestamp: string;
}

export interface HeroSlide {
  id: string;
  title: string;
  imageUrl: string;
}

export type ScreenName = 
  | 'Home' 
  | 'BusinessDetail' 
  | 'PostDetail' 
  | 'StoryViewer' 
  | 'CategoryBrowse' 
  | 'CitySelect' 
  | 'Search' 
  | 'AddPost' 
  | 'Notifications' 
  | 'Profile' 
  | 'MapView';

export interface NavFrame {
  screen: ScreenName;
  props?: any;
}
