import React from "react";
import { motion } from "framer-motion";
import {
  Target,
  Lightbulb,
  Trophy,
  Clock,
  ShieldCheck,
  Users,
  Zap,
  Handshake,
  ArrowUpRight,
  Rocket,
  Lock,
  Eye,
  Star,
} from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import ContactCTA from "../components/ContactCTA";
import SEO from "../components/SEO";
import founderImg from "../assets/founder.png";

const About = () => {
  const values = [
    {
      icon: ShieldCheck,
      title: "Integrity",
      desc: "Unwavering ethical standards in every engagement, every report, every recommendation — no compromise.",
    },
    {
      icon: Zap,
      title: "Expertise",
      desc: "Deep, continuously evolving knowledge across taxation, audit, advisory, and finance to deliver the best outcomes.",
    },
    {
      icon: Users,
      title: "Client-Centricity",
      desc: "Your goals, your timelines, your success — we align every action to serve your best interests.",
    },
    {
      icon: Eye,
      title: "Transparency",
      desc: "Open, honest communication at every stage — no jargon, no hidden agendas, no surprises.",
    },
    {
      icon: Rocket,
      title: "Innovation",
      desc: "Embracing new financial tools, technology, and methodologies to stay ahead of regulatory and market shifts.",
    },
    {
      icon: Star,
      title: "Excellence",
      desc: "Setting the highest benchmark in quality, accuracy, and timeliness across all deliverables.",
    },
    {
      icon: Lock,
      title: "Confidentiality",
      desc: "Safeguarding client data and financial information with the highest levels of discretion and security.",
    },
    {
      icon: Handshake,
      title: "Partnership",
      desc: "We grow when you grow. Building relationships that transcend transactions into lifelong business partnerships.",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4 }}
    >
      <SEO
        title="About Us"
        description="Learn about Rakshit Gowda & Associates, our vision, mission, and the core values that drive our professional excellence."
      />
      <section className="relative bg-secondary pt-32 pb-20 text-white overflow-hidden">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2069"
            alt="Office"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-secondary/60 mix-blend-multiply"></div>
        </div>

        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center text-white"
          >
            <h1 className="text-4xl md:text-5xl font-black mb-6 text-white ">
              Constancy To <span className="text-primary ">Purpose</span>
            </h1>
            <p className="text-slate-400 text-lg max-w-4xl mx-auto uppercase">
              About Rakshit Gowda & Associates
            </p>
          </motion.div>
        </Container>
      </section>


{/* Company Overview */}
<section className="section-padding bg-white">
  <Container>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <SectionHeading
          title="Empowering Businesses with Financial Clarity & Strategic Growth"
          subtitle="Who We Are"
        />

        <div className="mt-8 space-y-6 text-slate-600 leading-relaxed">
          <p>
            At{" "}
            <span className="font-bold text-secondary">
              Rakshit Gowda & Associates
            </span>
            , we are committed to delivering reliable financial,
            taxation, advisory, and business consulting solutions
            that help enterprises grow with confidence. Our firm
            combines professional excellence, industry knowledge,
            and technology-driven practices to provide customized
            solutions for businesses, startups, MSMEs, and growing
            enterprises.
          </p>

          <p>
            Delivering expert financial solutions with integrity,
            precision, and strategic insight. We help businesses,
            startups, MSMEs, and entrepreneurs navigate complex
            financial landscapes through Virtual CFO services,
            Audit & Assurance, Taxation, Financial Advisory, and
            MSME Funding solutions.
          </p>

          <p>
            From statutory compliance to strategic financial
            planning, we act as trusted partners in your journey
            towards sustainable success.
          </p>

          <div className="pt-2">
            <p className="text-lg font-bold italic text-secondary">
              “Driven by Integrity. Focused on Growth.”
            </p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="group"
      >
        {/* Image Container */}
        <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] md:aspect-auto">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200"
            alt="Our Visionary Team"
            className="w-full h-full object-cover transition-all duration-700"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-transparent hidden md:block"></div>

          {/* Desktop Overlay Text */}
          <div className="absolute bottom-8 left-8 right-8 text-white hidden md:block">
            <h3 className="text-2xl font-black mb-2">
              Driven by{" "}
              <span className="text-primary">Integrity</span>
            </h3>

            <p className="text-sm text-slate-300">
              Focused on Growth.
            </p>
          </div>
        </div>

        {/* Mobile Only Text */}
        <div className="mt-6 md:hidden text-center bg-slate-50 p-6 rounded-2xl border border-slate-100">
          <h3 className="text-xl font-black mb-2 text-secondary">
            Driven by{" "}
            <span className="text-primary">Integrity</span>
          </h3>

          <p className="text-sm text-slate-500">
            Focused on Growth.
          </p>
        </div>
      </motion.div>
    </div>
  </Container>
