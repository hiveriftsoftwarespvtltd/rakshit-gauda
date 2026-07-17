import React from "react";
import { motion } from "framer-motion";
import {
  Settings,
  Workflow,
  Layers,
  BarChart,
  Zap,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../Container";

const ProcessService = () => {
  const steps = [
    {
      title: "Audit & Analysis",
      desc: "Deep diving into your current workflows to identify hidden bottlenecks.",
      icon: Layers,
    },
    {
      title: "SOP Architecture",
      desc: "Designing robust, step-by-step frameworks that ensure consistency.",
      icon: Settings,
    },
    {
      title: "System Deployment",
      desc: "Training your team and implementing new digital infrastructure.",
      icon: Workflow,
    },
    {
      title: "Efficiency Audit",
      desc: "Continuous monitoring to ensure the systems run like clockwork.",
      icon: BarChart,
    },
  ];

  return (
    <div id="process" className="bg-white text-secondary">
      {/* Header Section - Clean White Transform */}
      <section className="py-5 md:py-10 lg:py-15 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_70%_50%,rgba(31,162,200,0.05),transparent)] pointer-events-none"></div>
        <Container className="relative z-10">
          <div className="max-w-4xl">
            <span className="text-primary font-black uppercase text-[10px] mb-4 block">
              Operational Excellence
            </span>
            <p className="text-slate-500 text-xl leading-relaxed max-w-2xl font-medium">
              We transform people-dependent operations into efficient,
              system-driven organizations through the design and implementation
              of robust Standard Operating Procedures (SOPs). Our structured
              approach streamlines workflows, enhances consistency, and reduces
              operational risks—enabling your business to scale with clarity,
              control, and efficiency.
            </p>
          </div>

          <div className="mt-10">
            <h3 className="text-primary font-black uppercase text-[13px] mb-4">
              What We Deliver:
            </h3>

            <div className="grid grid-cols-2 gap-4">
              {[
                "SOP Development & Documentation",
                "Workflow Optimization",
                "Process Standardization",
                "Operational Efficiency Improvement",
                "Scalable Systems Design",
              ].map((item, i) => (
                <div key={i} className="flex items-center ">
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
        </Container>
        <div className="absolute bottom-0 right-0 p-20 hidden lg:block opacity-10">
          <Settings className="w-80 h-80 animate-spin-slow text-primary" />
        </div>
      </section>

      {/* Workflow Visualization */}
      <section className="py-24 bg-brand-bg">
        <Container>
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-black text-secondary uppercase  mb-6 ">
              Strategic <span className="text-primary ">Workflow.</span>
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed mb-8 font-medium">
              Efficiency is not an accident; it is the result of intelligent
              design. We help you build scalable operations by documenting,
              streamlining, and automating your core business processes.
            </p>
            <div className="h-1.5 w-24 bg-primary mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative">
            {/* Desktop Connector Line */}
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 -translate-y-12 -z-0"></div>

            {steps.map((step, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="relative z-10 text-center group"
              >
                <div className="w-24 h-24 rounded-2xl bg-white shadow-xl flex items-center justify-center mx-auto mb-8 border border-slate-100 group-hover:border-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
                  <step.icon size={36} />
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 group-hover:shadow-xl transition-shadow">
                  <h4 className="font-black text-secondary text-lg mb-3 ">
                    {step.title}
                  </h4>
                  <p className="text-slate-500  leading-relaxed">{step.desc}</p>
                </div>
                {/* Step indicator on card */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-primary text-white font-black text-xs flex items-center justify-center shadow-lg">
                  0{i + 1}
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Infrastructure Call-to-Action */}
      <section className="py-24 bg-white">
        <Container>
          <div className="flex flex-col lg:flex-row bg-slate-100 rounded-2xl overflow-hidden shadow-2xl border border-slate-200">
            <div className="lg:w-1/2 p-12 md:p-16">
              <div className="flex items-center gap-3 text-primary font-bold uppercase  text-[10px] mb-6">
                <Zap size={18} /> Scalability Framework
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-secondary mb-8 ">
                Build for <br />
                the <span className="text-primary ">Next Level</span>
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-10">
                SOPs are the backbone of any scalable enterprise. we specialize
                in building the digital and operational infrastructure that
                allows founders to step away from daily management.
              </p>
              <div className="space-y-4">
                {[
                  "Accountability Charts",
                  "Checklist Systems",
                  "Reporting Dashboards",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4">
                    <CheckCircle2 className="text-primary" size={20} />
                    <span className="font-bold text-secondary">{item}</span>
                  </div>
                ))}
              </div>
              <Link
                to="/contact"
                className="mt-12 w-full sm:w-auto px-10 py-5 bg-secondary text-white font-black rounded-xl hover:bg-primary transition-all flex items-center justify-center gap-3 group text-center"
              >
                OPTIMIZE NOW{" "}
                <ChevronRight className="group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>
            <div className="lg:w-1/2 relative bg-secondary h-[250px] lg:h-auto">
              <img
                src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=800"
                alt="Infrastructure"
                className="w-full h-full object-cover opacity-50 "
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="p-8 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 text-center">
                  <p className="text-6xl font-black text-primary mb-2">2X</p>
                  <p className="text-white font-bold uppercase text-xs">
                    Efficiency Boost
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default ProcessService;
