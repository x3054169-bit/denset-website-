import React from 'react';
import { Instagram, Facebook, Twitter, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-display font-bold text-xl">D</span>
              </div>
              <span className="font-display font-bold text-xl tracking-tight">DENSET</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-8">
              Indore's trusted multispeciality dental clinic providing precision-driven care and comfort-first treatment experiences.
            </p>
            <div className="flex items-center gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:border-accent transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm text-white/50">
              <li><a href="#" className="hover:text-accent transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-accent transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-accent transition-colors">Our Services</a></li>
              <li><a href="#why-us" className="hover:text-accent transition-colors">Why Choose Us</a></li>
              <li><a href="#contact" className="hover:text-accent transition-colors">Book Appointment</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold mb-6">Services</h4>
            <ul className="space-y-4 text-sm text-white/50">
              <li><a href="#services" className="hover:text-accent transition-colors">Root Canal Treatment</a></li>
              <li><a href="#services" className="hover:text-accent transition-colors">Dental Crowns</a></li>
              <li><a href="#services" className="hover:text-accent transition-colors">Teeth Cleaning</a></li>
              <li><a href="#services" className="hover:text-accent transition-colors">Cosmetic Dentistry</a></li>
              <li><a href="#services" className="hover:text-accent transition-colors">General Dentistry</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold mb-6">Contact Info</h4>
            <ul className="space-y-4 text-sm text-white/50">
              <li className="flex gap-3">
                <span className="text-accent">A:</span>
                G-6, Girdhar Apartment, Indore
              </li>
              <li className="flex gap-3">
                <span className="text-accent">P:</span>
                +91 62671 71819
              </li>
              <li className="flex gap-3">
                <span className="text-accent">H:</span>
                Mon-Sat: 10AM - 9PM
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] text-white/20 font-accent font-bold uppercase tracking-[0.3em]">
          <p>© 2026 Denset Multispeciality Dental Clinic. All Rights Reserved.</p>
          <p className="flex items-center gap-2">
            Crafted for <span className="text-accent italic font-display lowercase tracking-normal text-sm">Excellence</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
