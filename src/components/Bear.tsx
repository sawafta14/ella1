import React from 'react';
import { motion } from 'motion/react';

const Bear = () => {
  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: [100, 0, 0, 100] }}
      transition={{
        duration: 7,
        repeat: Infinity,
        times: [0, 0.15, 0.85, 1],
        delay: 5
      }}
      className="fixed bottom-0 right-10 z-50 pointer-events-none"
    >
      <div className="relative">
        {/* Ears */}
        <div className="absolute -top-4 left-1 w-6 h-6 bg-[#d2b48c] rounded-full border-2 border-[#bc8f8f]" />
        <div className="absolute -top-4 right-1 w-6 h-6 bg-[#d2b48c] rounded-full border-2 border-[#bc8f8f]" />
        {/* Head */}
        <div className="w-20 h-16 bg-[#e6ccb2] rounded-t-full border-2 border-[#bc8f8f] flex items-center justify-center gap-4 pt-4">
          <div className="w-2 h-2 bg-stone-800 rounded-full" />
          <div className="w-2 h-2 bg-stone-800 rounded-full" />
        </div>
        {/* Muzzle */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-8 h-6 bg-white rounded-full flex items-center justify-center">
          <div className="w-2 h-1.5 bg-stone-800 rounded-full" />
        </div>
      </div>
    </motion.div>
  );
};

export default Bear;
