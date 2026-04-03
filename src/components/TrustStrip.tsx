import React from 'react';
import { Star, Users, Heart, ShieldCheck } from 'lucide-react';

const TrustStrip = () => {
  const stats = [
    { label: "5.0", sub: "Google Rating" },
    { label: "45+", sub: "Happy Patients" },
    { label: "15+", sub: "Years Experience" },
    { label: "100%", sub: "Precision Care" },
  ];

  return (
    <div className="bg-white py-16 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {stats.map((stat, i) => (
            <div key={i} className="text-center group">
              <p className="text-4xl md:text-5xl font-display font-bold text-primary mb-2 group-hover:text-accent transition-colors duration-500">
                {stat.label}
              </p>
              <p className="text-[10px] font-accent font-bold uppercase tracking-[0.3em] text-slate-400">
                {stat.sub}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrustStrip;
