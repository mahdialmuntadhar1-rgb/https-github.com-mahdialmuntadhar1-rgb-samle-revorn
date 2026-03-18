import React, { useState, useEffect } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { GOVERNORATES, CATEGORIES, HERO_SLIDES, MOCK_STORIES, MOCK_POSTS, MOCK_BUSINESSES } from '../constants';
import { TabType, Post, Business } from '../types';
import { MapPin, ChevronDown, Heart, MessageCircle, Share2, Star, Clock, MoreHorizontal, PlusSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';
import * as Icons from 'lucide-react';

export function HomeScreen() {
  const { push } = useNavigation();
  const [selectedCity, setSelectedCity] = useState(GOVERNORATES[0].id);
  const [activeTab, setActiveTab] = useState<TabType>('shakumaku');
  const [currentSlide, setCurrentSlide] = useState(0);

  // Pagination states
  const [feedPosts, setFeedPosts] = useState<Post[]>(MOCK_POSTS.slice(0, 5));
  const [isLoadingMoreFeed, setIsLoadingMoreFeed] = useState(false);
  const [hasMoreFeed, setHasMoreFeed] = useState(true);

  const [businessGrid, setBusinessGrid] = useState<Business[]>(MOCK_BUSINESSES.slice(0, 6));
  const [isLoadingMoreGrid, setIsLoadingMoreGrid] = useState(false);
  const [hasMoreGrid, setHasMoreGrid] = useState(true);

  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Auto-advance hero slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const loadMoreFeed = () => {
    if (isLoadingMoreFeed || !hasMoreFeed) return;
    setIsLoadingMoreFeed(true);
    setTimeout(() => {
      const currentLength = feedPosts.length;
      const nextPosts = MOCK_POSTS.slice(currentLength, currentLength + 5);
      if (nextPosts.length > 0) {
        setFeedPosts(prev => [...prev, ...nextPosts]);
      } else {
        setHasMoreFeed(false);
      }
      setIsLoadingMoreFeed(false);
    }, 800);
  };

  const loadMoreGrid = () => {
    if (isLoadingMoreGrid || !hasMoreGrid) return;
    setIsLoadingMoreGrid(true);
    setTimeout(() => {
      const filteredBusinesses = selectedCategory 
        ? MOCK_BUSINESSES.filter(b => b.categoryId === selectedCategory)
        : MOCK_BUSINESSES;
      
      const currentLength = businessGrid.length;
      const nextBusinesses = filteredBusinesses.slice(currentLength, currentLength + 6);
      
      if (nextBusinesses.length > 0) {
        setBusinessGrid(prev => [...prev, ...nextBusinesses]);
      } else {
        setHasMoreGrid(false);
      }
      setIsLoadingMoreGrid(false);
    }, 800);
  };

  // Reset grid when category changes
  useEffect(() => {
    const filteredBusinesses = selectedCategory 
      ? MOCK_BUSINESSES.filter(b => b.categoryId === selectedCategory)
      : MOCK_BUSINESSES;
    setBusinessGrid(filteredBusinesses.slice(0, 6));
    setHasMoreGrid(filteredBusinesses.length > 6);
  }, [selectedCategory]);

  return (
    <div className="flex flex-col h-full bg-[#F7F7F7] overflow-y-auto pb-20 no-scrollbar">
      {/* Header / Hero Section */}
      <div className="relative h-64 bg-gray-900 shrink-0">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentSlide}
            src={HERO_SLIDES[currentSlide].imageUrl}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 w-full h-full object-cover opacity-70"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        
        {/* Top Bar */}
        <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center z-10">
          <h1 className="text-white font-bold text-xl tracking-tight">IraqExplore</h1>
          <button 
            onClick={() => push('CitySelect')}
            className="flex items-center gap-1 bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full text-white text-sm font-medium"
          >
            <MapPin size={14} />
            {GOVERNORATES.find(g => g.id === selectedCity)?.nameEn}
            <ChevronDown size={14} />
          </button>
        </div>

        {/* Hero Content */}
        <div className="absolute bottom-6 left-4 right-4 z-10">
          <motion.h2 
            key={`title-${currentSlide}`}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-white text-2xl font-bold mb-2 shadow-sm"
          >
            {HERO_SLIDES[currentSlide].title}
          </motion.h2>
          <div className="flex gap-1.5">
            {HERO_SLIDES.map((_, idx) => (
              <div 
                key={idx} 
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  idx === currentSlide ? "w-6 bg-[#FF6B6B]" : "w-1.5 bg-white/50"
                )}
              />
            ))}
          </div>
        </div>
      </div>

      {/* City Filter (Sticky) */}
      <div className="sticky top-0 z-30 bg-white shadow-sm border-b border-gray-100">
        <div className="flex overflow-x-auto px-4 py-3 gap-2 no-scrollbar">
          {GOVERNORATES.map(city => (
            <button
              key={city.id}
              onClick={() => setSelectedCity(city.id)}
              className={cn(
                "whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium transition-colors",
                selectedCity === city.id 
                  ? "bg-[#2D2D2D] text-white" 
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              )}
            >
              {city.nameEn}
            </button>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex px-4 pt-2">
          <button
            onClick={() => setActiveTab('shakumaku')}
            className={cn(
              "flex-1 pb-3 text-sm font-bold transition-colors relative",
              activeTab === 'shakumaku' ? "text-[#FF6B6B]" : "text-gray-400"
            )}
          >
            Shakumaku
            {activeTab === 'shakumaku' && (
              <motion.div layoutId="tab-indicator" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FF6B6B]" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('madinaty')}
            className={cn(
              "flex-1 pb-3 text-sm font-bold transition-colors relative",
              activeTab === 'madinaty' ? "text-[#FF6B6B]" : "text-gray-400"
            )}
          >
            Madinaty
            {activeTab === 'madinaty' && (
              <motion.div layoutId="tab-indicator" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FF6B6B]" />
            )}
          </button>
        </div>
      </div>

      {/* Tab Content */}
      <div className="flex-1">
        {activeTab === 'shakumaku' ? (
          <div className="pb-6">
            {/* Stories Row */}
            <div className="bg-white py-4 mb-2 shadow-sm">
              <div className="flex overflow-x-auto px-4 gap-3 no-scrollbar">
                {/* Add Story Button */}
                <div className="flex flex-col items-center gap-1 shrink-0">
                  <div className="w-16 h-16 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center bg-gray-50 relative">
                    <div className="absolute bottom-0 right-0 bg-[#FF6B6B] text-white rounded-full p-0.5 border-2 border-white">
                      <PlusSquare size={12} />
                    </div>
                  </div>
                  <span className="text-[10px] font-medium text-gray-600">Add Story</span>
                </div>
                
                {/* Stories */}
                {MOCK_STORIES.map(story => (
                  <button 
                    key={story.id} 
                    onClick={() => push('StoryViewer', { storyId: story.id })}
                    className="flex flex-col items-center gap-1 shrink-0"
                  >
                    <div className="w-16 h-16 rounded-full p-[2px] bg-gradient-to-tr from-yellow-400 to-[#FF6B6B]">
                      <img src={story.authorImage} alt={story.authorName} className="w-full h-full rounded-full object-cover border-2 border-white" />
                    </div>
                    <span className="text-[10px] font-medium text-gray-800 w-16 truncate text-center">{story.authorName}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Feed Posts */}
            <div className="flex flex-col gap-3 px-0 sm:px-4">
              {feedPosts.map((post, index) => (
                <React.Fragment key={post.id}>
                  {/* Inject a story-like full width banner every 4 posts */}
                  {index > 0 && index % 4 === 0 && (
                    <div className="bg-gray-900 h-64 relative flex items-center justify-center overflow-hidden sm:rounded-2xl shadow-md cursor-pointer" onClick={() => push('StoryViewer', { storyId: MOCK_STORIES[0].id })}>
                      <img src={MOCK_STORIES[0].imageUrl} className="absolute inset-0 w-full h-full object-cover opacity-60" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                      <div className="relative z-10 text-center p-4">
                        <div className="w-12 h-12 rounded-full border-2 border-[#FF6B6B] mx-auto mb-2 overflow-hidden">
                          <img src={MOCK_STORIES[0].authorImage} className="w-full h-full object-cover" />
                        </div>
                        <h3 className="text-white font-bold text-lg">Watch {MOCK_STORIES[0].authorName}'s Story</h3>
                        <p className="text-white/80 text-sm">Tap to view</p>
                      </div>
                    </div>
                  )}

                  <PostCard post={post} onBusinessClick={() => post.businessId && push('BusinessDetail', { businessId: post.businessId })} />
                </React.Fragment>
              ))}
              
              {/* Load More Feed */}
              {hasMoreFeed && (
                <div className="py-6 flex justify-center">
                  <button 
                    onClick={loadMoreFeed}
                    disabled={isLoadingMoreFeed}
                    className="bg-white border border-gray-200 text-gray-600 px-6 py-2 rounded-full text-sm font-medium shadow-sm hover:bg-gray-50 flex items-center gap-2"
                  >
                    {isLoadingMoreFeed ? (
                      <><div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" /> Loading...</>
                    ) : (
                      'Load More'
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="p-4">
            {/* Categories */}
            <div className="flex overflow-x-auto gap-2 pb-4 no-scrollbar">
              <button
                onClick={() => setSelectedCategory(null)}
                className={cn(
                  "flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all",
                  selectedCategory === null ? "bg-[#FF6B6B] text-white shadow-md" : "bg-white text-gray-600 shadow-sm border border-gray-100"
                )}
              >
                All
              </button>
              {CATEGORIES.map(cat => {
                const Icon = (Icons as any)[cat.icon];
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={cn(
                      "flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all",
                      selectedCategory === cat.id ? "bg-[#FF6B6B] text-white shadow-md" : "bg-white text-gray-600 shadow-sm border border-gray-100"
                    )}
                  >
                    {Icon && <Icon size={16} />}
                    {cat.nameEn}
                  </button>
                );
              })}
            </div>

            {/* Business Grid */}
            <div className="grid grid-cols-2 gap-3">
              {businessGrid.map(business => (
                <button 
                  key={business.id}
                  onClick={() => push('BusinessDetail', { businessId: business.id })}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col text-left transition-transform active:scale-95"
                >
                  <div className="relative aspect-square">
                    <img src={business.imageUrl} alt={business.name} className="w-full h-full object-cover" />
                    <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-1.5 py-0.5 rounded-md flex items-center gap-1">
                      <Star size={10} className="text-yellow-500 fill-yellow-500" />
                      <span className="text-[10px] font-bold text-gray-800">{business.rating}</span>
                    </div>
                  </div>
                  <div className="p-3 flex flex-col flex-1">
                    <h3 className="font-bold text-gray-900 text-sm line-clamp-1">{business.name}</h3>
                    <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
                      <MapPin size={10} />
                      <span className="truncate">{business.address}</span>
                    </p>
                    <div className="mt-auto pt-2 flex items-center gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                      <span className="text-[9px] font-medium text-gray-500 uppercase tracking-wider">{business.lastActive}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Load More Grid */}
            {hasMoreGrid && (
              <div className="py-6 flex justify-center">
                <button 
                  onClick={loadMoreGrid}
                  disabled={isLoadingMoreGrid}
                  className="bg-white border border-gray-200 text-gray-600 px-6 py-2 rounded-full text-sm font-medium shadow-sm hover:bg-gray-50 flex items-center gap-2"
                >
                  {isLoadingMoreGrid ? (
                    <><div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" /> Loading...</>
                  ) : (
                    'Load More'
                  )}
                </button>
              </div>
            )}
            
            {!hasMoreGrid && businessGrid.length === 0 && (
              <div className="py-12 text-center text-gray-500">
                <p>No businesses found in this category.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function PostCard({ post, onBusinessClick }: { post: Post, onBusinessClick: () => void }) {
  const [isLiked, setIsLiked] = useState(post.isLiked || false);
  const [likes, setLikes] = useState(post.likes);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(prev => isLiked ? prev - 1 : prev + 1);
  };

  return (
    <div className="bg-white sm:rounded-2xl shadow-sm border-y sm:border border-gray-100 overflow-hidden">
      {/* Post Header */}
      <div className="p-3 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={onBusinessClick}>
          <img src={post.authorImage} alt={post.authorName} className="w-10 h-10 rounded-full object-cover border border-gray-100" />
          <div>
            <h4 className="font-bold text-sm text-gray-900 leading-tight">{post.authorName}</h4>
            <div className="flex items-center gap-1 text-xs text-gray-500">
              {post.categoryId && <span className="capitalize">{post.categoryId} • </span>}
              <Clock size={10} />
              <span>{post.timestamp}</span>
            </div>
          </div>
        </div>
        <button className="text-gray-400 hover:text-gray-600 p-1">
          <MoreHorizontal size={18} />
        </button>
      </div>

      {/* Post Content */}
      <div className="px-3 pb-2">
        <p className="text-sm text-[#2D2D2D] whitespace-pre-wrap">{post.content}</p>
      </div>

      {/* Media */}
      {post.imageUrl && (
        <div className="w-full aspect-square sm:aspect-video bg-gray-100">
          <img src={post.imageUrl} alt="Post content" className="w-full h-full object-cover" />
        </div>
      )}
      {post.videoUrl && (
        <div className="w-full aspect-[4/5] bg-black relative flex items-center justify-center">
          <video src={post.videoUrl} className="w-full h-full object-cover opacity-80" controls={false} autoPlay loop muted playsInline />
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-12 h-12 bg-black/40 rounded-full flex items-center justify-center backdrop-blur-sm">
              <div className="w-0 h-0 border-t-8 border-t-transparent border-l-[12px] border-l-white border-b-8 border-b-transparent ml-1" />
            </div>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="p-3 flex items-center justify-between border-t border-gray-50">
        <div className="flex items-center gap-4">
          <button onClick={handleLike} className="flex items-center gap-1.5 group">
            <motion.div whileTap={{ scale: 0.8 }}>
              <Heart size={20} className={cn("transition-colors", isLiked ? "text-[#FF6B6B] fill-[#FF6B6B]" : "text-gray-500 group-hover:text-gray-700")} />
            </motion.div>
            <span className={cn("text-sm font-medium", isLiked ? "text-[#FF6B6B]" : "text-gray-500")}>{likes}</span>
          </button>
          <button className="flex items-center gap-1.5 text-gray-500 hover:text-gray-700 group">
            <MessageCircle size={20} className="group-hover:text-gray-700" />
            <span className="text-sm font-medium">{post.comments}</span>
          </button>
          <button className="flex items-center gap-1.5 text-gray-500 hover:text-gray-700 group">
            <Share2 size={20} className="group-hover:text-gray-700" />
            <span className="text-sm font-medium">{post.shares}</span>
          </button>
        </div>
        {post.businessId && (
          <button 
            onClick={onBusinessClick}
            className="text-xs font-bold text-[#FF6B6B] bg-[#FF6B6B]/10 px-3 py-1.5 rounded-full"
          >
            View Business
          </button>
        )}
      </div>
    </div>
  );
}
