import React from 'react';
import { motion } from 'motion/react';
import { Award, UserCheck, Sparkles, Heart, ThumbsUp } from 'lucide-react';

const WhyChooseUs = () => {
  const reasons = [
    {
      title: "Clinical Mastery",
      desc: "Our specialists combine years of experience with advanced digital diagnostics.",
      icon: <Award className="text-accent" size={20} />
    },
    {
      title: "Bespoke Experience",
      desc: "Every treatment plan is as unique as your smile, tailored for your comfort.",
      icon: <UserCheck className="text-accent" size={20} />
    },
    {
      title: "Luxury Environment",
      desc: "A serene, private space designed to put your mind at absolute ease.",
      icon: <Sparkles className="text-accent" size={20} />
    }
  ];

  return (
    <section id="why-us" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="h-[1px] w-8 bg-accent" />
            <span className="text-[10px] font-accent font-bold tracking-[0.3em] uppercase text-accent">
              The Denset Standard
            </span>
          </div>
          
          <h3 className="text-4xl md:text-6xl font-display font-medium text-primary mb-12 leading-tight">
            Redefining the <br />
            <span className="italic font-normal">Dental</span> Journey.
          </h3>
          
          <div className="space-y-10">
            {reasons.map((reason, i) => (
              <div key={i} className="flex gap-8 group">
                <div className="flex-shrink-0 w-10 h-10 border border-accent/20 rounded-full flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-all duration-500">
                  {React.cloneElement(reason.icon as React.ReactElement, { className: "group-hover:text-white transition-colors" })}
                </div>
                <div>
                  <h4 className="text-xl font-display font-bold text-primary mb-2">{reason.title}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed font-light">{reason.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="relative">
          <div className="rounded-2xl overflow-hidden shadow-2xl aspect-square">
            <img 
              src="https://images.unsplash.com/photo-1667133295308-9ef24f71952e?q=80&w=757&auto=format&fit=crop" 
              alt="Patient Care" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          
          {/* Floating Image Overlay */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 1 }}
            className="absolute -bottom-12 -left-12 w-2/3 rounded-2xl overflow-hidden shadow-2xl border-8 border-white hidden md:block"
          >
            <img 
              src="https://images.unsplash.com/photo-1667133295315-820bb6481730?q=80&w=687&auto=format&fit=crop" 
              alt="Doctor Consultation" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