</section>

{/* Leadership Section - Focused Split Layout */}
<section className="py-24 bg-brand-bg/30 overflow-hidden">
  <Container>
    <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
      {/* Left Content Side */}
      <div className="lg:w-3/5 order-2 lg:order-1">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-primary font-bold uppercase text-xs mb-4 block">
            Firm Leadership
          </span>

          <h2 className="text-5xl md:text-7xl font-black text-secondary leading-tight mb-8">
            Rakshit <span className="text-primary">Gowda</span>
          </h2>

          <div className="inline-flex items-center gap-4 bg-white px-6 py-3 rounded-full border border-slate-100 mb-10 shadow-sm">
            <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>

            <span className="text-secondary font-bold uppercase text-[11px]">
              Founder | Chartered Accountant
            </span>
          </div>

          <div className="space-y-6 text-slate-500 text-lg leading-relaxed font-medium mb-10">
            <p>
              Rakshit Gowda is the Founder of Rakshit Gowda &
              Associates, a dynamic Chartered Accountancy firm focused
              on delivering strategic financial, taxation, audit, and
              business advisory solutions to growing enterprises and
              startups.
            </p>

            <p>
              A qualified Chartered Accountant who achieved the
              milestone at a young age, Rakshit brings a
              forward-thinking approach combined with strong technical
              expertise in finance, compliance, and business
              structuring. With over 10 years of professional
              experience and having successfully served more than 500
              clients, he brings deep expertise in finance,
              compliance, business structuring, and growth advisory.
            </p>

            <p>
              With a vision to simplify complex financial and
              regulatory matters for businesses, he has been actively
              assisting clients across industries in areas such as
              Audit & Assurance, Taxation, Virtual CFO Services, MSME
              Funding, Startup Advisory, and Process Optimization.
              Under his leadership, the firm is committed to building
              long-term client relationships through integrity,
              innovation, and practical business-driven solutions.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 mb-16">
            <div className="space-y-1">
              <p className="text-5xl font-black text-secondary">
                10+
              </p>

              <p className="text-[10px] font-black text-slate-400 uppercase mt-1">
                Years Experience
              </p>
            </div>

            <div className="space-y-1">
              <p className="text-5xl font-black text-secondary">
                500+
              </p>

              <p className="text-[10px] font-black text-slate-400 uppercase mt-1">
                Clients Advised
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-8">
            <a
              href="https://www.linkedin.com/in/rakshitgowda/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline w-full sm:w-auto border-[#0A66C2] text-[#0A66C2] hover:bg-[#0A66C2] hover:text-white"
            >
              Connect On LinkedIn <ArrowUpRight size={14} />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Right Image Side */}
      <div className="lg:w-2/5 order-1 lg:order-2">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Decorative Elements around image */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl -z-10 animate-pulse"></div>

          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl -z-10 animate-pulse delay-700"></div>

          <div className="relative rounded-2xl overflow-hidden shadow-2xl border-8 border-white group">
            <img
              src={founderImg}
              alt="Rakshit Gowda"
              className="w-full h-auto object-cover group-hover:grayscale-0 transition-all duration-1000"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

            {/* Expertise Badge */}
            <div className="absolute bottom-10 right-10 bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl hidden md:block">
              <p className="text-white text-xs font-black uppercase mb-1">
                Expertise In
              </p>

              <p className="text-primary text-xl font-black">
                Strategic Finance
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </Container>
</section>

