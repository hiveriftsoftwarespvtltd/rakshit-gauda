import React from 'react';

const Container = ({ children, className = "" }) => {
  return (
    <div className={`max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 ${className}`}>
      {children}
    </div>
  );
};

export default Container;
