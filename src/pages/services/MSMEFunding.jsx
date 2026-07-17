import React from 'react';
import { motion } from 'framer-motion';
import {
  ChevronRight,
  CheckCircle2,
  Building2,
  Banknote,
  FileSpreadsheet,
  Briefcase,
  RefreshCcw,
  Landmark
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Container from '../../components/Container';
import ContactCTA from '../../components/ContactCTA';
import SEO from '../../components/SEO';

const msmeSolutions = [
  {
    icon: <Banknote size={32} />,
    title: "Term Loans",
    desc: "Flexible long-term funding solutions for machinery purchase, infrastructure development, and business expansion."
  },
  {
    icon: <RefreshCcw size={32} />,
    title: "Working Capital",
    desc: "Efficient cash credit and overdraft facilities to ensure smooth day-to-day business operations."
  },
  {
    icon: <FileSpreadsheet size={32} />,
    title: "CMA Preparation",
    desc: "Accurate and professional CMA data preparation to strengthen your bank loan proposals."
  },
  {
    icon: <Landmark size={32} />,
    title: "Project Finance",
    desc: "Comprehensive support for project funding, including feasibility reports and lender coordination."
  },
  {
    icon: <Briefcase size={32} />,
    title: "Debt Restructuring",
    desc: "Strategic restructuring solutions to improve liquidity, cash flow, and financial stability."
  },
  {
    icon: <Building2 size={32} />,
    title: "MSME Registration",
    desc: "Complete assistance with Udyam registration and access to government schemes & subsidies."
  }
];

const MSMEFundingPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <SEO
        title="MSME Funding & Debt Syndication"
        description="Professional MSME funding solutions including term loans, working capital, project finance, and debt syndication support."
      />

      {/* Hero Section */}
      <section className="relative bg-secondary pt-32 pb-20 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&q=80&w=2070"
            alt="Funding Hero"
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
            <p className="text-primary uppercase text-[10px] font-black tracking-[3px] mb-4">
              Capital Advisory
            </p>

            <h1 className="text-4xl md:text-6xl font-black mb-6 text-white leading-tight">
              MSME Funding &{' '}
              <span className="text-primary">
                Debt Syndication
              </span>
            </h1>

            <p className="max-w-2xl text-slate-300 text-lg leading-relaxed">
              Empowering businesses with strategic funding solutions,
              expert financial advisory, and seamless lender coordination
              to accelerate long-term growth.
            </p>

            <nav className="flex items-center gap-3 text-sm font-bold mt-8 uppercase">
              <Link
                to="/"
                className="text-slate-400 hover:text-white transition-colors"
              >
                Home
              </Link>

              <ChevronRight
                size={14}
                className="text-slate-600"
              />

              <Link
                to="/services"
                className="text-slate-400 hover:text-white transition-colors"
              >
                Services
              </Link>

              <ChevronRight
                size={14}
                className="text-slate-600"
              />

              <span className="text-white">
                MSME Funding
              </span>
            </nav>
          </motion.div>
        </Container>
      </section>

      {/* About Section */}
      <section className="py-24 bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Left Content */}
            <div>
              <h2 className="text-3xl md:text-5xl font-black text-secondary mb-8 leading-tight">
                Empowering MSMEs With <br />
                <span className="text-primary">
                  Smart Financial Growth.
                </span>
              </h2>

              <p className="text-slate-600 text-lg leading-relaxed mb-8">
                We empower MSMEs with tailored financial solutions designed
                to accelerate sustainable business growth. From securing the
                right funding structure to preparing bank-ready financial
                documentation and coordinating with leading lenders, we
                manage the complete funding journey with precision and
                transparency — allowing you to stay focused on scaling your
                business confidently.
              </p>

              <div className="space-y-4">
                {[
  "Working Capital Funding",
  "Project Finance",
  "CGTMSE & MSME Loan Support",
  "Bank Loan Documentation",
  "CMA Data Preparation",
  "Debt Restructuring",
  "Financial Proposal Preparation",
  "Credit Rating Coordination",
  "Startup Fund Raising"
].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 text-slate-700 font-semibold"
                  >
                    <CheckCircle2
                      className="text-primary"
                      size={20}
                    />

                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Right Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {msmeSolutions.map((item, i) => (
                <div
                  key={i}
                  className="group p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-2xl hover:border-primary/20 transition-all duration-500"
                >
                  <div className="text-primary mb-5 group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>

                  <h4 className="font-bold text-secondary text-lg mb-3">
                    {item.title}
                  </h4>

                  <p className="text-slate-500 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </Container>
      </section>

      <ContactCTA />
    </motion.div>
  );
};

export default MSMEFundingPage;