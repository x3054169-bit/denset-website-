import React from 'react';
import { motion } from 'motion/react';
import { 
  Activity, 
  Sparkles, 
  Shield, 
  Stethoscope, 
  HeartPulse 
} from 'lucide-react';

const services = [
  {
    title: "Root Canal Treatment",
    desc: "Precision endodontic care to save your natural teeth with minimal discomfort.",
    icon: <Activity className="text-accent" />,
    img: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=1074&auto=format&fit=crop"
  },
  {
    title: "Cosmetic Dentistry",
    desc: "Transform your smile with veneers, whitening, and smile design procedures.",
    icon: <HeartPulse className="text-accent" />,
    img: "https://images.unsplash.com/photo-1667133295352-ef4c83620e8e?q=80&w=729&auto=format&fit=crop"
  },
  {
    title: "Dental Crowns",
    desc: "High-quality, durable crowns designed to restore function and aesthetics.",
    icon: <Shield className="text-accent" />,
    img: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=1470&auto=format&fit=crop"
  }
];

const Services = () => {
  return (
    <section id="services" className="section-padding bg-secondary">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="h-[1px] w-8 bg-accent" />
            <span className="text-[10px] font-accent font-bold tracking-[0.3em] uppercase text-accent">
              Specialized Care
            </span>
            <div className="h-[1px] w-8 bg-accent" />
          </div>
          <h3 className="text-4xl md:text-6xl font-display font-medium text-primary leading-tight">
            Our <span className="italic font-normal">Curated</span> Services
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="group"
            >
              <div className="relative aspect-[3/4] overflow-hidden mb-8 rounded-2xl shadow-xl">
                <img 
                  src={service.img} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.5s]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-500" />
                
                {/* Floating Icon */}
                <div className="absolute bottom-6 left-6 w-12 h-12 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg">
                  {React.cloneElement(service.icon as React.ReactElement, { size: 20 })}
                </div>
              </div>
              
              <h4 className="text-2xl font-display font-bold text-primary mb-4 group-hover:text-accent transition-colors">
                {service.title}
              </h4>
              <p className="text-slate-500 text-sm leading-relaxed mb-6 font-light">
                {service.desc}
              </p>
              <a href="#contact" className="text-[10px] font-accent font-bold uppercase tracking-[0.2em] text-primary border-b border-primary/10 pb-1 hover:border-accent hover:text-accent transition-all">
                Learn More
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
