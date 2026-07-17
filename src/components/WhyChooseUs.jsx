import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Users, Building2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Container from './Container';

const WhyChooseUs = () => {
  const benefits = [
    {
      title: "End-to-End Financial Expertise",
      desc: "From audit and tax to funding and strategy — one firm, one relationship, full coverage across every financial need your business faces.",
      icon: ShieldCheck
    },
    {
      title: "Proactive, Not Reactive",
      desc: "We stay ahead of regulatory changes, filing deadlines, and market shifts — so you are never caught off guard and always compliant.",
      icon: Zap
    },
    {
      title: "Dedicated Client Teams",
      desc: "You get a consistent team that understands your business deeply — not a different face at every interaction.",
      icon: Users
    },
    {
      title: "Industry-Agnostic Experience",
      desc: "We serve clients across manufacturing, trading, services, real estate, startups, and MSME sectors with equal depth and precision.",
      icon: Building2
    }
  ];

  const highlights = [
    { label: "Compliance Accuracy Rate", value: "99.9%" },
    { label: "Service Verticals", value: "7 Practices" },
    { label: "Client Relationship Focus", value: "Long-Term" },
    { label: "MSME & Startup Support", value: "Specialist" },
    { label: "Virtual CFO Availability", value: "On-Demand" },
    { label: "Our Process Model", value: "3S Framework" }
  ];

  return (
    <section className="section-padding bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] -z-10 translate-x-1/2 -translate-y-1/2"></div>
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-primary font-bold uppercase text-sm mb-4 block"
            >
              Why Choose Us
            </motion.span>
            <h2 className="text-4xl md:text-6xl font-black text-secondary mb-12 leading-tight">
              Your Trusted <span className="text-primary">Financial Partner</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {benefits.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-2xl transition-all duration-500 group"
                >
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-primary mb-6 shadow-sm group-hover:bg-primary group-hover:text-white transition-all duration-500">
                    <item.icon size={24} />
                  </div>
                  <h4 className="font-black text-secondary text-lg mb-3 group-hover:text-primary transition-colors">{item.title}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-12">
              <Link to="/contact" className="inline-flex items-center gap-3 bg-secondary text-white px-10 py-5 rounded-2xl font-black uppercase text-xs hover:bg-primary transition-all shadow-xl shadow-secondary/20 group">
                Start a Conversation <ArrowRight className="group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>
          </div>

          <div className="lg:sticky lg:top-32">
            <div className="bg-secondary rounded-[40px] p-10 md:p-16 relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] translate-x-1/2 -translate-y-1/2"></div>
              
              <h3 className="text-3xl font-heading text-white mb-12 relative z-10">Firm Highlights</h3>
              
              <div className="space-y-4 relative z-10">
                {highlights.map((stat, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center justify-between p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all duration-300 group/row shadow-inner"
                  >
                    <span className="text-slate-300 font-medium text-sm md:text-base">{stat.label}</span>
                    <span className="text-[#f4c56d] font-heading font-black text-lg md:text-xl text-right">
                      {stat.value}
                    </span>
                  </motion.div>
                ))}
              </div>

            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default WhyChooseUs;
