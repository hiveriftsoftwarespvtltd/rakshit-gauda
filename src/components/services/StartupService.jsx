import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Lightbulb,
  TrendingUp,
  Handshake,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../Container";

const StartupService = () => {
  const points = [
    "Company / LLP / OPC Incorporation",
    "Secretarial & Statutory Compliances",
    "Strategic SOP & System Setup",
    "Monthly Taxation & GST Filings",
    "Project Planning & Feasibility Studies",
  ];

  return (
    <div id="startup" className="bg-white text-secondary">
      {/* Dynamic Mini Hero */}
      <section className="py-24 bg-brand-bg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 rounded-l-full blur-3xl"></div>
        <Container>
          <div className="flex flex-col lg:flex-row gap-20 items-stretch relative z-10">
            <div className="lg:w-1/2 flex flex-col justify-center">
              <span className="text-primary font-bold uppercase text-[10px] mb-4 block">
                Venture Incubation
              </span>
              <div className="space-y-6 mb-12">
                <p className="text-slate-500 text-lg leading-relaxed max-w-xl font-medium">
                  Turn your vision into a structured, compliant, and scalable
                  business. We simplify regulatory complexities so you can stay
                  focused on building and growing your venture.
                </p>
                <p className="text-slate-500 text-lg leading-relaxed max-w-xl font-medium border-l-4 border-primary/20 pl-6 italic">
                  Our advisory services provide the strategic foundation needed
                  to launch, operate, and scale with confidence. From
                  structuring your business to ensuring ongoing compliance, we
                  help you stay investor-ready at every stage.
                </p>
              </div>

              {/* <div className="bg-white p-8 rounded-3xl shadow-[0_20px_50px_-20px_rgba(14,42,94,0.1)] border border-slate-100 flex items-center gap-8 group">
                <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
                  <Lightbulb size={40} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-black text-secondary text-2xl mb-1">
                    New Age Business
                  </h4>
                  <p className="text-slate-400 font-bold uppercase text-[11px]">
                    One-stop ecosystem for entrepreneurs.
                  </p>
                </div>
              </div> */}
             
              <div className="mt-10">
  <h3 className="text-primary font-black uppercase text-[13px] mb-4">
    What We Deliver:
  </h3>

  <div className="grid grid-cols-2 gap-4">
    {[
      "Business Registration & Structuring",
      "Compliance & Regulatory Support",
      "Startup Financial Planning",
      "Investor Readiness & Pitch Support",
      "Growth & Scaling Strategy"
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

            <div className="lg:w-1/2 relative h-[250px] sm:h-[320px] lg:h-auto group">
              <div className="relative h-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&q=80&w=1200"
                  alt="Entrepreneurship"
                  className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute bottom-10 left-10 text-white opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0">
                  <p className="text-3xl font-black ">
                    Ignite <span className="text-primary ">Growth</span>
                  </p>
                  <p className="text-sm text-slate-300">
                    Scale without compliance barriers.
                  </p>
                </div>
              </div>
              {/* Floating elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary rounded-3xl -z-10 animate-bounce-slow opacity-20"></div>
            </div>
          </div>
        </Container>
      </section>

      {/* Services Checklist */}
      <section className="py-24 bg-white">
        <Container>
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            <div className="lg:w-1/2">
              <h2 className="text-4xl md:text-6xl font-black text-secondary leading-tight mb-6 ">
                Full-Stack <span className="text-primary ">Compliance.</span>
              </h2>
              <p className="text-slate-500 text-lg leading-relaxed mb-10 font-medium">
                Launching a venture is bold; sustaining it requires structure.
                We provide the full-stack compliance and strategic framework
                that allows founders to scale without regulatory friction.
              </p>
              <div className="grid grid-cols-1 gap-4">
                {points.map((point, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ x: 10 }}
                    className="flex items-center gap-4 p-5 bg-brand-bg rounded-xl border border-slate-100 hover:border-primary/20 hover:bg-white transition-all cursor-default group"
                  >
                    <CheckCircle2
                      className="text-primary group-hover:scale-110 transition-transform"
                      size={24}
                    />
                    <span className="font-bold text-secondary/80 text-lg">
                      {point}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="lg:w-1/2">
              <div className="grid grid-cols-2 gap-6 p-4 md:p-6 bg-brand-bg rounded-[2rem] border border-slate-100">
                {/* Left Column */}
                <div className="space-y-6">
                  <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100 text-center group hover:border-primary transition-all cursor-default">
                    <div className="w-12 h-12 md:w-16 md:h-16 mx-auto bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform mb-4 md:mb-6">
                      <TrendingUp size={28} className="stroke-[1.5]" />
                    </div>
                    <p className="font-extrabold text-secondary text-base md:text-xl mb-1">
                      Scale Up
                    </p>
                    <p className="text-[9px] md:text-[11px] uppercase font-bold  text-slate-400">
                      Growth Focused
                    </p>
                  </div>

                  <Link
                    to="/contact"
                    className="bg-secondary p-8 rounded-2xl shadow-xl text-center flex flex-col items-center justify-center h-40 md:h-48 group hover:bg-primary transition-all cursor-pointer relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-white/5 group-hover:opacity-0 transition-opacity"></div>
                    <p className="font-black text-white text-2xl md:text-3xl mb-4   relative z-10">
                      START <br />
                      NOW
                    </p>
                    <div className="w-10 h-10 border border-white/20 text-white rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-primary transition-all relative z-10">
                      <ArrowRight size={18} />
                    </div>
                  </Link>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  <div className="h-40 md:h-56 rounded-2xl overflow-hidden border-4 border-white shadow-lg relative group">
                    <img
                      src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=400"
                      alt="Startup Team"
                      className="w-full h-full object-cover  transition-transform duration-700 group-hover:scale-110 group-hover:grayscale-0"
                    />
                    <div className="absolute inset-0 bg-secondary/20 group-hover:bg-transparent transition-colors"></div>
                  </div>

                  <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100 text-center group hover:border-primary transition-all cursor-default">
                    <div className="w-12 h-12 md:w-16 md:h-16 mx-auto bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform mb-4 md:mb-6">
                      <ShieldCheck size={28} className="stroke-[1.5]" />
                    </div>
                    <p className="font-extrabold text-secondary text-base md:text-xl mb-1">
                      Risk Ready
                    </p>
                    <p className="text-[9px] md:text-[11px] uppercase font-bold  text-slate-400">
                      100% Compliant
                    </p>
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

export default StartupService;
