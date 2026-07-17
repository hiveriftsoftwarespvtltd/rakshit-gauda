# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


   {/* Testimonials Section */}
      <section className="py-5 md:py-10 lg:py-15 bg-brand-bg/50 overflow-hidden relative">
        <Container>
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16 gap-6 text-center md:text-left">
            <div className="max-w-2xl">
              <span className="text-primary font-bold ">
                Trust & Excellence
              </span>
              <h2 className="text-4xl md:text-6xl font-black text-secondary  leading-tight">
                Success <span className="text-primary ">Stories</span>
              </h2>
            </div>
            {/* Slider Navigation */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => scroll("left")}
                className="w-14 h-14 rounded-full border-2 border-slate-200 flex items-center justify-center text-secondary hover:bg-primary hover:border-primary hover:text-white transition-all shadow-sm bg-white"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={() => scroll("right")}
                className="w-14 h-14 rounded-full border-2 border-slate-200 flex items-center justify-center text-secondary hover:bg-primary hover:border-primary hover:text-white transition-all shadow-sm bg-white"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>

          <div className="relative group">
            <div
              ref={scrollContainerRef}
              className="flex gap-8 overflow-x-auto pb-12 snap-x snap-mandatory no-scrollbar -mx-4 px-4 scroll-smooth"
            >
              {testimonials.map((t, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex-shrink-0 w-full md:w-[calc(50%-16px)] lg:w-[calc(33.333%-22px)] snap-center"
                >
                  <div className="bg-white p-10 rounded-2xl border-l-8 border-primary shadow-xl hover:shadow-2xl transition-all duration-500 h-full flex flex-col relative overflow-hidden group/card">
                    <div className="flex justify-between items-center mb-8">
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={14}
                            className="fill-primary text-primary"
                          />
                        ))}
                      </div>
                      <div className="flex items-center gap-1.5 text-[9px] font-bold uppercase  text-ca-green bg-ca-green/5 px-2.5 py-1 rounded-full border border-ca-green/10">
                        <div className="w-1.5 h-1.5 bg-ca-green rounded-full"></div>
                        Verified Client
                      </div>
                    </div>
                    <p className="text-slate-600 font-medium  mb-10 grow leading-relaxed relative z-10 text-lg">
                      "{t.text}"
                    </p>
                    <div className="flex items-center gap-5 border-t border-slate-50 pt-8 mt-auto">
                      {/* Monogram Badge instead of Image */}
                      <div
                        className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-white text-xl shadow-lg transform group-hover/card:rotate-6 transition-transform ${i % 2 === 0 ? "bg-secondary" : "bg-primary"}`}
                      >
                        {t.name[0]}
                      </div>
                      <div>
                        <p className="font-black text-secondary text-base">
                          {t.name}
                        </p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <p className="text-[10px] uppercase font-bold text-slate-400  ">
                            {t.role}
                          </p>
                          <div className="w-1 h-1 bg-slate-200 rounded-full"></div>
                          <p className="text-[10px] uppercase font-bold text-primary ">
                            {t.city}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Testimonial Dots */}
          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  if (scrollContainerRef.current) {
                    const cardWidth =
                      scrollContainerRef.current.scrollWidth /
                      testimonials.length;
                    scrollContainerRef.current.scrollTo({
                      left: idx * cardWidth,
                      behavior: "smooth",
                    });
                    setActiveTestimonial(idx);
                  }
                }}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${activeTestimonial === idx ? "bg-primary scale-125 shadow-[0_0_10px_rgba(31,162,200,0.5)]" : "bg-slate-300"}`}
              />
            ))}
          </div>
        </Container>
      </section>