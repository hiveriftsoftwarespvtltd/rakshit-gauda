import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Container from './Container';
import logo from '../assets/logo.jpeg';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleScroll();
    handleResize();

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Force solid style if scrolled, OR not on home, OR on mobile
  const activeStyle = scrolled || !isHome || isMobile;

  const [isServicesOpen, setIsServicesOpen] = useState(false);

  const services = [
    { name: "Audit & Assurance", path: "/services/audit" },
    { name: "Taxation Advisory", path: "/services/taxation" },
    { name: "Financial Advisory", path: "/services/financial-advisory" },
    { name: "Virtual CFO", path: "/services/virtual-cfo" },
    { name: "MSME Funding", path: "/services/msme-funding" },
    { name: "Process Engineering", path: "/services/process-engineering" },
    { name: "Startup Advisory", path: "/services/startup-advisory" },
  ];

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services', hasDropdown: true },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 ${activeStyle
          ? 'bg-white shadow-xl py-2'
          : 'bg-transparent py-6'
        }`}
    >
      <Container>
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-4 group">
            <div className={`relative transition-all duration-500 ${activeStyle ? 'w-14 h-14' : 'w-24 h-24'}`}>
              <img
                src={logo}
                alt="Rakshit Gowda logo"
                className={`w-full h-full object-contain rounded-full border-2 transition-all shadow-lg bg-white p-0.5 ${activeStyle ? 'border-primary/30' : 'border-white/30'
                  }`}
              />
            </div>
            <div className="flex flex-col">
              <span className={`text-xl md:text-3xl font-bold leading-tight transition-colors duration-300 ${activeStyle ? 'text-secondary' : 'text-white'}`}>
                Rakshit Gowda & Associates
              </span>
              <span className={`text-[9px]  md:text-2xl uppercase text-[#f4761c] font-bold mt-1 ${activeStyle ? 'text-primary' : 'text-primary'}`}>
                Chartered Accountants
              </span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <div
                key={link.name}
                className="relative group"
                onMouseEnter={() => link.hasDropdown && setIsServicesOpen(true)}
                onMouseLeave={() => link.hasDropdown && setIsServicesOpen(false)}
              >
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    `flex items-center gap-1 text-sm font-bold uppercase  transition-all hover:text-primary relative py-4 ${isActive
                      ? 'text-primary border-b-2 border-primary'
                      : activeStyle ? 'text-secondary' : 'text-white'
                    }`
                  }
                >
                  {link.name}
                  {link.hasDropdown && (
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`}
                    />
                  )}
                </NavLink>

                {link.hasDropdown && (
                  <AnimatePresence>
                    {isServicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute top-full left-0 w-64 bg-white shadow-2xl rounded-xl py-4 mt-2 border border-slate-100 overflow-hidden"
                      >
                        {services.map((service) => (
                          <NavLink
                            key={service.name}
                            to={service.path}
                            className={({ isActive }) =>
                              `block px-6 py-3 text-sm font-semibold transition-all ${isActive
                                ? 'text-primary bg-brand-bg'
                                : 'text-secondary hover:bg-brand-bg hover:text-primary'
                              }`
                            }
                            onClick={() => setIsServicesOpen(false)}
                          >
                            {service.name}
                          </NavLink>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`${activeStyle ? 'text-secondary' : 'text-white'} transition-colors duration-300`}
            >
              {isOpen ? <X size={32} /> : <Menu size={32} />}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white shadow-xl overflow-hidden"
          >
            <div className="flex flex-col p-4 space-y-4">
              {navLinks.map((link) => (
                <div key={link.name}>
                  <div
                    className="flex justify-between items-center"
                    onClick={() => link.hasDropdown && setIsServicesOpen(!isServicesOpen)}
                  >
                    <NavLink
                      to={link.path}
                      onClick={() => setIsOpen(false)}
                      className={({ isActive }) =>
                        `flex-1 text-lg font-semibold uppercase  p-2 border-l-4 transition-all ${isActive
                          ? 'text-primary border-primary bg-brand-bg'
                          : 'text-secondary border-transparent'
                        }`
                      }
                    >
                      {link.name}
                    </NavLink>
                    {link.hasDropdown && (
                      <span className="p-4 text-secondary">{isServicesOpen ? '−' : '+'}</span>
                    )}
                  </div>

                  {link.hasDropdown && isServicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="bg-slate-50"
                    >
                      {services.map((service) => (
                        <NavLink
                          key={service.name}
                          to={service.path}
                          onClick={() => {
                            setIsOpen(false);
                            setIsServicesOpen(false);
                          }}
                          className={({ isActive }) =>
                            `block py-3 pr-4 pl-2 border-l-4 transition-all text-sm font-medium ${isActive
                              ? 'text-primary border-primary bg-brand-bg'
                              : 'text-secondary border-transparent hover:text-primary hover:bg-brand-bg'
                            }`
                          }
                        >
                          {service.name}
                        </NavLink>
                      ))}
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
