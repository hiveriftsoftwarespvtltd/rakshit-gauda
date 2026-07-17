import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  BarChart3,
  FileText,
  Settings,
  Rocket,
  Users,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  HeartHandshake,
  ArrowUpRight,
  Star,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import ServiceCard from "../components/ServiceCard";
import WhyChooseUs from "../components/WhyChooseUs";
import ContactCTA from "../components/ContactCTA";
import SEO from "../components/SEO";
import founderImg from "../assets/founder.png";

const Home = () => {
  const scrollContainerRef = useRef(null);
  const [activeTestimonial, setActiveTestimonial] = React.useState(0);

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const { scrollLeft, clientWidth } = scrollContainerRef.current;
      const scrollTo =
        direction === "left"
          ? scrollLeft - clientWidth
          : scrollLeft + clientWidth;

      scrollContainerRef.current.scrollTo({
        left: scrollTo,
        behavior: "smooth",
      });

      const newIndex = Math.round(
        scrollTo /
          (scrollContainerRef.current.scrollWidth / testimonials.length),
      );
      if (newIndex >= 0 && newIndex < testimonials.length) {
        setActiveTestimonial(newIndex);
      }
    }
  };

  useEffect(() => {
    const autoScroll = setInterval(() => {
      if (scrollContainerRef.current) {
        const { scrollLeft, clientWidth, scrollWidth } =
          scrollContainerRef.current;
        if (scrollLeft + clientWidth >= scrollWidth - 10) {
          scrollContainerRef.current.scrollTo({ left: 0, behavior: "smooth" });
          setActiveTestimonial(0);
        } else {
          scroll("right");
        }
      }
    }, 5000);
    return () => clearInterval(autoScroll);
  }, []);

  const previewServices = [
    {
      title: "Audit & Assurance",
      description:
        "Rigorous, independent audits that build stakeholder confidence and keep your business compliant. We go beyond the checklist to deliver insights that actually matter.",
      icon: ShieldCheck,
      features: ["Statutory Audit", "Internal Audit", "Income Tax Audit"],
    },
    {
      title: "Financial Advisory",
      description:
        "Strategic guidance at every stage of your business journey from startup formation to mergers, expansion, and restructuring.",
      icon: BarChart3,
      features: [
        "Business Valuation",
        "Financial Restructuring",
        "Startup Advisory",
      ],
    },
    {
      title: "Taxation Advisory",
      description:
        "Stay compliant, minimize liability, and avoid disputes with proactive tax planning and expert representation across all tax matters.",
      icon: FileText,
      features: ["GST Compliance", "Tax Planning", "Tax Litigation"],
    },
  ];

  const modelSteps = [
    {
      title: "Service",
      icon: Settings,
      desc: "We deliver comprehensive, expert-driven services across all pillars of finance and compliance. Our team brings deep domain expertise, ensuring every client receives solutions tailored to their unique business landscape — not templated answers.",
      img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=400",
      color: "from-blue-500/20",
    },
    {
      title: "Satisfaction",
      icon: HeartHandshake,
      desc: "Client satisfaction is not a metric — it is our measure of success. We invest in understanding your goals, communicate proactively, and are committed to exceeding expectations at every touchpoint of our engagement.",
      img: "https://i.pinimg.com/736x/9f/1b/3c/9f1b3cc7a89f92825b2850ba1f57b33f.jpg",
      color: "from-cyan-500/20",
    },
    {
      title: "Success",
      icon: TrendingUp,
      desc: "Your success is our ultimate purpose. We align our counsel with your long-term ambitions — helping you scale, optimize, raise capital, and build resilient financial systems that sustain growth through every business cycle.",
      img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=400",
      color: "from-primary/20",
    },
  ];

  const blogPosts = [
    {
      title: "Understanding GST Amendments in 2024",
      category: "Taxation",
      date: "April 15, 2024",
      image:
        "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=600",
      link: "/blog/gst-2024",
    },
    {
      title: "The Role of Virtual CFO in Startup Growth",
      category: "Advisory",
      date: "April 10, 2024",
      image:
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600",
      link: "/blog/virtual-cfo",
    },
    {
      title: "Statutory Audit: Best Practices for Small Firms",
      category: "Audit",
      date: "April 05, 2024",
      image:
        "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=600",
      link: "/blog/audit-practices",
    },
  ];

  const testimonials = [
    {
      name: "Anand Sharma",
      role: "MD, Vista Logistics",
      city: "Mumbai",
      text: "Professional and meticulous. Rakshit helped our firm navigate statutory audits with absolute precision. His strategic insight is unmatched.",
    },
    {
      name: "Priya Mehta",
      role: "Founder, GreenTech",
      city: "Bangalore",
      text: "The best CA firm for GST compliance and startup advisory. They handled our incorporation and filings flawlessly from day one.",
    },
    {
      name: "Vikram Singh",
      role: "CEO, Spark Mfg",
      city: "New Delhi",
      text: "Their virtual CFO services transformed our financial reporting. We now have real-time data to make strategic growth decisions.",
    },
    {
      name: "Sneha Reddy",
      role: "Director, H-First",
      city: "Hyderabad",
      text: "Trustworthy and strategic. A great partner for long-term growth and tax optimization. They always go the extra mile.",
    },
    {
      name: "Rahul Verma",
      role: "Founder, Urban Build",
      city: "Pune",
      text: "Fast registration and hassle-free management. They really take the compliance burden off the entrepreneur's shoulders.",
    },
    {
      name: "Amit Patel",
      role: "Director, Patel Exports",
      city: "Ahmedabad",
      text: "Excellent advisory for international taxation and compliance. Their team is knowledgeable and always responsive.",
    },
    {
      name: "Neha Kapoor",
      role: "Co-Founder, StyleKart",
      city: "Delhi",
      text: "They streamlined our accounting systems and helped us stay fully compliant with GST and ROC filings.",
    },
    {
      name: "Rohit Gupta",
      role: "Managing Partner, RG Traders",
      city: "Jaipur",
      text: "Reliable and efficient CA firm. Their team handles audits and financial planning with great professionalism.",
    },
    {
      name: "Karan Malhotra",
      role: "CEO, NextGen Tech",
      city: "Gurgaon",
      text: "Outstanding support for startups. Their financial guidance helped us scale confidently and attract investors.",
    },
    {
      name: "Pooja Desai",
      role: "Founder, Desai Foods",
      city: "Surat",
      text: "Very supportive and proactive team. They simplified our tax planning and compliance processes.",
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
        title="Home"
        description="Rakshit Gowda & Associates is a premier firm of Chartered Accountants in Mumbai, offering expert Audit, Taxation, and Advisory services for business growth."
      />
      <Hero />

{/* About Preview Section */}
<section className="section-padding bg-white">
  <Container>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <SectionHeading
          title="Your Trusted Partner in Finance, Taxation & Business Growth"
          subtitle="About Our Firm"
        />

        <p className="text-slate-600 mb-6 text-lg leading-relaxed">
          Delivering expert financial solutions with integrity,
          precision, and strategic insight. We help businesses,
          startups, MSMEs, and entrepreneurs navigate complex
          financial landscapes through Virtual CFO services,
          Audit & Assurance, Taxation, Financial Advisory, and
          MSME Funding solutions.
        </p>

        <p className="text-slate-600 mb-8 leading-relaxed">
          With years of professional excellence, we serve as growth
          partners to businesses by offering practical,
          result-oriented, and compliance-driven financial services
          that create long-term value.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 sm:gap-6 mb-10">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary flex-shrink-0">
              <CheckCircle2 size={20} />
            </div>
            <span className="font-bold text-secondary text-sm sm:text-base">
              Audit & Assurance
            </span>
          </div>

          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary flex-shrink-0">
              <CheckCircle2 size={20} />
            </div>
            <span className="font-bold text-secondary text-sm sm:text-base">
              Taxation Advisory
            </span>
          </div>

          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary flex-shrink-0">
              <CheckCircle2 size={20} />
            </div>
            <span className="font-bold text-secondary text-sm sm:text-base">
              Financial Advisory
            </span>
          </div>

          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary flex-shrink-0">
              <CheckCircle2 size={20} />
            </div>
            <span className="font-bold text-secondary text-sm sm:text-base">
              Virtual CFO
            </span>
          </div>

          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary flex-shrink-0">
              <CheckCircle2 size={20} />
            </div>
            <span className="font-bold text-secondary text-sm sm:text-base">
              MSME Funding
            </span>
          </div>

          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary flex-shrink-0">
              <CheckCircle2 size={20} />
            </div>
            <span className="font-bold text-secondary text-sm sm:text-base">
              Process Engineering
            </span>
          </div>

          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary flex-shrink-0">
              <CheckCircle2 size={20} />
            </div>
            <span className="font-bold text-secondary text-sm sm:text-base">
              Startup Advisory
            </span>
          </div>
        </div>

        <Link
          to="/about"
          className="btn-primary rounded-xl text-md md:text-[15px] font-bold inline-flex items-center gap-2 group"
        >
          Learn More About Us
        </Link>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative"
      >
        <div className="relative rounded-2xl overflow-hidden shadow-2xl border-8 border-white">
          <img
            src="https://i.pinimg.com/1200x/31/ad/d6/31add634f92ccd0004daf12b6a571722.jpg"
            alt="Rakshit Gowda Office"
            className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-secondary/40 to-transparent"></div>
        </div>

        <div className="absolute -bottom-10 -left-10 bg-secondary text-white p-8 rounded-2xl shadow-2xl hidden md:block border border-white/10 backdrop-blur-sm">
          <p className="text-5xl font-black mb-1 text-primary">
            10+
          </p>

          <p className="text-xs font-bold text-slate-400 uppercase">
            Years Of Excellence
          </p>
        </div>
      </motion.div>
    </div>
  </Container>
</section>

      {/* Services Section */}
      {/* <section className="section-padding bg-white relative overflow-hidden">
        <Container>
          <div className="mb-16">
            <SectionHeading
              title="Why Choose Us"
              subtitle=""
              centered
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
            {previewServices.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>

          <div className="text-center mt-20">
            <Link to="/services" className="bg-secondary text-white px-12 py-6 rounded-full font-black uppercase  text-[10px] hover:bg-primary transition-all shadow-2xl shadow-secondary/20 group inline-flex items-center gap-4 relative overflow-hidden">
              <div className="absolute inset-0 bg-white/5 group-hover:opacity-0 transition-opacity"></div>
              <span className="relative z-10 text-md md:text-[15px] font-bold">Explore All Services</span>
              <ArrowRight size={18} className="relative z-10 group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>
        </Container>
      </section> */}

      {/* 3S Model Section */}
      <section className="section-padding bg-secondary text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/10 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[150px]"></div>
        </div>

        <Container className="relative z-10">
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-primary font-bold  uppercase text-sm  mb-4 block"
            >
              Our Philosophy
            </motion.span>
            <h2 className="text-4xl md:text-6xl font-black mb-6  leading-tight text-center text-white">
              The{" "}
              <span className="text-primary  relative">
                3S Process Model
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 200 8"
                  fill="none"
                >
                  <path
                    d="M1 5.5C40.5 2.5 120.5 1.5 199 6"
                    stroke="#1FA2C8"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-slate-300 text-lg max-w-2xl mx-auto mt-4"
            >
              Every engagement is guided by three foundational pillars that
              shape how we work, deliver, and build lasting relationships with
              our clients.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 relative">
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent -z-10"></div>

            {modelSteps.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="group relative"
              >
                <div className="relative z-20 h-full p-10 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl transition-all duration-500 group-hover:bg-white/10 group-hover:border-primary/50 group-hover:-translate-y-4 overflow-hidden">
                  <div className="absolute inset-0 z-0 opacity-40 group-hover:opacity-40 transition-opacity duration-700">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-1000"
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-t ${item.color} to-secondary`}
                    ></div>
                  </div>

                  <div className="relative z-10">
                    <div className="w-20 h-20 bg-primary/70 rounded-2xl flex items-center justify-center mb-8 text-primary group-hover:bg-primary group-hover:text-white group-hover:rotate-[360deg] transition-all duration-700 shadow-[0_0_20px_rgba(31,162,200,0.2)]">
                      <item.icon
                        size={38}
                        strokeWidth={1.5}
                        className="text-white"
                      />
                    </div>

                    <div className="flex items-baseline gap-3 mb-4">
                      <span className="text-primary font-black text-4xl opacity-20">
                        0{index + 1}
                      </span>
                      <h3 className="text-2xl text-primary font-bold ">
                        {item.title}
                      </h3>
                    </div>

                    <p className="text-slate-300 leading-relaxed group-hover:text-slate-200 transition-colors">
                      {item.desc}
                    </p>

                    <div className="mt-8 flex items-center text-primary font-bold text-sm opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                      LEARN MORE <ArrowRight size={16} className="ml-2" />
                    </div>
                  </div>
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-2 h-2 bg-primary rounded-full opacity-0 group-hover:opacity-100 group-hover:scale-150 transition-all duration-500"></div>
                </div>
                <div className="absolute -top-6 -right-6 text-8xl font-black text-white/5 pointer-events-none group-hover:text-primary/10 transition-colors">
                  {item.title[0]}
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>



      <WhyChooseUs />

      {/* Engagement Process Section */}
      <section className="section-padding bg-slate-50 relative overflow-hidden">
        <Container>
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-primary font-bold uppercase text-sm mb-4 block"
            >
              How We Work
            </motion.span>
            <h2 className="text-4xl md:text-6xl font-black text-secondary mb-6 leading-tight">
              Our <span className="text-primary">Engagement Process</span>
            </h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto font-medium">
              A structured, transparent, and results-driven approach that
              ensures every engagement delivers maximum value from day one.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                id: "01",
                title: "Discovery & Understanding",
                desc: "We start with a deep-dive consultation to understand your business model, goals, financial situation, and pain points. No assumptions — only clarity.",
              },
              {
                id: "02",
                title: "Scope & Proposal",
                desc: "A clear, comprehensive engagement letter defining deliverables, timelines, and fees. Transparent from the outset — you know exactly what to expect.",
              },
              {
                id: "03",
                title: "Expert Execution",
                desc: "Our dedicated team executes the engagement with rigour, precision, and consistent communication — keeping you informed at every milestone.",
              },
              {
                id: "04",
                title: "Review & Reporting",
                desc: "Comprehensive, board-ready reports and findings are presented clearly, with actionable recommendations and management discussion.",
              },
              {
                id: "05",
                title: "Ongoing Support",
                desc: "Our relationship doesn't end with delivery. We provide continuous support, advisory, and follow-through to ensure sustainable outcomes.",
              },
              {
                id: "06",
                title: "Review & Growth",
                desc: "Regular performance reviews to assess impact, recalibrate strategy, and identify new opportunities — ensuring your business keeps growing forward.",
              },
            ].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-10 rounded-[40px] bg-white border border-slate-100 hover:border-primary/30 hover:shadow-2xl transition-all duration-500 relative"
              >
                <div className="w-16 h-16 bg-primary text-white rounded-2xl flex items-center justify-center text-2xl font-black mb-8 shadow-lg shadow-primary/20 group-hover:rotate-6 transition-transform duration-500">
                  {step.id}
                </div>
                <h4 className="text-2xl font-black text-secondary mb-4 group-hover:text-primary transition-colors">
                  {step.title}
                </h4>
                <p className="text-slate-500 text-base leading-relaxed font-medium">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

   

      <ContactCTA />

      {/* Blog/Insights Section */}
      <section className="py-8 md:py-10 xl:py-15 bg-white relative overflow-hidden">
        <Container>
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16 gap-6 text-center md:text-left">
            <div className="max-w-2xl">
              <span className="section-label">Knowledge Hub</span>
              <h2 className="text-4xl md:text-6xl font-black text-secondary leading-tight">
                Latest <span className="text-primary ">Insights</span>
              </h2>
            </div>
            <Link
              to="/blog"
              className="flex items-center gap-2 text-secondary font-black uppercase text-xs hover:text-primary transition-colors group"
            >
              View All Articles{" "}
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {blogPosts.map((post, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-6 shadow-lg">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-primary text-white text-[10px] font-black uppercase px-3 py-1.5 rounded-lg shadow-xl">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-slate-400 text-xs font-bold uppercase mb-3">
                  <span>{post.date}</span>
                  <div className="w-1 h-1 bg-primary rounded-full"></div>
                  <span>5 Min Read</span>
                </div>
                <h3 className="text-xl md:text-2xl text-secondary font-black mb-4 group-hover:text-primary transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <Link
                  to="/blog"
                  className="inline-flex items-center gap-2 text-primary font-bold text-sm  group/link"
                >
                  More Blog
                  <ArrowUpRight
                    size={16}
                    className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform"
                  />
                </Link>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

    </motion.div>
  );
};

export default Home;
