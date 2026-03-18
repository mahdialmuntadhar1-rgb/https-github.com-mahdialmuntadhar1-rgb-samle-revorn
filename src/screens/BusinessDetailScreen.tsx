import React, { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { MOCK_BUSINESSES, MOCK_POSTS } from '../constants';
import { ChevronLeft, MapPin, Star, Phone, Globe, Clock, Heart, Share2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

export function BusinessDetailScreen({ businessId }: { businessId: string }) {
  const { pop } = useNavigation();
  const business = MOCK_BUSINESSES.find(b => b.id === businessId) || MOCK_BUSINESSES[0];
  const businessPosts = MOCK_POSTS.filter(p => p.businessId === businessId);
  
  const [activeTab, setActiveTab] = useState<'about' | 'posts' | 'photos' | 'reviews'>('about');
  const [isLiked, setIsLiked] = useState(false);

  return (
    <motion.div 
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="absolute inset-0 bg-[#F7F7F7] z-50 flex flex-col overflow-hidden"
    >
      {/* Header Image & Nav */}
      <div className="relative h-64 shrink-0">
        <img src={business.imageUrl} alt={business.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/40" />
        
        <div className="absolute top-0 left-0 right-0 p-4 pt-safe flex justify-between items-center z-10">
          <button onClick={pop} className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white">
            <ChevronLeft size={24} />
          </button>
          <div className="flex gap-2">
            <button className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white">
              <Share2 size={20} />
            </button>
            <button onClick={() => setIsLiked(!isLiked)} className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white">
              <Heart size={20} className={cn(isLiked ? "fill-[#FF6B6B] text-[#FF6B6B]" : "")} />
            </button>
          </div>
        </div>

        <div className="absolute bottom-4 left-4 right-4 z-10">
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-[#FF6B6B] text-white text-[10px] font-bold px-2 py-0.5 rounded-sm uppercase tracking-wider">
              {business.categoryId}
            </span>
            <div className="flex items-center gap-1 bg-white/20 backdrop-blur-md px-2 py-0.5 rounded-sm">
              <Star size={12} className="text-yellow-400 fill-yellow-400" />
              <span className="text-white text-xs font-bold">{business.rating}</span>
            </div>
          </div>
          <h1 className="text-white text-3xl font-bold leading-tight">{business.name}</h1>
          <p className="text-white/80 text-sm flex items-center gap-1 mt-1">
            <MapPin size={14} />
            {business.address}
          </p>
        </div>
      </div>

      {/* Inner Tabs */}
      <div className="bg-white border-b border-gray-100 shrink-0">
        <div className="flex">
          {['about', 'posts', 'photos', 'reviews'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={cn(
                "flex-1 py-4 text-sm font-bold capitalize relative transition-colors",
                activeTab === tab ? "text-[#FF6B6B]" : "text-gray-500"
              )}
            >
              {tab}
              {activeTab === tab && (
                <motion.div layoutId="b-tab-indicator" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FF6B6B]" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'about' && (
          <div className="space-y-6">
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-2">About</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{business.description} We offer the best services in town with a focus on quality and customer satisfaction. Visit us today to experience it yourself.</p>
            </div>

            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 space-y-4">
              <h3 className="font-bold text-gray-900">Contact & Info</h3>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 shrink-0">
                  <Phone size={16} />
                </div>
                <span>+964 770 123 4567</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 shrink-0">
                  <Globe size={16} />
                </div>
                <span className="text-blue-500">www.{business.name.toLowerCase().replace(/\s+/g, '')}.iq</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 shrink-0">
                  <Clock size={16} />
                </div>
                <div>
                  <span className="text-green-500 font-medium">Open Now</span>
                  <span className="text-gray-400 ml-1">• Closes at 11:00 PM</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-3">Location</h3>
              <div className="w-full h-40 bg-gray-200 rounded-xl overflow-hidden relative">
                {/* Mock Map */}
                <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover opacity-50" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-10 h-10 bg-[#FF6B6B]/20 rounded-full flex items-center justify-center">
                    <MapPin size={24} className="text-[#FF6B6B] fill-[#FF6B6B]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'posts' && (
          <div className="space-y-4">
            {businessPosts.length > 0 ? (
              businessPosts.map(post => (
                <div key={post.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                  <div className="flex items-center gap-2 mb-3">
                    <img src={post.authorImage} className="w-8 h-8 rounded-full" />
                    <div>
                      <h4 className="font-bold text-sm">{post.authorName}</h4>
                      <p className="text-xs text-gray-500">{post.timestamp}</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-800 mb-3">{post.content}</p>
                  {post.imageUrl && <img src={post.imageUrl} className="w-full h-48 object-cover rounded-xl" />}
                </div>
              ))
            ) : (
              <div className="text-center py-10 text-gray-500">No posts yet.</div>
            )}
          </div>
        )}

        {activeTab === 'photos' && (
          <div className="grid grid-cols-3 gap-2">
            {[1,2,3,4,5,6].map(i => (
              <div key={i} className="aspect-square bg-gray-200 rounded-lg overflow-hidden">
                <img src={`https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=300&sig=${i}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="space-y-4">
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
              <div className="text-center">
                <div className="text-4xl font-bold text-gray-900">{business.rating}</div>
                <div className="flex text-yellow-400 my-1">
                  <Star size={12} className="fill-yellow-400" /><Star size={12} className="fill-yellow-400" /><Star size={12} className="fill-yellow-400" /><Star size={12} className="fill-yellow-400" /><Star size={12} className="fill-yellow-400" />
                </div>
                <div className="text-xs text-gray-500">128 reviews</div>
              </div>
              <div className="flex-1 space-y-1">
                {[5,4,3,2,1].map(star => (
                  <div key={star} className="flex items-center gap-2 text-xs">
                    <span className="w-2">{star}</span>
                    <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-yellow-400" style={{ width: `${star === 5 ? 70 : star === 4 ? 20 : 5}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Mock Review */}
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 bg-gray-200 rounded-full" />
                <div>
                  <h4 className="font-bold text-sm">Ali Hassan</h4>
                  <div className="flex text-yellow-400"><Star size={10} className="fill-yellow-400" /><Star size={10} className="fill-yellow-400" /><Star size={10} className="fill-yellow-400" /><Star size={10} className="fill-yellow-400" /><Star size={10} className="fill-yellow-400" /></div>
                </div>
                <span className="ml-auto text-xs text-gray-400">2 days ago</span>
              </div>
              <p className="text-sm text-gray-600">Amazing place! The atmosphere is great and the service is excellent. Highly recommended.</p>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
