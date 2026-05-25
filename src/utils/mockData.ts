export interface User {
  id: string;
  username: string;
  displayName: string;
  avatar: string;
  isLive?: boolean;
  viewerCount?: number;
  isVerified?: boolean;
}

export interface Stream {
  id: string;
  title: string;
  thumbnail: string;
  category: string;
  viewerCount: number;
  likeCount: number;
  isLive: boolean;
  user: User;
}

export interface Post {
  id: string;
  imageUrl: string;
  caption: string;
  likes: number;
  comments: number;
  timestamp: string;
  isLiked: boolean;
  isSaved: boolean;
  user: User;
}

export interface Comment {
  id: string;
  text: string;
  timestamp: Date;
  likes: number;
  user: User;
}

export const formatCount = (num: number) => {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }

  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }

  return `${num}`;
};

export const MOCK_USERS: User[] = [
  {
    id: '1',
    username: 'alex_live',
    displayName: 'Alex Morgan',
    avatar: 'https://i.pravatar.cc/150?img=1',
    isLive: true,
    viewerCount: 4200,
    isVerified: true,
  },
  {
    id: '2',
    username: 'gaming_pro',
    displayName: 'Gaming Pro',
    avatar: 'https://i.pravatar.cc/150?img=2',
    isLive: true,
    viewerCount: 1200,
  },
  {
    id: '3',
    username: 'music_vibes',
    displayName: 'Music Vibes',
    avatar: 'https://i.pravatar.cc/150?img=3',
  },
];

export const MOCK_STREAMS: Stream[] = [
  {
    id: '1',
    title: 'Late Night Gaming Stream 🔥',
    thumbnail: 'https://picsum.photos/400/700?random=1',
    category: 'Gaming',
    viewerCount: 4200,
    likeCount: 12000,
    isLive: true,
    user: MOCK_USERS[0],
  },
  {
    id: '2',
    title: 'Live DJ Session 🎧',
    thumbnail: 'https://picsum.photos/400/700?random=2',
    category: 'Music',
    viewerCount: 1800,
    likeCount: 5400,
    isLive: true,
    user: MOCK_USERS[1],
  },
];

export const MOCK_POSTS: Post[] = [
  {
    id: '1',
    imageUrl: 'https://picsum.photos/500/500?random=11',
    caption: 'Amazing livestream tonight 🚀',
    likes: 2400,
    comments: 340,
    timestamp: '2h',
    isLiked: false,
    isSaved: false,
    user: MOCK_USERS[0],
  },
];

export const MOCK_COMMENTS: Comment[] = [
  {
    id: '1',
    text: 'This stream is amazing 🔥',
    timestamp: new Date(),
    likes: 4,
    user: MOCK_USERS[1],
  },
];

export const CATEGORIES = [
  { id: 'all', name: 'All', icon: '✨' },
  { id: 'gaming', name: 'Gaming', icon: '🎮' },
  { id: 'music', name: 'Music', icon: '🎵' },
  { id: 'sports', name: 'Sports', icon: '⚽' },
  { id: 'cooking', name: 'Cooking', icon: '🍳' },
];