{/* Vision & Mission */}
<section className="section-padding bg-slate-50">
  <Container>
    <div className="text-center mb-16">
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-primary font-bold uppercase text-sm mb-4 block"
      >
        Our Foundation
      </motion.span>

      <h2 className="text-4xl md:text-5xl font-black text-secondary mb-6">
        Vision & <span className="text-primary"> Mission</span>
      </h2>

      <p className="text-slate-600 text-lg max-w-3xl mx-auto">
        Built on integrity, guided by expertise, and driven by a
        relentless commitment to your financial future.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
      {/* Vision Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white p-12 rounded-2xl shadow-sm border border-slate-100 group hover:shadow-xl transition-all duration-500"
      >
        <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-8 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-500">
          <Target size={32} />
        </div>

        <h3 className="text-3xl font-black text-secondary mb-6">
          Our <span className="text-primary">Vision</span>
        </h3>

        <p className="text-slate-600 text-lg leading-relaxed font-medium">
          To become the most trusted financial advisory partner for
          businesses by delivering value-driven professional services
          with integrity and innovation.
        </p>
      </motion.div>

      {/* Mission Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white p-12 rounded-2xl shadow-sm border border-slate-100 group hover:shadow-xl transition-all duration-500"
      >
        <div className="w-16 h-16 bg-accent/10 rounded-xl flex items-center justify-center mb-8 text-accent group-hover:bg-accent group-hover:text-white transition-colors duration-500">
          <Lightbulb size={32} />
        </div>

        <h3 className="text-3xl font-black text-secondary mb-6">
          Our <span className="text-primary">Mission</span>
        </h3>

        <div className="space-y-5 text-slate-600 text-lg leading-relaxed">
          <p>
            To deliver exceptional, end-to-end financial advisory,
            compliance, and strategic services through the 3S Process
            Model — Service, Satisfaction, and Success.
          </p>

          <p>
            To simplify finance, taxation, and compliance for
            businesses while enabling strategic growth through expert
            advisory and proactive financial management.
          </p>
        </div>
      </motion.div>
    </div>
  </Container>
</section>

      <section className="section-padding bg-brand-bg/30 relative overflow-hidden">
        {/* Background Decorative Blob */}
        <div className="absolute top-1/4 -left-20 w-72 h-72 bg-primary/5 rounded-full blur-[100px] -z-10"></div>

        <Container>
          <div className="mb-16">
            <SectionHeading
              title="Our Core Values"
              subtitle="What Drives Us"
              centered
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative bg-white p-8 rounded-2xl border border-slate-100 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] transition-all duration-500 hover:shadow-[0_20px_40px_-15px_rgba(31,162,200,0.15)] hover:-translate-y-3"
              >
                {/* Top Accent Bar */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-primary/20 rounded-b-full group-hover:w-24 group-hover:bg-primary transition-all duration-500"></div>

                {/* Icon Container */}
                <div className="relative w-16 h-16 mx-auto mb-8">
                  {/* Rotating background decoration on hover */}
                  <div className="absolute inset-0 bg-primary/5 rounded-2xl rotate-6 group-hover:rotate-12 transition-transform duration-500"></div>

                  <div className="relative w-full h-full bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm border border-slate-50 group-hover:bg-primary group-hover:text-white transition-all duration-500 group-hover:shadow-[0_8px_15px_rgba(31,162,200,0.3)]">
                    <value.icon size={30} strokeWidth={1.5} />
                  </div>
                </div>

                {/* Content */}
                <div className="text-center">
                  <h4 className="text-lg font-bold text-secondary mb-3 group-hover:text-primary transition-colors duration-300">
                    {value.title}
                  </h4>
                  <p className="text-slate-500  leading-relaxed font-medium">
                    {value.desc}
                  </p>
                </div>

                {/* Subtle Corner Sparkle (Dot) */}
                <div className="absolute bottom-4 right-4 w-1 h-1 bg-primary/30 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <ContactCTA />
    </motion.div>
  );
};

export default About;
