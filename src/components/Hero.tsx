import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Phone } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white">
      {/* Background Subtle Gradient */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_70%_30%,#F5F5F7_0%,transparent_70%)]" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-3 mb-8">
            <div className="h-[1px] w-12 bg-accent" />
            <span className="text-[10px] font-accent font-bold tracking-[0.3em] uppercase text-accent">
              Excellence in Dentistry
            </span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-display font-medium text-primary leading-[1.05] mb-8 text-balance">
            The Art of <br />
            <span className="italic font-normal">Precision</span> Care.
          </h1>
          
          <p className="text-xl text-slate-500 mb-12 max-w-xl leading-relaxed font-light">
            Denset Multispeciality brings a new era of dental luxury to Indore. Where clinical mastery meets unparalleled patient comfort.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <a href="#contact" className="btn-premium w-full sm:w-auto flex items-center justify-center gap-3 group">
              Reserve Appointment
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="tel:+916267171819" className="btn-premium-outline w-full sm:w-auto flex items-center justify-center gap-3">
              <Phone size={14} />
              Speak with us
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 relative"
        >
          <div className="relative aspect-[4/5] rounded-t-[200px] rounded-b-2xl overflow-hidden shadow-[0_40px_80px_-15px_rgba(0,0,0,0.15)]">
            <img 
              src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1074&auto=format&fit=crop" 
              alt="Luxury Dental Suite" 
              className="w-full h-full object-cover scale-105 hover:scale-100 transition-transform duration-[2s]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
          </div>
          
          {/* Floating Minimal Badge */}
          <div className="absolute -bottom-8 -left-8 bg-white p-8 shadow-2xl border border-slate-100 hidden md:block">
            <p className="text-4xl font-display font-bold text-primary mb-1">5.0</p>
            <p className="text-[10px] font-accent font-bold uppercase tracking-[0.2em] text-accent">Excellence Score</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
