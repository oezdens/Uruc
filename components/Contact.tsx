import React from 'react';
import { ArrowRight, Phone, Mail, MapPin, Clock, Send, Sparkles } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="kontakt" className="py-12 sm:py-20 px-4 sm:px-6 relative overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0d0d12] via-[#0e1118] to-[#0c1015]"></div>
      
      {/* Static Glow Orbs */}
      <div className="absolute top-[10%] left-[10%] w-[500px] h-[500px] bg-slate-400/10 blur-[150px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[20%] right-[5%] w-[400px] h-[400px] bg-slate-500/8 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute top-[50%] right-[30%] w-[300px] h-[300px] bg-slate-400/5 blur-[100px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-xl sm:text-2xl md:text-4xl font-light text-white brand-font tracking-tight mb-3 sm:mb-4">
            Schnelle Hilfe <span className="text-slate-500">anfordern.</span>
          </h2>
          <p className="text-slate-400 font-light max-w-xl mx-auto leading-relaxed text-sm sm:text-base px-2">
            Haben Sie Fragen oder benötigen Sie ein Gutachten? Wir beraten Sie unverbindlich und melden uns umgehend zurück.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 sm:gap-8">
          
          {/* Contact Info Cards - Left Side */}
          <div className="lg:col-span-2 space-y-4">
            
            {/* Quick Contact Card */}
            <div className="group p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-white/10 via-white/5 to-transparent border border-white/20 hover:border-white/40 transition-all duration-500 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 uppercase tracking-widest mb-1">Direkt anrufen</p>
                    <a href="tel:+4901726175571" className="text-white font-medium text-lg hover:text-slate-300 transition-colors">+49 172 6175571</a>
                  </div>
                </div>
                <p className="text-slate-400 text-sm">Sofortige Beratung am Telefon – wir sind für Sie da.</p>
              </div>
            </div>

            {/* Email Card */}
            <div className="group p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-white/20 hover:bg-white/[0.05] transition-all duration-500">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <Mail className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-0.5">E-Mail</p>
                  <p className="text-white font-light">gutachten.uruc@web.de</p>
                </div>
              </div>
            </div>

            {/* Location Card */}
            <div className="group p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-white/20 hover:bg-white/[0.05] transition-all duration-500">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <MapPin className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-0.5">Standort</p>
                  <p className="text-white font-light">Carl-Benz-Str. 50, 68167 Mannheim</p>
                </div>
              </div>
            </div>

            {/* Availability Card */}
            <div className="group p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-white/20 hover:bg-white/[0.05] transition-all duration-500">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <Clock className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-0.5">Erreichbarkeit</p>
                  <p className="text-white font-light">Mo–Sa: 08:00 – 20:00 Uhr</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form - Right Side */}
          <div className="lg:col-span-3">
            <div className="relative p-8 md:p-10 rounded-3xl bg-gradient-to-br from-white/[0.08] via-white/[0.04] to-transparent border border-white/10 backdrop-blur-xl shadow-2xl overflow-hidden">
              
              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-slate-400/10 to-transparent rounded-full blur-3xl pointer-events-none"></div>
              <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-gradient-to-tr from-slate-500/10 to-transparent rounded-full blur-3xl pointer-events-none"></div>
              
              {/* Top Shine Line */}
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>

              <form onSubmit={(e) => e.preventDefault()} className="relative z-10 space-y-6">
                
                {/* Name Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="group">
                    <label className="block text-xs text-slate-400 font-medium mb-2 group-focus-within:text-white transition-colors">Vorname</label>
                    <input 
                      type="text" 
                      className="w-full bg-white/[0.05] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-white/50 focus:bg-white/[0.08] focus:ring-2 focus:ring-white/20 transition-all duration-300 placeholder-white/20 font-light" 
                      placeholder="Max" 
                    />
                  </div>
                  <div className="group">
                    <label className="block text-xs text-slate-400 font-medium mb-2 group-focus-within:text-white transition-colors">Nachname</label>
                    <input 
                      type="text" 
                      className="w-full bg-white/[0.05] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-white/50 focus:bg-white/[0.08] focus:ring-2 focus:ring-white/20 transition-all duration-300 placeholder-white/20 font-light" 
                      placeholder="Mustermann" 
                    />
                  </div>
                </div>

                {/* Contact Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="group">
                    <label className="block text-xs text-slate-400 font-medium mb-2 group-focus-within:text-white transition-colors">Telefonnummer</label>
                    <input 
                      type="tel" 
                      className="w-full bg-white/[0.05] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-white/50 focus:bg-white/[0.08] focus:ring-2 focus:ring-white/20 transition-all duration-300 placeholder-white/20 font-light" 
                      placeholder="+49 170 1234567" 
                    />
                  </div>
                  <div className="group">
                    <label className="block text-xs text-slate-400 font-medium mb-2 group-focus-within:text-white transition-colors">E-Mail</label>
                    <input 
                      type="email" 
                      className="w-full bg-white/[0.05] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-white/50 focus:bg-white/[0.08] focus:ring-2 focus:ring-white/20 transition-all duration-300 placeholder-white/20 font-light" 
                      placeholder="kontakt@beispiel.de" 
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="group">
                  <label className="block text-xs text-slate-400 font-medium mb-2 group-focus-within:text-white transition-colors">Ihre Nachricht</label>
                  <textarea 
                    rows={4} 
                    className="w-full bg-white/[0.05] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-white/50 focus:bg-white/[0.08] focus:ring-2 focus:ring-white/20 transition-all duration-300 placeholder-white/20 font-light resize-none" 
                    placeholder="Beschreiben Sie kurz Ihr Anliegen..."
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button className="group w-full bg-white text-black font-medium py-4 rounded-xl hover:bg-slate-200 transition-all duration-300 flex items-center justify-center gap-3 text-sm tracking-wide">
                  <span>Nachricht absenden</span>
                  <Send width={16} className="group-hover:translate-x-1 transition-transform duration-300" />
                </button>

                {/* Privacy Note */}
                <p className="text-center text-xs text-slate-500 mt-4">
                  Mit dem Absenden stimmen Sie unserer <a href="/datenschutz" className="text-white hover:text-slate-300 underline underline-offset-2">Datenschutzerklärung</a> zu.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;