import React from 'react';
import { useNavigation } from '../context/NavigationContext';
import { GOVERNORATES } from '../constants';
import { ChevronLeft, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

export function CitySelectScreen() {
  const { pop } = useNavigation();

  return (
    <motion.div 
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="absolute inset-0 bg-white z-50 flex flex-col"
    >
      <div className="pt-safe px-4 pb-3 shadow-sm border-b border-gray-100 flex items-center gap-3">
        <button onClick={pop} className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-full">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-bold text-gray-900">Select City</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="grid grid-cols-1 gap-2">
          {GOVERNORATES.map(city => (
            <button 
              key={city.id}
              onClick={pop} // In a real app, this would also update global state
              className="flex items-center justify-between p-4 rounded-2xl border border-gray-100 hover:border-[#FF6B6B] hover:bg-[#FF6B6B]/5 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
                  <MapPin size={20} />
                </div>
                <span className="font-bold text-gray-900">{city.nameEn}</span>
              </div>
              <span className="text-sm font-medium text-gray-400">{city.nameKey}</span>
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
