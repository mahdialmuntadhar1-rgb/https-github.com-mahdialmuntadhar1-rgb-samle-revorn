import React from 'react';
import { useNavigation } from '../context/NavigationContext';
import { Settings, Edit3, Grid, Bookmark, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

export function ProfileScreen() {
  const { push } = useNavigation();

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 bg-[#F7F7F7] z-30 flex flex-col"
    >
      <div className="bg-white pt-safe px-4 pb-6 shadow-sm border-b border-gray-100 shrink-0">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-xl font-bold text-gray-900">Profile</h1>
          <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-full">
            <Settings size={24} />
          </button>
        </div>

        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-full bg-gray-200 border-2 border-white shadow-md overflow-hidden shrink-0">
            <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150" className="w-full h-full object-cover" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-gray-900">Mahdi Al-Muntadhar</h2>
            <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
              <MapPin size={14} /> Baghdad, Iraq
            </p>
            <div className="flex gap-4 mt-3">
              <div><span className="font-bold text-gray-900">124</span> <span className="text-xs text-gray-500">Posts</span></div>
              <div><span className="font-bold text-gray-900">1.2k</span> <span className="text-xs text-gray-500">Followers</span></div>
              <div><span className="font-bold text-gray-900">340</span> <span className="text-xs text-gray-500">Following</span></div>
            </div>
          </div>
        </div>

        <div className="flex gap-2 mt-6">
          <button className="flex-1 bg-[#FF6B6B] text-white py-2 rounded-xl font-bold text-sm shadow-sm">
            Edit Profile
          </button>
          <button className="flex-1 bg-gray-100 text-gray-800 py-2 rounded-xl font-bold text-sm shadow-sm">
            Share Profile
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="flex bg-white border-b border-gray-100 sticky top-0 z-10">
          <button className="flex-1 py-3 flex justify-center border-b-2 border-[#FF6B6B] text-[#FF6B6B]">
            <Grid size={20} />
          </button>
          <button className="flex-1 py-3 flex justify-center text-gray-400">
            <Bookmark size={20} />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-1 p-1">
          {[1,2,3,4,5,6,7,8,9].map(i => (
            <div key={i} className="aspect-square bg-gray-200">
              <img src={`https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=300&sig=${i}`} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
