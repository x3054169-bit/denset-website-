import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="section-padding bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl aspect-[4/5]">
            <img 
              src="https://images.pexels.com/photos/5738735/pexels-photo-5738735.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
              alt="Expert Consultation" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Decorative Border Frame */}
          <div className="absolute -top-6 -left-6 w-full h-full border border-accent/20 rounded-2xl -z-10" />
          
          <div className="absolute -bottom-10 -right-10 bg-accent p-12 rounded-full text-primary hidden md:block shadow-2xl">
            <div className="text-center">
              <p className="text-sm font-accent font-bold uppercase tracking-[0.3em] mb-1">Experience</p>
              <p className="text-4xl font-display font-bold">15+ Yrs</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="h-[1px] w-8 bg-accent" />
            <span className="text-[10px] font-accent font-bold tracking-[0.3em] uppercase text-accent">
              Our Philosophy
            </span>
          </div>
          
          <h3 className="text-4xl md:text-6xl font-display font-medium text-primary mb-10 leading-tight">
            Where Science Meets <br />
            <span className="italic font-normal">Aesthetic</span> Perfection.
          </h3>
          
          <div className="space-y-8 text-slate-500 leading-relaxed mb-12 font-light text-lg">
            <p>
              At Denset Multispeciality, we believe that every smile is a unique masterpiece. Our approach combines state-of-the-art dental technology with an artistic eye for detail.
            </p>
            <p>
              We have curated a space that feels more like a private lounge than a clinic, ensuring that your journey to dental health is as serene as it is successful.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-8">
            {[
              { title: "Precision", desc: "Digital diagnostic tools for absolute accuracy." },
              { title: "Comfort", desc: "Pain-minimized techniques in a luxury setting." },
            ].map((item, i) => (
              <div key={i} className="space-y-3">
                <h4 className="font-display font-bold text-primary text-xl">{item.title}</h4>
                <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-12">
            <a href="#services" className="btn-premium-outline">
              Explore Treatments
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
