import React from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  FileText,
  BarChart3,
  Users,
  Building2,
  Rocket,
  Workflow,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Container from '../components/Container';
import ContactCTA from '../components/ContactCTA';
import SEO from '../components/SEO';

const servicesData = [
  {
    title: "Audit & Assurance",
    description: "We conduct rigorous, independent audits that go beyond compliance — providing meaningful insights that strengthen your financial controls and stakeholder confidence.",
    icon: ShieldCheck,
    link: "/services/audit",
    color: "primary",
    items: [
      "Statutory Audit",
      "Tax Audit",
      "Internal Audit",
      "Concurrent Audit",
      "Due Diligence"
    ]
  },
  {
    title: "Taxation Services",
    description: "Comprehensive tax management across all categories — designed to ensure full compliance while optimizing your tax position.",
    icon: FileText,
    link: "/services/taxation",
    color: "blue",
    items: [
      "Income Tax",
      "GST Advisory & Compliance",
      "TDS Management",
      "Tax Planning",
      "Appeals & Representation",
      "Transfer Pricing"
    ]
  },
  {
    title: "Financial Advisory",
    description: "Strategic financial counsel to help you make informed, high-impact decisions. Whether you are raising capital, planning an acquisition, or restructuring.",
    icon: BarChart3,
    link: "/services/financial-advisory",
    color: "accent",
    items: [
      "Business Valuation",
      "M&A Advisory",
      "Financial Modelling",
      "Investment Strategy",
      "Restructuring"
    ]
  },
  {
    title: "Virtual CFO",
    description: "Access the strategic power of a seasoned Chief Financial Officer. Our Virtual CFO service provides growing businesses with high-level financial oversight.",
    icon: Users,
    link: "/services/virtual-cfo",
    color: "primary",
    items: [
      "MIS & Reporting",
      "Budgeting & Forecasting",
      "Cash Flow Management",
      "Board Advisory",
      "Investor Relations",
      "Financial Controls"
    ]
  },
  {
    title: "MSME Funding & Debt Syndication",
    description: "We bridge the gap between MSMEs and the capital they need to grow. We orchestrate the entire funding process from credit facilities to preparation.",
    icon: Building2,
    link: "/services/msme-funding",
    color: "blue",
    items: [
      "Term Loans",
      "Working Capital",
      "CMA Preparation",
      "Project Finance",
      "Debt Restructuring",
      "MSME Registration"
    ]
  },
  {
    title: "Process Engineering",
    description: "We transform your operational and financial workflows through meticulous SOP development and workflow optimization for scalable systems.",
    icon: Workflow,
    link: "/services/process-engineering",
    color: "primary",
    items: [
      "SOP Development",
      "Workflow Optimization",
      "Process Mapping",
      "Automation Advisory",
      "Internal Controls",
      "Operational Efficiency"
    ]
  },
  {
    title: "Startup Advisory",
    description: "From idea to incorporation to investor-readiness, we are the strategic financial partner every founder needs. We help startups build sound financial foundations.",
    icon: Rocket,
    link: "/services/startup-advisory",
    color: "accent",
    items: [
      "Company Incorporation",
      "Fundraise Support",
      "Pitch Deck Financials",
      "Startup India Benefits",
      "Cap Table Advisory",
      "Compliance Setup"
    ]
  }
];

const Services = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <SEO 
        title="Our Services" 
        description="Seven specialist service verticals, crafted to support every stage of your business journey — from compliance to capital, and strategy to scale."
      />

      {/* Hero Section */}
      <section className="relative bg-secondary pt-32 pb-24 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=2070" 
            alt="Services Hero" 
            className="w-full h-full object-cover opacity-20" 
          />
          <div className="absolute inset-0 bg-secondary/80 mix-blend-multiply" />
        </div>

        <Container className="relative z-10">
          <div className="max-w-3xl">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-primary font-bold uppercase text-sm mb-4 block"
            >
              What We Do
            </motion.span>
            <h1 className="text-4xl md:text-6xl font-black mb-6 text-white leading-tight">
              Our <span className="text-primary">Services</span>
            </h1>
            <p className="text-slate-300 text-lg md:text-xl leading-relaxed">
              Seven specialist service verticals, crafted to support every stage of your business journey — from compliance to capital, and strategy to scale.
            </p>
          </div>
        </Container>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group flex flex-col bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden"
              >
                <div className="p-8 md:p-10 flex-grow">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm">
                    <service.icon size={32} strokeWidth={1.5} />
                  </div>
                  
                  <h3 className="text-2xl font-black text-secondary mb-4 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-slate-500 leading-relaxed mb-8">
                    {service.description}
                  </p>

                  <div className="space-y-3 mb-10">
                    {service.items.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3 text-slate-600 font-medium text-sm">
                        <CheckCircle2 size={16} className="text-primary opacity-50" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                <Link 
                  to={service.link}
                  className="mt-auto p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-secondary font-black uppercase text-[11px] tracking-widest group-hover:bg-primary group-hover:text-white transition-all duration-500"
                >
                  Explore Service <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                </Link>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <ContactCTA />
    </motion.div>
  );
};

export default Services;

