import React from 'react';
import { MapPin, Clock, Phone } from 'lucide-react';

const MapSection = () => {
  return (
    <section className="bg-secondary">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20">
        <div className="grid lg:grid-cols-3 gap-12 items-start">
          <div className="lg:col-span-1 space-y-10">
            <div>
              <h2 className="text-accent font-bold tracking-[0.2em] uppercase text-sm mb-4">Find Us</h2>
              <h3 className="text-4xl font-display font-bold text-primary mb-6">Visit Our Clinic</h3>
              <p className="text-slate-500 leading-relaxed">
                Conveniently located in the heart of Indore, our clinic offers a serene environment for your dental care.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-accent" size={18} />
                </div>
                <div>
                  <p className="font-bold text-primary mb-1">Address</p>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    G-6, Girdhar Apartment, 11/2, <br />
                    Near Jwala Devi Mandir, Snehlataganj, <br />
                    Indore, Madhya Pradesh 452003
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="text-accent" size={18} />
                </div>
                <div>
                  <p className="font-bold text-primary mb-1">Timings</p>
                  <p className="text-sm text-slate-500">
                    Morning: Open till 2:00 PM <br />
                    Evening: 5:00 PM - 9:00 PM
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="text-accent" size={18} />
                </div>
                <div>
                  <p className="font-bold text-primary mb-1">Phone</p>
                  <a href="tel:+916267171819" className="text-sm text-slate-500 hover:text-accent">+91 62671 71819</a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 rounded-[32px] overflow-hidden shadow-xl border-8 border-white">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14720.174310861217!2d75.84505198715819!3d22.726621599999994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fd9fd04ea9f1%3A0xcde6b2701e9f8f5b!2sDenset%20Multispeciality%20Dental%20Clinic!5e0!3m2!1sen!2sin!4v1775202901133!5m2!1sen!2sin" 
              width="100%" 
              height="450" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
