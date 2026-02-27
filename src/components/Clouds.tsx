import React from 'react';
import { motion } from 'motion/react';

const Clouds = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {[1, 2, 3, 4].map((i) => (
        <motion.div
          key={i}
          initial={{ x: -200, y: 50 + i * 100 }}
          animate={{ x: '110vw' }}
          transition={{
            duration: 30 + i * 10,
            repeat: Infinity,
            ease: 'linear',
            delay: i * 5
          }}
          className="absolute opacity-40"
        >
          <div className="relative">
            <div className="w-24 h-12 bg-white rounded-full" />
            <div className="absolute -top-6 left-4 w-12 h-12 bg-white rounded-full" />
            <div className="absolute -top-4 left-10 w-16 h-16 bg-white rounded-full" />
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default Clouds;
