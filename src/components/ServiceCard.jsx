import React from 'react';

const ServiceCard = ({ title, description, icon: Icon, features }) => {
  return (
    <div className="group relative bg-white p-8 rounded-2xl border border-slate-100 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/10 overflow-hidden">
      
      {/* Top Decor: Subtle Icon Background */}
      <div className="mb-6 inline-flex items-center justify-center w-14 h-14 rounded-xl bg-brand-bg text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
        <Icon size={28} />
      </div>

      {/* Content */}
      <h3 className="text-xl font-bold text-secondary mb-3 group-hover:text-primary transition-colors duration-300">
        {title}
      </h3>
      <p className="text-brand-text/70 leading-relaxed mb-6 line-clamp-3">
        {description}
      </p>

      {/* Features List (Optional) */}
      <ul className="space-y-2 mb-4">
        {features?.map((feat, i) => (
          <li key={i} className="flex items-center text-sm font-bold text-brand-text/60">
            <span className="w-1.5 h-1.5 rounded-full bg-accent mr-2"></span>
            {feat}
          </li>
        ))}
      </ul>

      {/* ⚡ The Premium Animated Bottom Line */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
    </div>
  );
};

export default ServiceCard;