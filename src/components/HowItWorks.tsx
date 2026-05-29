import { motion, useReducedMotion } from "motion/react";

export function HowItWorks() {
  const prefersReducedMotion = useReducedMotion();

  const steps = [
    { num: 1, title: "เข้าใจ", desc: "เราทำความเข้าใจธุรกิจและเป้าหมายของคุณ" },
    { num: 2, title: "ประเมิน", desc: "วิเคราะห์สถานะการเงินและความต้องการ" },
    { num: 3, title: "วางแผน", desc: "ออกแบบกลยุทธ์ที่เหมาะกับคุณ" },
    { num: 4, title: "ดำเนินการ", desc: "ลงมือทำงานอย่างแม่นยำ" },
    { num: 5, title: "เติบโต", desc: "คุณได้ความชัดเจนและเติบโตอย่างมั่นใจ" },
  ];

  return (
    <section className="bg-ivory py-24 border-t border-b border-navy/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-gold uppercase tracking-widest text-xs font-semibold mb-4 block">
              HOW IT WORKS
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-navy">
              Simple Steps. Powerful Results.
            </h2>
          </motion.div>
        </div>

        <div className="relative">
          {/* Connecting Line animated */}
          <div className="hidden lg:block absolute top-[28px] left-[10%] right-[10%] h-[1px] bg-gold/10 overflow-hidden">
            <motion.div 
              initial={{ x: "-100%" }}
              whileInView={{ x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="w-full h-full bg-gold/50"
            ></motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: prefersReducedMotion ? 0 : idx * 0.2, duration: 0.5, type: "spring", stiffness: 200, damping: 20 }}
                className="relative flex flex-col items-center text-center group"
              >
                <motion.div 
                  whileHover={{ scale: 1.1 }}
                  className="w-14 h-14 rounded-full bg-ivory border border-gold text-navy font-serif text-xl flex items-center justify-center mb-6 relative z-10 group-hover:bg-gold group-hover:text-white transition-colors duration-300 shadow-sm"
                >
                  {step.num}
                </motion.div>
                <h3 className="text-lg font-semibold text-navy mb-2">{step.title}</h3>
                <p className="text-navy/70 text-sm leading-relaxed max-w-[200px]">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
