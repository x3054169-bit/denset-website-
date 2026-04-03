import React from 'react';
import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    text: "Excellent service and very good behaviour. The doctors are highly professional and explain everything clearly.",
    author: "Local Patient",
    role: "Verified Review"
  },
  {
    text: "Staff is professional, kind and attentive. The clinic is very clean and modern. Highly recommended for dental issues.",
    author: "Happy Smile",
    role: "Verified Review"
  },
  {
    text: "Doctors are supportive and precise at work. I had a root canal treatment and it was completely painless.",
    author: "Indore Resident",
    role: "Verified Review"
  },
  {
    text: "Comfortable experience, doesn't feel like a clinic. The ambiance is very calm and reassuring.",
    author: "Patient",
    role: "Verified Review"
  }
];

const Testimonials = () => {
  return (
    <section className="section-padding bg-primary text-white overflow-hidden relative">
      {/* Decorative background */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-accent font-bold tracking-[0.2em] uppercase text-sm mb-4">Testimonials</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold mb-6">What Our Patients Say</h3>
          <p className="text-white/60 max-w-2xl mx-auto">
            We are proud to maintain a perfect 5.0 rating based on real patient experiences and successful treatments.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 p-10 rounded-[32px] relative group hover:bg-white/10 transition-colors duration-500"
            >
              <Quote className="text-accent mb-6 opacity-40 group-hover:opacity-100 transition-opacity" size={40} />
              <p className="text-xl text-white/90 leading-relaxed mb-8 font-medium italic">
                "{t.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                  <span className="text-accent font-bold">{t.author[0]}</span>
                </div>
                <div>
                  <p className="font-display font-bold">{t.author}</p>
                  <p className="text-xs text-white/40 uppercase tracking-widest">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a 
            href="https://www.google.com/maps/search/Denset+Multispeciality+Dental+Clinic+Indore" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-accent font-bold hover:underline"
          >
            Read all 45+ Google Reviews
            <span>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
