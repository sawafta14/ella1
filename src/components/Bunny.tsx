import React from 'react';
import { motion } from 'motion/react';

const Bunny = () => {
  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: [100, 0, 0, 100] }}
      transition={{
        duration: 6,
        repeat: Infinity,
        times: [0, 0.1, 0.9, 1],
        delay: 2
      }}
      className="fixed bottom-0 left-10 z-50 pointer-events-none"
    >
      <div className="relative">
        {/* Ears */}
        <div className="absolute -top-12 left-2 w-4 h-12 bg-pink-100 rounded-full border-2 border-pink-200" />
        <div className="absolute -top-12 right-2 w-4 h-12 bg-pink-100 rounded-full border-2 border-pink-200" />
        {/* Head */}
        <div className="w-20 h-16 bg-white rounded-t-full border-2 border-pink-100 flex items-center justify-center gap-4 pt-4">
          <div className="w-1.5 h-1.5 bg-pink-800 rounded-full" />
          <div className="w-1.5 h-1.5 bg-pink-800 rounded-full" />
        </div>
        {/* Nose */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-2 h-1 bg-pink-300 rounded-full" />
      </div>
    </motion.div>
  );
};

export default Bunny;
