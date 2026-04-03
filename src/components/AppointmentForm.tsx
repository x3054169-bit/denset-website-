import React from 'react';
import { useForm } from 'react-hook-form';
import { Phone, MessageCircle, Send } from 'lucide-react';
import { motion } from 'motion/react';

const AppointmentForm = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data: any) => {
    console.log(data);
    alert("Thank you! Our concierge will contact you shortly.");
  };

  return (
    <section id="contact" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="bg-primary text-white rounded-3xl overflow-hidden shadow-2xl">
          <div className="grid lg:grid-cols-2">
            <div className="p-12 md:p-20 border-r border-white/5">
              <div className="inline-flex items-center gap-3 mb-8">
                <div className="h-[1px] w-8 bg-accent" />
                <span className="text-[10px] font-accent font-bold tracking-[0.3em] uppercase text-accent">
                  Concierge Service
                </span>
              </div>
              
              <h3 className="text-4xl md:text-6xl font-display font-medium mb-10 leading-tight">
                Begin Your <br />
                <span className="italic font-normal text-accent">Transformation</span>.
              </h3>
              
              <div className="space-y-10">
                <div className="flex items-center gap-8 group cursor-pointer">
                  <div className="w-12 h-12 border border-white/10 rounded-full flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-all duration-500">
                    <Phone className="text-accent group-hover:text-white" size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] text-white/40 uppercase tracking-widest mb-1">Direct Line</p>
                    <a href="tel:+916267171819" className="text-xl font-display font-bold hover:text-accent transition-colors">+91 62671 71819</a>
                  </div>
                </div>

                <div className="flex items-center gap-8 group cursor-pointer">
                  <div className="w-12 h-12 border border-white/10 rounded-full flex items-center justify-center group-hover:bg-emerald-500 group-hover:border-emerald-500 transition-all duration-500">
                    <MessageCircle className="text-accent group-hover:text-white" size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] text-white/40 uppercase tracking-widest mb-1">WhatsApp Concierge</p>
                    <a href="https://wa.me/916267171819" className="text-xl font-display font-bold hover:text-emerald-500 transition-colors">Chat with us</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-12 md:p-20 bg-white text-primary">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-accent font-bold uppercase tracking-widest text-slate-400">Full Name</label>
                    <input 
                      {...register("name", { required: true })}
                      type="text" 
                      placeholder="Enter your name"
                      className="w-full bg-transparent border-b border-slate-200 py-4 focus:outline-none focus:border-accent transition-all font-light"
                    />
                    {errors.name && <span className="text-rose-500 text-[10px] uppercase tracking-widest">Required</span>}
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-accent font-bold uppercase tracking-widest text-slate-400">Phone Number</label>
                    <input 
                      {...register("phone", { required: true })}
                      type="tel" 
                      placeholder="+91 00000 00000"
                      className="w-full bg-transparent border-b border-slate-200 py-4 focus:outline-none focus:border-accent transition-all font-light"
                    />
                    {errors.phone && <span className="text-rose-500 text-[10px] uppercase tracking-widest">Required</span>}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-accent font-bold uppercase tracking-widest text-slate-400">Desired Treatment</label>
                  <select 
                    {...register("service")}
                    className="w-full bg-transparent border-b border-slate-200 py-4 focus:outline-none focus:border-accent transition-all font-light appearance-none"
                  >
                    <option value="">Select a service</option>
                    <option value="root-canal">Root Canal</option>
                    <option value="cosmetic">Cosmetic Dentistry</option>
                    <option value="crowns">Dental Crowns</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="pt-6">
                  <button type="submit" className="btn-premium w-full flex items-center justify-center gap-4">
                    Request Call Back
                    <Send size={14} />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppointmentForm;
