import React from "react";
import { motion } from "framer-motion";
import {
  Gavel,
  Receipt,
  FileText,
  Landmark,
  ShieldCheck,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../Container";

const TaxationService = () => {
  const taxFeatures = [
    {
      title: "Direct Taxation",
      icon: Landmark,
      items: [
        "Corporate Tax Planning",
        "TDS/TCS Compliance",
        "Income Tax Returns",
        "International Taxation",
      ],
    },
    {
      title: "Indirect Taxation",
      icon: Receipt,
      items: [
        "GST Registration",
        "Monthly GST Returns",
        "GST Audits",
        "Customs Advice",
      ],
    },
  ];

  return (
    <div id="taxation" className="bg-brand-bg text-secondary">
      {/* Mini Hero */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_70%_50%,rgba(31,162,200,0.05),transparent)] pointer-events-none"></div>
        <Container>
          <div className="flex flex-col lg:flex-row gap-16 items-stretch relative z-10">
            <div className="lg:w-1/2 flex flex-col justify-center">
              <span className="text-primary font-bold uppercase text-[10px] mb-4 block">
                Regulatory Compliance
              </span>
              <div className="space-y-6">
                <p className="text-slate-500 text-lg leading-relaxed max-w-xl font-medium">
                  We help you navigate the complexities of the Indian tax
                  landscape with precision and confidence. Our approach ensures
                  proactive compliance while ethically optimizing your overall
                  tax position, covering both direct and indirect taxation.
                </p>
                <p className="text-slate-500 text-lg leading-relaxed max-w-xl font-medium">
                  Our experts provide strategic guidance on GST regulations,
                  corporate tax planning, and international taxation. With a
                  strong focus on TDS and TCS compliance, we minimize risks and
                  support sustainable financial growth for your business.
                </p>
              </div>

              <div className="mt-10">
                <h3 className="text-primary font-black uppercase text-[13px] mb-4">
                  Our Services Include:
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    "GST Compliance",
                    "Income Tax Filing",
                    "Corporate Tax Advisory",
                    "TDS & TCS Management",
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <CheckCircle2 size={14} />
                      </div>
                      <span className="text-secondary font-black uppercase text-[11px]">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:w-1/2 relative h-[250px] sm:h-[320px] lg:h-auto">
              <div className="relative h-full p-2 bg-slate-100 rounded-2xl rotate-3 hover:rotate-0 transition-transform duration-500 shadow-xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800"
                  alt="Tax Advisory"
                  className="w-full h-full object-cover rounded-xl"
                />
                <div className="absolute inset-0 bg-secondary/20 rounded-xl"></div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Taxation Grid */}
      <section className="py-24 bg-brand-bg">
        <Container>
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-black text-secondary uppercase  mb-6 ">
              Strategic <span className="text-primary ">Taxation.</span>
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed mb-8 font-medium">
              Navigating the complexities of direct and indirect taxes requires
              a balanced approach. We provide end-to-end support to ensure your
              business remains compliant while optimizing tax efficiency.
            </p>
            <div className="h-1.5 w-24 bg-primary mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {taxFeatures.map((tax, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02 }}
                className="p-10 bg-white rounded-2xl shadow-sm border border-slate-200 group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full -mr-20 -mt-20 group-hover:bg-primary/10 transition-colors"></div>
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-secondary text-white rounded-xl flex items-center justify-center mb-8 shadow-[0_10px_30px_rgba(15,23,42,0.2)]">
                    <tax.icon size={32} />
                  </div>
                  <h3 className="text-3xl font-black mb-8 ">{tax.title}</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {tax.items.map((item, j) => (
                      <li
                        key={j}
                        className="flex items-center gap-3 text-slate-600"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        <span className="font-bold">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Tax Litigation / Representation Call */}
      <section className="py-24 bg-secondary text-white relative overflow-hidden">
        <div className="absolute -bottom-1/2 -left-1/4 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px]"></div>
        <Container>
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-12 bg-white/[0.03] backdrop-blur-xl p-10 md:p-16 rounded-[2rem] border border-white/10 shadow-2xl">
            <div className="md:w-3/4">
              <div className="flex items-center gap-3 text-primary font-black uppercase  text-[10px] mb-6">
                <div className="w-10 h-[1px] bg-primary"></div>
                <Gavel size={18} /> Litigation Support
              </div>
              <h2 className="text-3xl md:text-5xl font-black mb-6 text-white ">
                Tax <span className="text-primary ">Litigation</span> & Appeals.
              </h2>
              <p className="text-slate-400 text-lg max-w-2xl leading-relaxed font-medium">
                Facing notices or assessments? Our experts provide robust
                representation before ITAT, Commissioner Appeals, and GST
                authorities.
              </p>
            </div>
            <div className="md:w-1/4 flex justify-end w-full">
              <Link
                to="/contact"
                className="w-full md:w-auto px-10 py-5 bg-primary text-white font-black rounded-full hover:bg-white hover:text-secondary transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-3 group uppercase text-[10px]"
              >
                Consult Now{" "}
                <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default TaxationService;
