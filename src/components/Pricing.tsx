import { motion, useReducedMotion } from "motion/react";
import { Check } from "lucide-react";

export function Pricing() {
  const prefersReducedMotion = useReducedMotion();

  const plans = [
    {
      name: "Starter",
      desc: "เหมาะกับธุรกิจขนาดเล็กที่เพิ่งเริ่มต้น",
      price: "4,900",
      features: [
        "ทำบัญชีรายเดือน",
        "ยื่นภาษี (ภ.ง.ด., ภ.พ.30)",
        "รายงานการเงินรายเดือน",
        "ซัพพอร์ตทางอีเมล",
      ],
      btnText: "เลือก Starter",
      highlight: false,
    },
    {
      name: "Growth",
      desc: "เหมาะกับธุรกิจที่กำลังเติบโตและซับซ้อนมากขึ้น",
      price: "9,900",
      features: [
        "ทุกอย่างในแพ็กเกจ Starter",
        "ทำเงินเดือนพนักงาน",
        "วางแผนภาษี",
        "ซัพพอร์ตแบบเร่งด่วน",
      ],
      btnText: "เลือก Growth",
      highlight: true,
      badge: "MOST POPULAR",
    },
    {
      name: "Pro",
      desc: "เหมาะกับธุรกิจที่ต้องการการดูแลเต็มรูปแบบ",
      price: "18,900",
      features: [
        "ทุกอย่างในแพ็กเกจ Growth",
        "ตรวจสอบบัญชี",
        "ที่ปรึกษาธุรกิจ",
        "นักบัญชีประจำบริษัท",
      ],
      btnText: "เลือก Pro",
      highlight: false,
    }
  ];

  return (
    <section id="pricing" className="bg-ivory py-24 border-t border-navy/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-gold uppercase tracking-widest text-xs font-semibold mb-4 block">
              PRICING PLANS
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-navy">
              Affordable. Transparent. Tailored to You.
            </h2>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: prefersReducedMotion ? 0 : idx * 0.15, duration: 0.6, type: "spring", stiffness: 100, damping: 20 }}
              className={`relative bg-white rounded-2xl shadow-sm transition-all duration-300 flex flex-col ${
                plan.highlight 
                  ? "border-2 border-emerald lg:-my-4 lg:py-12 py-8 px-8 lg:scale-105 z-10 hover:shadow-2xl hover:shadow-emerald/10" 
                  : "border border-navy/5 p-8 hover:shadow-xl"
              }`}
            >
              {plan.highlight && !prefersReducedMotion && (
                <motion.div 
                  animate={{ y: [-3, 3, -3] }} 
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 z-[-1]"
                />
              )}

              {plan.badge && (
                <div className="absolute top-0 left-0 right-0 max-w-[200px] mx-auto -translate-y-1/2 bg-emerald text-white text-[10px] font-bold tracking-widest uppercase py-1.5 px-4 rounded-full text-center shadow-md">
                  {plan.badge}
                </div>
              )}
              
              <div className="mb-6">
                <h3 className="text-2xl font-serif font-semibold text-navy mb-2">{plan.name}</h3>
                <p className="text-navy/60 text-sm h-10">{plan.desc}</p>
              </div>

              <div className="mb-8">
                <div className="flex items-baseline">
                  <span className="text-4xl font-serif font-bold text-navy">฿{plan.price}</span>
                  <span className="text-navy/50 ml-2">/month</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feat, fidx) => (
                  <li key={fidx} className="flex items-start">
                    <Check className="w-5 h-5 text-emerald shrink-0 mr-3" />
                    <span className="text-navy/80 text-sm">{feat}</span>
                  </li>
                ))}
              </ul>

              <motion.button 
                whileHover={prefersReducedMotion ? {} : { scale: 1.03 }}
                whileTap={prefersReducedMotion ? {} : { scale: 0.97 }}
                className={`w-full py-3 rounded-full font-medium transition-colors ${
                  plan.highlight 
                    ? "bg-emerald text-white hover:bg-emerald/90 shadow-lg shadow-emerald/20" 
                    : "bg-transparent border border-navy/20 text-navy hover:bg-navy/5"
                }`}
              >
                {plan.btnText}
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
