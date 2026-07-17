import React from 'react';
import { motion } from 'framer-motion';

const SectionHeading = ({ title, subtitle, centered = false }) => {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-col gap-2"
      >
        {subtitle && (
          <span className="text-[#f4761c]  font-bold uppercase text-xs mb-2">
            {subtitle}
          </span>
        )}
        <h2 className="text-4xl md:text-6xl font-black text-secondary leading-tight ">
          {title.split(' ').slice(0, -1).join(' ')}{' '}
          <span className="text-primary ">{title.split(' ').slice(-1)}</span>
        </h2>
        <div className={`h-1.5 w-24 bg-primary mt-6 rounded-full ${centered ? 'mx-auto' : ''}`}></div>
      </motion.div>
    </div>
  );
};

export default SectionHeading;
