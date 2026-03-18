import React from 'react';
import { useNavigation } from '../context/NavigationContext';
import { Search, MapPin, Star } from 'lucide-react';
import { MOCK_BUSINESSES, CATEGORIES } from '../constants';
import { motion } from 'framer-motion';

export function SearchScreen() {
  const { push } = useNavigation();

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 bg-[#F7F7F7] z-30 flex flex-col"
    >
      <div className="bg-white pt-safe px-4 pb-3 shadow-sm border-b border-gray-100 shrink-0">
        <h1 className="text-xl font-bold text-gray-900 mb-3">Search</h1>
        <div className="relative">
          <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search for businesses, places, or people..." 
            className="w-full bg-gray-100 rounded-xl py-3 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-[#FF6B6B]/20 transition-all"
            autoFocus
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Recent Searches */}
        <div>
          <h3 className="text-sm font-bold text-gray-900 mb-3">Recent Searches</h3>
          <div className="flex flex-wrap gap-2">
            {['Cafes in Baghdad', 'Gyms near me', 'Erbil Mall', 'Dentist'].map(term => (
              <span key={term} className="bg-white border border-gray-200 px-3 py-1.5 rounded-full text-sm text-gray-600 shadow-sm">
                {term}
              </span>
            ))}
          </div>
        </div>

        {/* Popular Categories */}
        <div>
          <h3 className="text-sm font-bold text-gray-900 mb-3">Popular Categories</h3>
          <div className="grid grid-cols-4 gap-3">
            {CATEGORIES.slice(0, 8).map(cat => (
              <div key={cat.id} className="flex flex-col items-center gap-1.5">
                <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center text-[#FF6B6B]">
                  {/* Icon placeholder */}
                  <div className="w-6 h-6 bg-[#FF6B6B]/20 rounded-md" />
                </div>
                <span className="text-[10px] font-medium text-gray-600 text-center">{cat.nameEn}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Suggested Places */}
        <div>
          <h3 className="text-sm font-bold text-gray-900 mb-3">Suggested Places</h3>
          <div className="space-y-3">
            {MOCK_BUSINESSES.slice(0, 3).map(business => (
              <button 
                key={business.id}
                onClick={() => push('BusinessDetail', { businessId: business.id })}
                className="w-full bg-white p-3 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-3 text-left"
              >
                <img src={business.imageUrl} className="w-16 h-16 rounded-xl object-cover" />
                <div className="flex-1">
                  <h4 className="font-bold text-sm text-gray-900">{business.name}</h4>
                  <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                    <MapPin size={12} /> {business.address}
                  </p>
                  <div className="flex items-center gap-1 mt-1">
                    <Star size={10} className="text-yellow-400 fill-yellow-400" />
                    <span className="text-xs font-bold text-gray-700">{business.rating}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
