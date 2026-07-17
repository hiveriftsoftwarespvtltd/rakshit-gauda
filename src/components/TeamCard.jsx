import React from 'react';
import { motion } from 'framer-motion';
import { Link2, Mail, ArrowUpRight } from 'lucide-react';

const TeamCard = ({ name, role, experience, description, image, linkedin, email }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-[2rem] overflow-hidden shadow-2xl shadow-slate-200/50 border border-slate-100 group relative"
    >
      <div className="relative lg:h-[480px] h-[350px] overflow-hidden">
        {/* Background Image */}
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
        />
        
        {/* Modern Glass Overlay (Desktop Only) */}
        <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500 hidden lg:block" />
        
        {/* Mobile Gradient Overlay (Subtle) */}
        <div className="absolute inset-0 bg-gradient-to-t from-secondary/40 to-transparent lg:hidden" />

        {/* Floating Social Bar */}
        <div className="absolute top-6 right-6 flex flex-col gap-3 translate-x-12 opacity-0 lg:group-hover:translate-x-0 lg:group-hover:opacity-100 transition-all duration-500 delay-100 hidden lg:flex">
          <a href={linkedin || "#"} className="w-11 h-11 bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center rounded-xl hover:bg-primary hover:border-primary transition-all duration-300">
            <Link2 size={20} className="text-white" />
          </a>
          <a href={`mailto:${email || "info@example.com"}`} className="w-11 h-11 bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center rounded-xl hover:bg-primary hover:border-primary transition-all duration-300">
            <Mail size={20} className="text-white" />
          </a>
        </div>

        {/* Info Overlay (Desktop / Hidden on Mobile) */}
        <div className="absolute bottom-0 left-0 w-full p-8 text-white hidden lg:block">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            className="flex items-end justify-between"
          >
            <div>
              <span className="inline-block px-3 py-1 bg-primary text-[10px] font-bold uppercase rounded-full mb-3">
                {role}
              </span>
              <h3 className="text-3xl font-black mb-1 ">{name}</h3>
              <p className="text-slate-300 text-sm font-medium ">{experience}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-full p-3 border border-white/20 group-hover:bg-primary transition-colors">
              <ArrowUpRight size={24} className="text-white" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Mobile Info + Description Content */}
      <div className="p-8 bg-white">
        {/* Mobile Header (Visible only on Mobile) */}
        <div className="lg:hidden mb-6">
           <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold uppercase rounded-full mb-3">
              {role}
            </span>
            <h3 className="text-3xl font-black text-secondary mb-1 ">{name}</h3>
            <p className="text-slate-400 text-sm font-medium  mb-6">{experience}</p>
            <div className="flex gap-4">
               <a href={linkedin || "#"} className="flex items-center gap-2 text-primary font-bold text-xs uppercase border-b-2 border-primary pb-1">LinkedIn <ArrowUpRight size={14}/></a>
               <a href={`mailto:${email}`} className="flex items-center gap-2 text-secondary/60 font-bold text-xs uppercase border-b-2 border-secondary/20 pb-1 hover:text-secondary hover:border-secondary transition-all">Email <Mail size={14}/></a>
            </div>
        </div>

        <p className="text-slate-600 leading-relaxed font-medium">
          {description}
        </p>
      </div>

      {/* Accent bar */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
    </motion.div>
  );
};

export default TeamCard;

