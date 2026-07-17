import React from "react";

import { motion } from "framer-motion";
import {
  Rocket,
  BarChart3,
  PieChart,
  Calculator,
  TrendingUp,
  Cpu,
  Globe,
  CheckCircle,
  CheckCircle2,
} from "lucide-react";
import Container from "../Container";

const FinancialService = () => {
  const cfoServices = [
    {
      title: "Virtual CFO",
      icon: Rocket,
      desc: "High-level strategic financial leadership without the full-time overhead.",
    },
    {
      title: "Cash Flow Management",
      icon: BarChart3,
      desc: "Optimizing liquidity to ensure your business always has the capital for growth.",
    },
    {
      title: "MIS & Reporting",
      icon: PieChart,
      desc: "Real-time, data-driven insights that simplify complex financial decisions.",
    },
    {
      title: "Budgeting & Forecasting",
      icon: Calculator,
      desc: "Precision planning that prepares your business for market volatility.",
    },
  ];

  return (
    <div id="financial" className="bg-white text-secondary">
      {/* Dynamic Mini Hero */}
      <section className="py-24 bg-brand-bg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 rounded-l-full blur-3xl"></div>
        <Container>
          <div className="flex flex-col lg:flex-row gap-20 items-stretch relative z-10">
            <div className="lg:w-1/2 flex flex-col justify-center">
              <span className="text-primary font-bold uppercase text-[10px] mb-4 block">
                Growth Engine
              </span>
              <div className="space-y-6 mb-12">
                <p className="text-slate-500 text-lg leading-relaxed max-w-xl font-medium">
                  We transform your financial data into a strategic asset that
                  drives informed decision-making and sustainable growth. Our
                  advisory services provide clear, actionable insights to help
                  your business scale efficiently while staying resilient in a
                  dynamic market.{" "}
                </p>
                <p className="text-slate-500 text-lg leading-relaxed max-w-xl font-medium border-l-4 border-primary/20 pl-6 italic">
                  Our approach combines deep financial analysis with
                  forward-looking strategy, enabling you to identify hidden
                  growth opportunities and optimize overall performance. We help
                  you turn complex numbers into meaningful business
                  decisions.{" "}
                </p>
              </div>

              {/* <div className="grid grid-cols-2 gap-8 bg-white p-8 rounded-3xl shadow-[0_20px_50px_-20px_rgba(14,42,94,0.1)] border border-slate-100">
                <div className="flex flex-col">
                  <span className="text-5xl font-black text-secondary ">
                    10+
                  </span>
                  <span className="text-[11px] uppercase font-black text-slate-400 mt-2">
                    Years Expert
                  </span>
                </div>
                <div className="flex flex-col border-l border-slate-100 pl-8">
                  <span className="text-5xl font-black text-primary ">
                    500+
                  </span>
                  <span className="text-[11px] uppercase font-black text-slate-400 mt-2">
                    Strategy Sessions
                  </span>
                </div>
              </div> */}
              <div className="mt-10">
                <h3 className="text-primary font-black uppercase text-[13px] mb-4">
                  Our Approach Includes:
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    "Financial Planning & Analysis",
                    "Business Growth Strategy",
                    "Risk Assessment & Mitigation",
                    "Performance Optimization",
                    "Strategic Decision Support",
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <CheckCircle2 size={14} />
                      </div>
                      <span className="text-secondary font-bold uppercase text-[11px]">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:w-1/2 relative min-h-[500px]">
              <div className="grid grid-cols-2 gap-4 h-full">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  className="bg-white p-6 rounded-2xl shadow-xl border border-slate-100 mt-12 flex flex-col justify-center text-center"
                >
                  <div className="w-16 h-16 mx-auto bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6">
                    <TrendingUp size={32} />
                  </div>
                  <p className="font-black text-secondary text-xl">
                    ROI Driven
                  </p>
                  <p className="text-[10px] text-slate-400 uppercase mt-2 font-bold">
                    Strategic Consult
                  </p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  className="bg-secondary p-8 rounded-2xl shadow-2xl text-white flex flex-col justify-center"
                >
                  <Cpu className="text-primary mb-8 animate-pulse" size={40} />
                  <p className="text-3xl font-black mb-3 leading-tight">
                    Data First
                  </p>
                  <p className="text-slate-400 font-medium">
                    AI-Powered Financial Insights & Analytics
                  </p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  className="col-span-2 bg-white rounded-3xl overflow-hidden shadow-2xl border-4 border-white h-full max-h-[300px]"
                >
                  <img
                    src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
                    alt="Growth"
                    className="w-full h-full object-cover transition-all duration-700 hover:scale-110"
                  />
                </motion.div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Advisory Grid */}
      <section className="py-24 bg-white">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {cfoServices.map((item, index) => (
              <motion.div key={index} whileHover={{ y: -10 }} className="group">
                <div className="h-full p-8 bg-brand-bg rounded-2xl border border-slate-100 hover:border-primary/20 hover:shadow-2xl transition-all duration-500">
                  <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-primary mb-6 transition-transform group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                    <item.icon size={28} />
                  </div>
                  <h3 className="text-xl font-black text-secondary mb-4 ">
                    {item.title}
                  </h3>
                  <p className="text-slate-500  leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Corporate Strategy Block */}
      <section className="py-24 bg-secondary overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-primary"></div>
        <Container>
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-6 ">
                Corporate <span className="text-primary ">Strategy</span>{" "}
                Center.
              </h2>
              <p className="text-slate-400 text-lg mb-10 leading-relaxed font-medium">
                Strategic financial leadership is the catalyst for business
                scaling. Our advisory services provide the data-driven clarity
                needed to make confident decisions for your enterprise's future.
              </p>
              <div className="space-y-6">
                {[
                  {
                    title: "Capital Structuring",
                    desc: "Debt-Equity optimization for cost reduction.",
                  },
                  {
                    title: "Risk Mitigation",
                    desc: "Advanced internal control frameworks.",
                  },
                  {
                    title: "MIS Excellence",
                    desc: "Custom dashboards for real-time visibility.",
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex gap-6 p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center text-primary font-black group-hover:bg-primary group-hover:text-white transition-all">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-xl mb-1">
                        {item.title}
                      </h4>
                      <p className="text-slate-400 ">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="relative z-10 p-12 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl text-center">
                <Globe className="w-20 h-20 text-primary mx-auto mb-8 animate-spin-slow" />
                <h3 className="text-3xl font-black text-white mb-4 ">
                  Global Standards
                </h3>
                <p className="text-slate-400 mb-8 max-w-sm mx-auto">
                  Operating with international best practices to give your local
                  business a global edge.
                </p>
                <div className="inline-flex items-center gap-2 text-primary font-black uppercase text-xs group cursor-pointer hover:gap-4 transition-all">
                  LEARN MORE <CheckCircle size={14} />
                </div>
              </div>
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl"></div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default FinancialService;
