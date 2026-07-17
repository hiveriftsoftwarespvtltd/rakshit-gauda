import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Container from '../../components/Container';
import ContactCTA from '../../components/ContactCTA';
import SEO from '../../components/SEO';
import ProcessService from '../../components/services/ProcessService';

const ProcessEngineeringPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <SEO 
        title="Process Engineering Services" 
        description="Transform operational and financial workflows through SOP development and optimization for scalable systems."
      />

      {/* Hero Section */}
      <section className="relative bg-secondary pt-32 pb-20 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=2070" 
            alt="Process Hero" 
            className="w-full h-full object-cover opacity-30" 
          />
          <div className="absolute inset-0 bg-secondary/80 mix-blend-multiply" />
        </div>

        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-primary uppercase text-[10px] font-black mb-4">
              Operational Excellence
            </p>
            <h1 className="text-4xl md:text-6xl font-black mb-6 text-white leading-tight">
              Process <span className="text-primary">Engineering</span>
            </h1>
            
            <nav className="flex items-center gap-3 text-sm font-bold mt-8 uppercase">
              <Link to="/" className="text-slate-400 hover:text-white transition-colors">Home</Link>
              <ChevronRight size={14} className="text-slate-600" />
              <Link to="/services" className="text-slate-400 hover:text-white transition-colors">Services</Link>
              <ChevronRight size={14} className="text-slate-600" />
              <span className="text-white">Process Engineering</span>
            </nav>
          </motion.div>
        </Container>
      </section>

      <ProcessService />
      <ContactCTA />
    </motion.div>
  );
};

export default ProcessEngineeringPage;
