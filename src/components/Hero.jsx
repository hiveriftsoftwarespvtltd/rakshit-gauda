import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const slides = [
  {
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2070",
    title: "Where Numbers Meet Strategic Vision",
    subtitle: "Professional Excellence",
    description: "Rakshit Gowda & Associates is a full-service CA firm dedicated to empowering businesses with precision, integrity, and forward-thinking financial guidance — from compliance to growth.",
    tagline: "Constancy To Purpose",
    ctaPrimary: "Explore Services",
    ctaSecondary: "Book a Consultation",
    link: "/services"
  },
  {
    image: "https://i.pinimg.com/736x/b1/ce/90/b1ce90d15dd307614438b323e6923d1d.jpg",
    title: "Audit & Assurance",
    subtitle: "Precision & Insight",
    description: "Our Independent auditing services enhance financial credibility. We provide thorough statutory, internal, and management audits tailored to your specific industry requirements.",
    tagline: "Statutory, Internal & GST Audits",
    ctaPrimary: "Explore Audit",
    ctaSecondary: "Connect",
    link: "/services#audit"
  },
  {
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=2072",
    title: "Taxation Advisory",
    subtitle: "Strategic Compliance",
    description: "Navigate the complexities of Indian taxation with precision. From TDS/TCS to GST and Corporate Tax, we ensure your business stays compliant and optimized.",
    tagline: "Professional GST & Income Tax Advisory",
    ctaPrimary: "Explore Tax",
    ctaSecondary: "Consult",
    link: "/services#taxation"
  },
  {
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=2071",
    title: "Financial Advisory",
    subtitle: "Dynamic growth",
    description: "Transform your financial data into a strategic asset. Our Virtual CFO and reporting services provide the clarity needed for scaling your business effectively.",
    tagline: "Virtual CFO & Strategic Planning",
    ctaPrimary: "Explore Advisory",
    ctaSecondary: "Growth Plan",
    link: "/services#financial"
  },
  {
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=2070",
    title: "Process Engineering",
    subtitle: "Systems & Success",
    description: "Shift from person-driven to system-driven operations. We design robust SOPs and accountability frameworks that run your business like clockwork.",
    tagline: "SOPs, Internal Controls & Efficiency",
    ctaPrimary: "Explore Process",
    ctaSecondary: "Optimize",
    link: "/services#process"
  },
  {
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=2070",
    title: "Startup Advisory",
    subtitle: "Scale-Ready Startups",
    description: "End-to-end support for entrepreneurial growth. From entity registration to funding compliance and legal structuring for the modern startup ecosystem.",
    tagline: "Registration, Compliance & Funding Support",
    ctaPrimary: "Explore Startup",
    ctaSecondary: "Launch Now",
    link: "/services#startup"
  }
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrent(current === slides.length - 1 ? 0 : current + 1);
  const prevSlide = () => setCurrent(current === 0 ? slides.length - 1 : current - 1);

  return (
    <section className="relative w-full min-h-[550px] md:min-h-[85vh] overflow-hidden flex items-center">

      {/* ===== Background Slides ===== */}
      <div className="absolute inset-0 overflow-hidden">
        <AnimatePresence mode="wait">
          {slides.map((slide, i) => (
            i === current && (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1 }}
                className="absolute inset-0"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${slide.image})` }}
                >
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-secondary/70 mix-blend-multiply"></div>
                  <div className="absolute inset-0 bg-gradient-to-r from-secondary/90 via-secondary/40 to-transparent"></div>
                </div>
              </motion.div>
            )
          ))}
        </AnimatePresence>
      </div>

      {/* ===== Decorative Glow (Optional - matches reference style) ===== */}
      <div className="absolute -top-40 -left-40 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-primary/10 blur-[100px] md:blur-[120px] rounded-full z-10" />
      <div className="absolute bottom-0 right-0 w-[250px] md:w-[400px] h-[250px] md:h-[400px] bg-accent/10 blur-[100px] md:blur-[120px] rounded-full z-10" />

      {/* ===== Content ===== */}
      <div className="relative z-20 w-full pt-40 pb-16 md:pt-48 md:pb-24">
        <div className="mx-auto px-4 max-w-[1600px]">
          <div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.6 }}
              >
                {/* Tagline / Label */}
                <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-md px-3 md:px-4 py-1 md:py-1.5 rounded-full text-[10px] md:text-xs  text-primary font-bold uppercase mb-4 md:mb-6">
                  {current === 0 ? "Established 2016" : "Professional Excellence"}
                </span>

                {/* Title */}
                <h1 className="font-heading font-black text-white text-3xl sm:text-4xl md:text-5xl lg:text-[64px] mb-6 md:mb-10">
                  {slides[current].title.includes('&') ? (
                    <>
                      {slides[current].title.split('&')[0]}
                      <span className="text-primary">&</span>
                      {slides[current].title.split('&')[1]}
                    </>
                  ) : slides[current].title}
                </h1>

                {/* Subtitle / Badge */}
                {/* <div className="mb-6 md:mb-10">
                  <p className="inline-block bg-[#f4761c]/10 border border-[#f4761c]/30 px-3 md:px-4 py-1.5 md:py-2 rounded-lg text-[#f4761c] text-xs sm:text-sm md:text-base font-semibold">
                    {slides[current].subtitle}
                  </p>
                </div> */}

                {/* Description */}
                <p className="text-gray-200 text-base md:text-xl max-w-2xl leading-relaxed mb-8 md:mb-12 line-clamp-3 md:line-clamp-none font-medium opacity-90">
                  {slides[current].description}
                </p>

                {/* Tagline */}
                <p className="text-gray-300 text-base md:text-xl mb-8 md:mb-12 border-l-4 border-primary pl-6 py-2  font-medium">
                  "{slides[current].tagline}"
                </p>

                {/* Buttons */}
                <div className="flex flex-row items-center gap-2 sm:gap-4 mb-8 md:mb-10">
                  <Link
                    to={slides[current].link}
                    className="flex-1 sm:flex-none bg-primary text-white px-3 sm:px-6 py-2.5 sm:py-3.5 rounded-full font-bold flex items-center justify-center gap-1.5 sm:gap-2 hover:scale-[1.04] transition text-[11px] sm:text-base whitespace-nowrap group"
                  >
                    {slides[current].ctaPrimary}
                    <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>

                  <Link
                    to="/contact"
                    className="flex-1 sm:flex-none border border-white/40 text-white px-3 sm:px-6 py-2.5 sm:py-3.5 rounded-full hover:bg-white hover:text-secondary transition font-bold text-center text-[11px] sm:text-base whitespace-nowrap"
                  >
                    {slides[current].ctaSecondary}
                  </Link>
                </div>

                {/* Stats Section - Matching reference style */}
                {/* <div className="">
                  <div className="text-center md:text-left">
                    <p className="text-primary text-lg md:text-2xl font-black">15+</p>
                    <p className="text-gray-300 text-[9px] md:text-xs uppercase ">Years Exp.</p>
                  </div>
                  <div className="hidden md:block w-px h-8 bg-white/20"></div>
                  <div className="text-center md:text-left border-l border-white/10 md:border-none pl-2 md:pl-0">
                    <p className="text-primary text-lg md:text-2xl font-black">500+</p>
                    <p className="text-gray-300 text-[9px] md:text-xs uppercase ">Clients</p>
                  </div>
                  <div className="hidden md:block w-px h-8 bg-white/20"></div>
                  <div className="text-center md:text-left border-l border-white/10 md:border-none pl-2 md:pl-0">
                    <p className="text-primary text-lg md:text-2xl font-black">5</p>
                    <p className="text-gray-300 text-[9px] md:text-xs uppercase ">Services</p>
                  </div>
                </div> */}

              </motion.div>
            </AnimatePresence>

          </div>
        </div>
      </div>

      {/* ===== Arrow Navigation ===== */}
      <div className="absolute bottom-6 md:inset-y-0 left-0 right-0 flex items-center justify-between px-4 md:px-6 z-30 pointer-events-none">
        <button
          onClick={prevSlide}
          className="w-10 h-10 md:w-12 md:h-12 bg-white/20 border border-white/30 text-white flex items-center justify-center rounded-full hover:bg-primary hover:border-primary transition pointer-events-auto"
        >
          <ChevronLeft size={20} className="md:w-6 md:h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="w-10 h-10 md:w-12 md:h-12 bg-white/20 border border-white/30 text-white flex items-center justify-center rounded-full hover:bg-primary hover:border-primary transition pointer-events-auto"
        >
          <ChevronRight size={20} className="md:w-6 md:h-6" />
        </button>
      </div>

      {/* ===== Dots / Slide Indicators ===== */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-30 md:bottom-8">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`w-3 h-3 rounded-full transition-all duration-[5000ms] ${current === idx ? "bg-primary scale-125 shadow-[0_0_10px_rgba(31,162,200,0.5)]" : "bg-white/40"
              }`}
          />
        ))}
      </div>    </section>
  );
};

export default Hero;