import React from 'react';
import { motion } from 'motion/react';

const Kitty = () => {
  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: [100, 0, 0, 100] }}
      transition={{
        duration: 8,
        repeat: Infinity,
        times: [0, 0.1, 0.9, 1],
        delay: 8
      }}
      className="fixed bottom-0 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
    >
      <div className="relative">
        {/* Ears */}
        <div className="absolute -top-6 left-2 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[20px] border-b-pink-200" />
        <div className="absolute -top-6 right-2 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[20px] border-b-pink-200" />
        {/* Head */}
        <div className="w-20 h-16 bg-white rounded-t-3xl border-2 border-pink-100 flex items-center justify-center gap-4 pt-4">
          <div className="w-1.5 h-1.5 bg-stone-800 rounded-full" />
          <div className="w-1.5 h-1.5 bg-stone-800 rounded-full" />
        </div>
        {/* Whiskers */}
        <div className="absolute top-10 left-0 w-4 h-0.5 bg-pink-200" />
        <div className="absolute top-12 left-0 w-4 h-0.5 bg-pink-200" />
        <div className="absolute top-10 right-0 w-4 h-0.5 bg-pink-200" />
        <div className="absolute top-12 right-0 w-4 h-0.5 bg-pink-200" />
        {/* Nose */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-2 h-1.5 bg-pink-300 rounded-full" />
      </div>
    </motion.div>
  );
};

export default Kitty;
