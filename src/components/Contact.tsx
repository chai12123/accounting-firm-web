import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section id="contact" className="bg-ivory py-24 border-t border-navy/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-gold uppercase tracking-widest text-xs font-semibold mb-4 block">
              CONTACT US
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-navy">
              Let's Connect
            </h2>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start max-w-6xl mx-auto relative">
          
          <AnimatePresence>
            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: -20, x: "-50%" }}
                animate={{ opacity: 1, y: 0, x: "-50%" }}
                exit={{ opacity: 0, y: -20, x: "-50%" }}
                className="absolute -top-12 left-1/2 -translate-x-1/2 bg-emerald text-white px-6 py-3 rounded-full text-sm font-medium shadow-lg whitespace-nowrap z-50 flex items-center"
              >
                <div className="w-2 h-2 rounded-full bg-white mr-3 animate-pulse"></div>
                ส่งข้อความเรียบร้อยแล้ว เราจะติดต่อกลับโดยเร็วที่สุด
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div
            initial={{ opacity: 0, x: prefersReducedMotion ? 0 : -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 shadow-sm border border-navy/5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="sr-only">ชื่อ-นามสกุล</label>
                  <input required type="text" placeholder="Full Name / ชื่อ-นามสกุล" className="w-full bg-ivory/50 border border-navy/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald/50 focus:border-emerald/50 transition-all text-navy" />
                </div>
                <div>
                  <label className="sr-only">อีเมล</label>
                  <input required type="email" placeholder="Email Address / อีเมล" className="w-full bg-ivory/50 border border-navy/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald/50 focus:border-emerald/50 transition-all text-navy" />
                </div>
              </div>
              <div className="mb-6">
                <label className="sr-only">เบอร์โทร</label>
                <input required type="tel" placeholder="Phone Number / เบอร์โทร" className="w-full bg-ivory/50 border border-navy/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald/50 focus:border-emerald/50 transition-all text-navy" />
              </div>
              <div className="mb-8">
                <label className="sr-only">ข้อความ</label>
                <textarea required placeholder="Your Message / ข้อความ" rows={4} className="w-full bg-ivory/50 border border-navy/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald/50 focus:border-emerald/50 transition-all text-navy resize-none" />
              </div>
              <motion.button 
                whileHover={prefersReducedMotion ? {} : { scale: 1.03 }}
                whileTap={prefersReducedMotion ? {} : { scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                type="submit" 
                className="w-full bg-emerald hover:bg-emerald/90 text-white rounded-xl py-4 font-medium transition-colors flex justify-center items-center"
              >
                Send Message <ArrowRight className="w-4 h-4 ml-2" />
              </motion.button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: prefersReducedMotion ? 0 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            className="flex flex-col h-full"
          >
            <h3 className="font-serif text-2xl font-semibold text-navy mb-8">Get in Touch / ช่องทางติดต่อ</h3>
            
            <div className="space-y-6 mb-10">
              <div className="flex flex-col sm:flex-row items-baseline sm:items-center">
                <Phone className="w-5 h-5 text-emerald shrink-0 mb-2 sm:mb-0 mr-4" />
                <a href="tel:02-123-4567" className="text-navy/80 hover:text-emerald transition-colors font-medium">02-123-4567</a>
              </div>
              <div className="flex flex-col sm:flex-row items-baseline sm:items-center">
                <Mail className="w-5 h-5 text-emerald shrink-0 mb-2 sm:mb-0 mr-4" />
                <a href="mailto:info@pattarakitaccounting.com" className="text-navy/80 hover:text-emerald transition-colors font-medium">info@pattarakitaccounting.com</a>
              </div>
              <div className="flex items-start">
                <MapPin className="w-5 h-5 text-emerald shrink-0 mr-4 mt-0.5" />
                <p className="text-navy/80 font-medium leading-relaxed max-w-sm">
                  159/2 ถนนสุขุมวิท 21 แขวงคลองเตยเหนือ เขตวัฒนา กรุงเทพฯ 10110
                </p>
              </div>
            </div>

            <motion.a 
              whileHover={prefersReducedMotion ? {} : { scale: 1.03 }}
              whileTap={prefersReducedMotion ? {} : { scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              href="https://lin.ee/REPLACE_ME" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center px-6 py-3 bg-[#06C755] hover:bg-[#05b34c] text-white rounded-full font-medium transition-colors self-start mb-10 shadow-md shadow-[#06C755]/20"
            >
              {/* LINE icon approximated via SVG */}
              <svg viewBox="0 0 24 24" className="w-5 h-5 mr-2 fill-current">
                <path d="M24 10.304c0-5.369-5.383-9.738-12-9.738-6.616 0-12 4.369-12 9.738 0 4.814 4.269 8.846 10.036 9.608.391.084.922.258 1.057.592.122.303.079.778.039 1.085l-.171 1.027c-.053.303-.242 1.186 1.039.647 1.281-.54 6.911-4.069 9.428-6.967 1.739-1.907 2.572-3.843 2.572-5.992zm-15.278 2.012c0 .245-.2.446-.446.446H5.45c-.246 0-.447-.2-.447-.446V7.478c0-.245.201-.446.447-.446h.536c.245 0 .446.2.446.446v4.391h1.844c.245 0 .446.201.446.447v.535zm2.753.446H10.51c-.246 0-.447-.201-.447-.446V7.478c0-.245.201-.446.447-.446h.965c.245 0 .446.2.446.446v4.838c0 .245-.2.446-.446.446zm4.846-3.238l-2.096-2.022c-.067-.061-.157-.101-.252-.101-.19-.005-.357.141-.362.331v4.584c0 .245.201.446.446.446h.537c.245 0 .446-.201.446-.446v-2.003l2.072 1.996c.071.066.166.104.265.101.196.002.36-.153.364-.349V7.478c0-.246-.2-.446-.446-.446h-.531c-.245 0-.446.2-.446.446v1.98z"/>
              </svg>
              เพิ่มเพื่อนใน LINE
            </motion.a>

            {/* Map Placeholder */}
            <div className="w-full h-48 rounded-2xl overflow-hidden bg-navy/5 border border-navy/10 relative mt-auto group">
              <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800&h=400" alt="Bangkok Map" className="w-full h-full object-cover opacity-60 grayscale blur-[1px] group-hover:grayscale-0 group-hover:blur-none transition-all duration-500" />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <motion.div animate={{ y: [-5, 5, -5] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
                  <MapPin className="w-8 h-8 text-emerald drop-shadow-md" />
                </motion.div>
              </div>
            </div>
            
          </motion.div>
        </div>
      </div>
    </section>
  );
}
