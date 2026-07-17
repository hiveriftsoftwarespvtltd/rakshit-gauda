import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowUpRight, Filter, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import Container from '../components/Container';
import ContactCTA from '../components/ContactCTA';
import SEO from '../components/SEO';

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Taxation", "Audit", "Advisory", "Business"];

  const blogPosts = [
    {
      id: 1,
      title: "Essential GST Updates for Businesses in 2024",
      excerpt: "Deep dive into the latest GST amendments and how they impact your compliance strategy. Stay ahead of regulatory changes with our expert analysis.",
      category: "Taxation",
      date: "April 18, 2024",
      author: "Admin",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 2,
      title: "Strategic Financial Planning for Modern Startups",
      excerpt: "Scaling a startup requires more than just capital. Learn how strategic financial planning and virtual CFO services can accelerate your growth.",
      category: "Advisory",
      date: "April 15, 2024",
      author: "Admin",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 3,
      title: "Conducting Effective Internal Audits",
      excerpt: "Internal audits are a tool for growth, not just compliance. Discover how to build a robust internal audit framework for your organization.",
      category: "Audit",
      date: "April 12, 2024",
      author: "Admin",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800"
    }
  ];

  const filteredPosts = activeCategory === "All" 
    ? blogPosts 
    : blogPosts.filter(post => post.category === activeCategory);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <SEO 
        title="Insights & Blog" 
        description="Explore the latest financial insights, tax advisory, and audit best practices from our expert team."
      />

      {/* Hero Header */}
      <section className="py-24 bg-secondary relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 mix-blend-overlay"></div>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-[120px]"></div>
        <Container className="relative z-10">
          <div className="max-w-3xl">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="section-label text-primary"
            >
              Knowledge Hub
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-black text-white mb-8 leading-tight"
            >
              Our <span className="text-primary ">Insights</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-slate-300 text-xl leading-relaxed"
            >
              Expert perspectives on the ever-evolving landscape of taxation, audit, and business advisory.
            </motion.p>
          </div>
        </Container>
      </section>

      {/* Category Bar */}
      <section className="bg-white border-b border-slate-100 py-8 sticky top-[72px] z-40 shadow-sm">
        <Container>
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 mr-4 text-secondary font-black uppercase text-[10px]">
              <Filter size={16} className="text-primary" />
              <span>Categories:</span>
            </div>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-xs font-bold uppercase transition-all ${
                  activeCategory === cat
                    ? "bg-primary text-white shadow-lg shadow-primary/20 scale-105"
                    : "bg-brand-bg text-secondary hover:bg-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Container>
      </section>

      {/* Blog Feed */}
      <section className="py-24">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {filteredPosts.map((post, idx) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border border-slate-100 group flex flex-col h-full"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-md text-secondary text-[10px] font-black uppercase px-3 py-1.5 rounded-lg shadow-lg border border-slate-100">
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400 uppercase mb-6">
                    <div className="flex items-center gap-1.5 ">
                      <Calendar size={14} className="text-primary" />
                      {post.date}
                    </div>
                    <div className="w-1 h-1 bg-slate-300 rounded-full"></div>
                    <div className="flex items-center gap-1.5">
                      <Clock size={14} className="text-primary" />
                      {post.readTime}
                    </div>
                  </div>

                  <h3 className="text-2xl font-black text-secondary mb-4 leading-tight group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-slate-500 text-base leading-relaxed mb-8 line-clamp-3">
                    {post.excerpt}
                  </p>

                  <div className="mt-auto pt-8 border-t border-slate-50">
                    <Link to={`/blog/${post.id}`} className="flex items-center justify-between group/link">
                      <span className="text-secondary font-black uppercase text-xs">Read Full Article</span>
                      <div className="w-10 h-10 rounded-full bg-brand-bg flex items-center justify-center text-primary group-hover/link:bg-primary group-hover/link:text-white transition-all">
                        <ArrowUpRight size={20} />
                      </div>
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mt-20 text-center">
             <button className="px-12 py-5 bg-secondary text-white font-bold rounded-2xl hover:bg-primary transition-all shadow-xl active:scale-95 uppercase text-xs">
                Load More Articles
             </button>
          </div>
        </Container>
      </section>

      {/* Subscription Section */}
      <section className="py-24 bg-white border-t border-slate-100">
        <Container>
           <div className="max-w-4xl mx-auto bg-brand-bg rounded-2xl p-12 md:p-20 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-primary"></div>
              <h2 className="text-4xl md:text-5xl font-black text-secondary mb-6">Subscribe to our Insights</h2>
              <p className="text-slate-500 text-lg md:text-xl mb-12 max-w-2xl mx-auto">
                 Stay informed with monthly updates on taxation laws, audit standards, and strategic financial advice.
              </p>
              <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                 <input 
                  type="email" 
                  placeholder="Your Email Address" 
                  className="flex-grow px-8 py-4 rounded-xl border border-slate-200 focus:outline-none focus:border-primary transition-all"
                 />
                 <button className="bg-primary text-white font-black uppercase text-xs px-10 py-4 rounded-xl hover:bg-secondary transition-all shadow-lg active:scale-95">
                    Subscribe
                 </button>
              </form>
           </div>
        </Container>
      </section>
      <ContactCTA />
    </motion.div>
  );
};

export default Blog;
