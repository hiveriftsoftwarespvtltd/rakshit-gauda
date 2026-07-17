import React from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  FileSearch,
  ClipboardCheck,
  BarChart2,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import Container from "../Container";

const AuditService = () => {
  const capabilities = [
    {
      icon: ShieldCheck,
      title: "Statutory Audits",
      desc: "Comprehensive evaluation of financial statements under Company Law and Regulatory frameworks.",
    },
    {
      icon: FileSearch,
      title: "Internal Audits",
      desc: "Strengthening operational controls and identifying risk buffers within your organization.",
    },
    {
      icon: ClipboardCheck,
      title: "Tax & GST Audits",
      desc: "Meticulous verification to ensure absolute compliance with Indian Taxation statutes.",
    },
    {
      icon: BarChart2,
      title: "Stock Audits",
      desc: "Precise physical verification and valuation of inventory across diversified sectors.",
    },
  ];

  return (
    <div id="audit" className="bg-white">
      {/* Service Mini Hero - Changed to White to contrast with Navy Header */}
      <section className="py-5 md:py-10 lg:py-15 bg-white relative overflow-hidden border-b border-slate-50">
        <div className="absolute top-0 right-0 w-1/4 h-full bg-slate-50 -skew-x-12 translate-x-20"></div>
        <Container>
          <div className="flex flex-col lg:flex-row gap-16 items-stretch relative z-10">
            <div className="lg:w-1/2 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-6">
              </div>
              {/* <h1 className="text-3xl md:text-5xl font-black text-secondary leading-[1.1] mb-10 ">
                Audit & <br />
                <span className="text-primary ">Assurance.</span>
              </h1> */}
              <div className="space-y-6">
                <p className="text-slate-500 text-md md:text-xl leading-relaxed max-w-xl font-medium">
                We deliver independent, accurate, and transparent auditing services designed to strengthen trust and ensure financial integrity. Our approach focuses on in-depth financial analysis, regulatory compliance, and risk assessment to keep your business aligned with industry standards.
                </p>

                <p className="text-slate-500 text-md md:text-xl leading-relaxed max-w-xl font-medium">
                Our experienced professionals evaluate your financial records, internal controls, and operational processes to identify risks and uncover opportunities for improvement. We provide clear insights and practical recommendations to help you make confident, informed decisions.
                </p>
              </div>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="relative h-full rounded-2xl overflow-hidden shadow-[0_50px_100px_-20px_rgba(14,42,94,0.15)] group">
                <img
                  src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=2070"
                  alt="Audit Excellence"
                  className="w-full h-full min-h-[300px] md:min-h-[400px] object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent"></div>

                <div className="absolute bottom-8 left-8 right-8">
                  <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-2xl flex items-center gap-6">
                    <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg">
                      <CheckCircle className="w-8 h-8" />
                    </div>
                    <div>
                      <p className="text-white text-3xl font-black leading-none mb-1">
                        Statutory
                      </p>
                      <p className="text-white/60 text-xs uppercase font-bold">
                        Certified Compliance
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Capabilities Grid */}
      <section className="py-24 bg-brand-bg">
        <Container>
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-black text-secondary uppercase  mb-6  ">
              Core Capabilities.
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed mb-8 font-medium">
              Our commitment to financial integrity is reflected in our
              comprehensive auditing approach. We go beyond compliance to
              deliver actionable insights that strengthen your organization's
              financial backbone.
            </p>
            {/* <div className="h-1 w-24 bg-primary mx-auto rounded-full"></div> */}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {capabilities.map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-primary/20 transition-all duration-300 group"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all transform group-hover:rotate-6">
                  <item.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-secondary mb-3">
                  {item.title}
                </h3>
                <p className="text-slate-500 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Methodology Section */}
      <section className="py-24 bg-white">
        <Container>
          <div className="flex flex-col lg:flex-row-reverse gap-16 items-start">
            <div className="lg:w-1/2 pt-10">
              <h2 className="text-4xl md:text-5xl font-extrabold text-secondary leading-tight  mb-10">
                Our Rigorous <br />
                <span className="text-primary ">Methodology</span>
              </h2>
              <div className="space-y-4">
                {[
                  "Pre-Audit Assessment & Planning",
                  "Internal Control Systems Evaluation",
                  "Risk-Based Sampling & Testing",
                  "Final Reporting & Expert Consultation",
                ].map((step, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-5 p-5 rounded-2xl hover:bg-slate-50 transition-all group border border-transparent hover:border-slate-100"
                  >
                    <span className="shrink-0 w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-black text-sm group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                      {i + 1}
                    </span>
                    <div className="pt-1.5 font-sans">
                      <p className=" font-semibold  ">{step}</p>
                      <p className="text-slate-400 mt-1 uppercase font-bold">
                        Phase 0{i + 1}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2">
              <div className="grid grid-cols-2 gap-6 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="space-y-6">
                  <div className="aspect-square bg-white rounded-2xl flex items-center justify-center p-8 text-center group hover:bg-secondary hover:text-white transition-all shadow-sm border border-slate-100">
                    <div>
                      <p className="text-4xl font-black text-primary mb-2 transition-colors group-hover:text-primary">
                        99%
                      </p>
                      <p className="text-[10px] uppercase font-bold text-slate-400 group-hover:text-slate-300">
                        Precision Rate
                      </p>
                    </div>
                  </div>
                  <div className="aspect-square rounded-2xl overflow-hidden border-4 border-white shadow-lg">
                    <img
                      src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=400"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="aspect-square rounded-2xl overflow-hidden border-4 border-white shadow-lg">
                    <img
                      src="https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?auto=format&fit=crop&q=80&w=400"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="aspect-square bg-primary rounded-2xl flex items-center justify-center p-8 text-center text-white shadow-xl shadow-primary/20">
                    <div>
                      <p className="text-3xl font-black mb-2">ISO</p>
                      <p className="text-[10px] uppercase font-bold opacity-80">
                        Global Standards
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default AuditService;
