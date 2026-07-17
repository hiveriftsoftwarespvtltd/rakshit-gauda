import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Container from './Container';

const ContactCTA = () => {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background with Theme Colors */}
      <div className="absolute inset-0 bg-[#081226]">
        {/* Subtle Diagonal Lines Pattern */}
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: `repeating-linear-gradient(45deg, #fff, #fff 1px, transparent 1px, transparent 20px)`,
          }}
        />
        {/* Radial Depth Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(14,42,94,0.3)_0%,transparent_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/20" />
      </div>

      <Container className="relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <span className="text-primary font-black uppercase text-xs tracking-[0.2em] mb-6 block">
            Get In Touch
          </span>

          <h2 className="text-4xl md:text-6xl font-black text-white mb-8 leading-tight">
            Ready to Transform <br />
            <span className="text-white/90">Your Financial Future?</span>
          </h2>

          <p className="text-slate-300 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
            Let's have a conversation about where your business is today and where you want it to be tomorrow. Our first consultation is complimentary.
          </p>

          <div className="flex justify-center">
            <Link
              to="/contact"
              className="group flex items-center gap-3 bg-primary text-white px-12 py-6 rounded-full font-black uppercase text-xs hover:bg-white hover:text-secondary transition-all shadow-xl shadow-primary/20 group"
            >
              Connect With Us
              <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default ContactCTA;
