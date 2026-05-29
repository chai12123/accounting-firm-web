import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Star } from "lucide-react";

export function Testimonials() {
  const prefersReducedMotion = useReducedMotion();
  const [currentIndex, setCurrentIndex] = useState(0);

  const reviews = [
    {
      text: "สำนักงานบัญชีภัทรกิจช่วยจัดระบบการเงินและลดภาระภาษีของเราได้อย่างมาก ทีมงานมืออาชีพ ตอบไว และใส่ใจลูกค้าจริง ๆ",
      author: "คุณชนินทร์ ว.",
      role: "CEO ธุรกิจสตาร์ทอัพเทคโนโลยี"
    },
    {
      text: "รายงานและคำแนะนำที่ได้รับทุกเดือนช่วยให้เราตัดสินใจได้ดีขึ้น แนะนำบริการบัญชีและที่ปรึกษาของที่นี่เลย",
      author: "คุณพัชรี ต.",
      role: "ผู้ก่อตั้งแบรนด์ E-commerce"
    },
    {
      text: "ทำงานรวดเร็วและแม่นยำมาก ตั้งแต่ใช้บริการที่นี่ เราประหยัดเวลาและค่าใช้จ่ายไปได้เยอะเลยค่ะ การบริการน่าประทับใจสุดๆ",
      author: "คุณวิภาดา ม.",
      role: "เจ้าของคลินิกความงาม"
    }
  ];

  useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [prefersReducedMotion, reviews.length]);

  return (
    <section className="bg-ivory py-24 border-t border-navy/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-gold uppercase tracking-widest text-xs font-semibold mb-4 block">
              TESTIMONIALS
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-navy">
              Trusted by Business Owners
            </h2>
          </motion.div>
        </div>

        <div className="max-w-3xl mx-auto relative min-h-[280px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.95, filter: prefersReducedMotion ? "none" : "blur(4px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: prefersReducedMotion ? 1 : 1.05, filter: prefersReducedMotion ? "none" : "blur(4px)" }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="bg-white rounded-2xl p-10 border border-navy/5 shadow-sm absolute inset-0 flex flex-col justify-center"
            >
              <div className="flex text-gold mb-6 justify-center">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-navy/80 text-lg md:text-xl leading-relaxed mb-8 italic text-center">
                "{reviews[currentIndex].text}"
              </p>
              <div className="text-center">
                <p className="font-semibold text-navy font-serif text-lg">— {reviews[currentIndex].author}</p>
                <p className="text-navy/50 text-sm mt-1">{reviews[currentIndex].role}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        
        <div className="flex justify-center mt-8 space-x-3">
          {reviews.map((_, idx) => (
            <button 
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                idx === currentIndex ? "bg-emerald w-8" : "bg-navy/20 hover:bg-navy/40"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
