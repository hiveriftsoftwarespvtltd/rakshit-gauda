import React from 'react';
import { motion } from 'framer-motion';

const Preloader = () => {
  return (
    <div className="preloader-fixed">
      <div className="relative flex flex-col items-center">
        {/* Stylized Spinner */}
        <div className="preloader-ring"></div>
        
        {/* Animated Brand Text */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-8 text-center"
        >
          <div className="font-heading text-white text-2xl font-black  ">
            Rakshit <span className="text-primary ">Gowda.</span>
          </div>
          <div className="text-slate-400 text-[9px] uppercase  font-bold mt-2">
            Strategic Professional Services
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Preloader;
