import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Container from '../../components/Container';
import ContactCTA from '../../components/ContactCTA';
import SEO from '../../components/SEO';
import FinancialService from '../../components/services/FinancialService';

const FinancialAdvisoryPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <SEO 
        title="Financial Advisory Services" 
        description="Strategic financial counsel to help you make informed, high-impact decisions. Business Valuation, M&A, and Financial Modelling."
      />

      {/* Hero Section */}
      <section className="relative bg-secondary pt-32 pb-20 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2070" 
            alt="Financial Hero" 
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
              Strategic Advisory
            </p>
            <h1 className="text-4xl md:text-6xl font-black mb-6 text-white leading-tight">
              Financial <span className="text-primary">Advisory</span>
            </h1>
            
            <nav className="flex items-center gap-3 text-sm font-bold mt-8 uppercase">
              <Link to="/" className="text-slate-400 hover:text-white transition-colors">Home</Link>
              <ChevronRight size={14} className="text-slate-600" />
              <Link to="/services" className="text-slate-400 hover:text-white transition-colors">Services</Link>
              <ChevronRight size={14} className="text-slate-600" />
              <span className="text-white">Financial Advisory</span>
            </nav>
          </motion.div>
        </Container>
      </section>

      <FinancialService />
      <ContactCTA />
    </motion.div>
  );
};

export default FinancialAdvisoryPage;
