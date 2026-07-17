import { Mail, Phone, MapPin, Globe } from 'lucide-react';
import Container from './Container';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.jpeg';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-white pt-16 pb-8">
      <Container>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-4 group">
              <img
                src={logo}
                alt="Rakshit Gowda logo"
                className="w-20 h-20 object-contain rounded-full border-2 border-primary/20 bg-white p-1 group-hover:border-primary/50 transition-all shadow-xl"
              />
              <div className="flex flex-col">
                <span className="text-xl md:text-2xl  font-bold leading-tight">
                  Rakshit Gowda & Associates
                </span>
                <span className="text-[10px] md:text-xl uppercase text-primary">
                  Chartered Accountants
                </span>
              </div>
            </Link>
            <p className="text-white  max-w-xl text-md md:text-xl">
              A full-service CA firm committed to empowering businesses through
              expert audit, tax, advisory, and financial services  guided by the
              3S Process Model of Service, Satisfaction, and Success.
            </p>             <div className="flex items-center space-x-4 pt-4">
              <a
                href="https://www.linkedin.com/in/rakshitgowda/"
                target="_blank"
                rel="noopener noreferrer"
                className="transform transition-transform hover:scale-110 duration-300"
                title="Follow Rakshit Gowda on LinkedIn"
              >
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png"
                  alt="LinkedIn"
                  className="w-10 h-10 object-contain shadow-lg rounded-md"
                />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg md:text-2xl font-bold mb-6 relative inline-block text-white">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-primary"></span>
            </h4>
            <ul className="space-y-4 text-md md:text-xl">
              <li><Link to="/" className="text-white hover:text-primary transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-white hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="/services" className="text-white hover:text-primary transition-colors">Services</Link></li>
              <li><Link to="/team" className="text-white hover:text-primary transition-colors">Our Team</Link></li>
              <li><Link to="/contact" className="text-white hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6 relative inline-block text-white md:text-2xl ">
              Services
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-primary"></span>
            </h4>
            <ul className="space-y-4 text-md md:text-xl">
              <li><Link to="/services/audit" className="text-white hover:text-primary transition-colors">Audit & Assurance</Link></li>
              <li><Link to="/services/taxation" className="text-white hover:text-primary transition-colors">Taxation Advisory</Link></li>
              <li><Link to="/services/financial-advisory" className="text-white hover:text-primary transition-colors">Financial Advisory</Link></li>
              <li><Link to="/services/virtual-cfo" className="text-white hover:text-primary transition-colors">Virtual CFO</Link></li>
              <li><Link to="/services/msme-funding" className="text-white hover:text-primary transition-colors">MSME Funding</Link></li>
              <li><Link to="/services/process-engineering" className="text-white hover:text-primary transition-colors">Process Engineering</Link></li>
              <li><Link to="/services/startup-advisory" className="text-white hover:text-primary transition-colors">Startup Advisory</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6 relative inline-block text-white md:text-2xl ">
              Contact Us
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-primary"></span>
            </h4>
            <ul className="space-y-4 text-md md:text-xl">
              <li className="flex items-start space-x-3 text-white">
                <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <span className="text-md">
                  11 Purshottam Niwas, Near Mahatma Education Society,
                  Opp Chembur Fire Brigade, Chembur Naka, Mumbai 400071
                </span>
              </li>
              <li className="flex items-center space-x-3 text-white">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-md md:text-xl">+91 7302164148</span>
              </li>
              <li className="flex items-center space-x-3 text-white">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-md md:text-xl">rakshit@rakshitgowda.com</span>
              </li>
              <li className="flex items-center space-x-3 text-white">
                <Globe className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-md md:text-xl">www.rakshitgowda.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-300 text-xs  text-center md:text-left">
            © {currentYear} Rakshit Gowda & Associates. All rights reserved.
          </p>
          <p className="text-slate-300 text-[10px] uppercase">
            Designed by <a href="https://hiverift.com" target="_blank" rel="noopener noreferrer" className="text-primary font-bold hover:underline">HiveRift</a>
          </p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
