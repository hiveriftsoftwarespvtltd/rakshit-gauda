import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Clock, Globe, ArrowUpRight } from 'lucide-react';
import axios from 'axios';
import Swal from 'sweetalert2';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import SEO from '../components/SEO';

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post('http://192.168.0.112:4000/contact', formData);
      
      if (response.status === 200 || response.status === 201) {
        Swal.fire({
          icon: 'success',
          title: 'Message Sent!',
          text: 'Thank you for reaching out. Our team will contact you shortly.',
          confirmButtonColor: '#1FA2C8',
          background: '#fff',
          customClass: {
            popup: 'rounded-2xl',
            confirmButton: 'rounded-xl px-8 py-3'
          }
        });
        setFormData({ fullName: '', email: '', phone: '', message: '' });
      }
    } catch (error) {
      console.error('Error sending message:', error);
      Swal.fire({
        icon: 'error',
        title: 'Submission Failed',
        text: 'Something went wrong while sending your message. Please try again later.',
        confirmButtonColor: '#0F172A',
        background: '#fff',
        customClass: {
          popup: 'rounded-2xl',
          confirmButton: 'rounded-xl px-8 py-3'
        }
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <SEO 
        title="Contact Us" 
        description="Get in touch with Rakshit Gowda & Associates. Visit our Mumbai office at Chembur Naka or call us at +91 7302164148 for professional financial consultation."
      />
      {/* Header */}
      <section className="relative bg-secondary pt-32 pb-24 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000" 
            alt="Corporate Office" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/80 to-transparent"></div>
        </div>

        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl"
          >
            <span className="text-primary font-bold uppercase text-xs mb-4 block ">
             Contact Us
            </span>
            <h1 className="text-5xl md:text-7xl font-black mb-8  leading-tight text-white">
              Let’s Build Your Financial Success <span className="text-primary ">Together</span>
            </h1>
            <p className="text-slate-400 text-xl leading-relaxed max-w-2xl">
             Whether you need tax advisory, audit support, Virtual CFO services, or funding assistance, we are here to help. <br />
Get in touch with our team for expert financial guidance tailored to your business needs.

            </p>
          </motion.div>
        </Container>
      </section>

      {/* Main Contact Section */}
      <section className="py-24 bg-white">
        <Container>
          <div className="flex flex-col lg:flex-row gap-16">
            {/* Left: Contact Info Cards */}
            <div className="lg:w-1/3 space-y-6">
              {[
                { 
                  icon: MapPin, 
                  title: "Head Office", 
                  content: "11 Purshottam Niwas, Opp Chembur Fire Brigade, Mumbai 400071",
                  sub: "Visit our base of operations" 
                },
                { 
                  icon: Phone, 
                  title: "Phone Support", 
                  content: "+91 7302164148",
                  sub: "Available Mon-Sat, 10am-7pm" 
                },
                { 
                  icon: Mail, 
                  title: "Email Inquiries", 
                  content: "rakshit@rakshitgowda.com",
                  sub: "Response within 24 hours" 
                }
              ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ x: 10 }}
                  className="p-8 bg-brand-bg rounded-2xl border border-slate-100 hover:border-primary/20 transition-all group"
                >
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                    <item.icon size={24} />
                  </div>
                  <h4 className="text-xs font-black text-primary uppercase  mb-2">{item.title}</h4>
                  <p className="text-secondary font-bold text-lg leading-tight mb-2 ">{item.content}</p>
                  <p className="text-slate-400 text-sm! font-medium">{item.sub}</p>
                </motion.div>
              ))}
            </div>

            {/* Right: Premium Form */}
            <div className="lg:w-2/3">
              <div className="bg-white p-10 md:p-16 rounded-2xl shadow-2xl border border-slate-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full"></div>
                
                <h3 className="text-3xl font-black text-secondary mb-10 ">
                  Drop us a <span className="text-primary ">Line</span>
                </h3>

                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-slate-400 uppercase pl-1">Full Name</label>
                       <input 
                        type="text" 
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                        className="w-full px-6 py-4 rounded-xl bg-slate-50 border border-slate-100 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-slate-400 uppercase pl-1">Email Address</label>
                       <input 
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-6 py-4 rounded-xl bg-slate-50 border border-slate-100 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                        placeholder="Enter your email address"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                     <label className="text-[10px] font-black text-slate-400 uppercase pl-1">Phone Number</label>
                     <input 
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-6 py-4 rounded-xl bg-slate-50 border border-slate-100 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
                      placeholder="+91 00000 00000"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase pl-1">Your Message</label>
                    <textarea 
                      rows="5" 
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className="w-full px-6 py-4 rounded-xl bg-slate-50 border border-slate-100 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium resize-none"
                      placeholder="Tell us about your requirements..."
                    ></textarea>
                  </div>

                  <button 
                    type="submit" 
                    disabled={loading}
                    className={`w-full py-5 text-white font-black rounded-xl transition-all flex items-center justify-center gap-3 shadow-xl ${loading ? 'bg-slate-400 cursor-not-allowed' : 'bg-secondary hover:bg-primary hover:scale-[1.01] shadow-secondary/10'}`}
                  >
                    {loading ? 'SENDING...' : 'SEND MESSAGE'}
                    {!loading && <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Map Section */}
      <section className="pb-24 bg-white">
        <Container>
           <div className="relative rounded-2xl overflow-hidden shadow-2xl border-8 border-white group">
              <div className="absolute inset-0 bg-secondary/10 pointer-events-none group-hover:opacity-0 transition-opacity"></div>
              <div className="h-[500px] w-full bg-slate-200">
                 <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.603372223403!2d72.90159421532456!3d19.03719018711099!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c8abb3646f97%3A0xe67195d522501487!2sChembur%20Naka!5e0!3m2!1sen!2sin!4v1655000000000!5m2!1sen!2sin" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen="" 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Office Location"
                 ></iframe>
              </div>
              
              <div className="absolute bottom-8 right-8 p-6 bg-white rounded-xl shadow-2xl border border-slate-100 max-w-xs hidden md:block">
                 <div className="flex items-center gap-3 text-primary font-black uppercase text-[10px] mb-4">
                    <MapPin size={16} /> Office Location
                 </div>
                 <p className="text-secondary font-bold text-sm mb-2 ">Chembur Naka, Mumbai</p>
                 <p className="text-slate-400 text-xs">Come visit us for a detailed consultation regarding your financial goals.</p>
              </div>
           </div>
        </Container>
      </section>
    </motion.div>
  );
};

export default Contact;
