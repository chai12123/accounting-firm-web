import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Plus } from "lucide-react";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReducedMotion = useReducedMotion();

  const faqs = [
    { q: "รับทำบัญชีให้ธุรกิจประเภทไหนบ้าง?", a: "เราดูแลตั้งแต่ร้านค้า ธุรกิจ SME ธุรกิจออนไลน์/E-commerce ไปจนถึงนิติบุคคลทุกขนาด โดยมีทีมที่เชี่ยวชาญเฉพาะแต่ละกลุ่มธุรกิจ" },
    { q: "ดูแลความปลอดภัยของข้อมูลอย่างไร?", a: "เอกสารและข้อมูลทุกชิ้นถูกจัดเก็บในระบบที่ปลอดภัย เข้าถึงได้เฉพาะทีมงานที่รับผิดชอบ และเก็บเป็นความลับตามมาตรฐานวิชาชีพ" },
    { q: "ช่วยวางแผนและยื่นภาษีได้ไหม?", a: "ได้ครับ เราดูแลครบทั้งวางแผนภาษี ยื่นภาษีรายเดือน (ภ.ง.ด., ภ.พ.30) และปิดงบประจำปี พร้อมแจ้งเตือนก่อนถึงกำหนดทุกครั้ง" },
    { q: "แพ็กเกจราคาคิดอย่างไร?", a: "ราคาขึ้นกับปริมาณเอกสารและบริการที่ต้องการ มี 3 แพ็กเกจหลักให้เลือก หรือใช้ AI Package Advisor ช่วยแนะนำแพ็กเกจที่เหมาะกับธุรกิจคุณได้เลย" },
    { q: "เริ่มใช้บริการได้อย่างไร?", a: "ทักมาทาง LINE หรือกดปุ่มปรึกษาฟรี ทีมงานจะสอบถามข้อมูลธุรกิจ เสนอแพ็กเกจที่เหมาะสม แล้วเริ่มดูแลให้ได้ทันที" }
  ];

  return (
    <section className="bg-ivory pb-24 border-b border-navy/5">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-gold uppercase tracking-widest text-xs font-semibold mb-4 block">
              FAQ
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-navy">
              Frequently Asked Questions
            </h2>
          </motion.div>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: prefersReducedMotion ? 0 : idx * 0.05, duration: 0.4 }}
                className="bg-white border border-navy/5 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-5 flex justify-between items-center text-left focus:outline-none focus:bg-navy/[0.02] transition-colors"
                >
                  <span className="font-medium text-navy">{faq.q}</span>
                  <motion.span 
                    animate={{ rotate: isOpen ? 45 : 0 }} 
                    transition={{ duration: 0.3, type: "spring", stiffness: 200, damping: 20 }}
                    className="text-emerald shrink-0 ml-4 inline-block"
                  >
                    <Plus size={20} />
                  </motion.span>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-5 pt-0 text-navy/70 text-sm leading-relaxed border-t border-navy/5">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
