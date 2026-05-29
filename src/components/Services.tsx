import { motion, useReducedMotion } from "motion/react";
import { FileText, Calculator, Users, Building, ShieldCheck, LineChart } from "lucide-react";

export function Services() {
  const prefersReducedMotion = useReducedMotion();

  const services = [
    {
      icon: <FileText strokeWidth={1.5} className="w-6 h-6 text-emerald" />,
      title: "รับทำบัญชีและบันทึกบัญชี",
      desc: "บันทึกบัญชีและจัดทำรายงานการเงินที่ถูกต้อง เชื่อถือได้"
    },
    {
      icon: <Calculator strokeWidth={1.5} className="w-6 h-6 text-emerald" />,
      title: "วางแผนภาษีและยื่นภาษี",
      desc: "วางแผนภาษีเชิงกลยุทธ์และยื่นภาษีเพื่อลดความเสี่ยง"
    },
    {
      icon: <Users strokeWidth={1.5} className="w-6 h-6 text-emerald" />,
      title: "ทำเงินเดือนพนักงาน",
      desc: "จัดการเงินเดือนและประกันสังคมครบถ้วน ถูกต้องตามกฎหมาย"
    },
    {
      icon: <Building strokeWidth={1.5} className="w-6 h-6 text-emerald" />,
      title: "จดทะเบียนบริษัท",
      desc: "จดทะเบียนจัดตั้งบริษัทและจัดการเอกสารทางกฎหมายแบบไร้รอยต่อ"
    },
    {
      icon: <ShieldCheck strokeWidth={1.5} className="w-6 h-6 text-emerald" />,
      title: "ตรวจสอบบัญชี",
      desc: "บริการตรวจสอบบัญชีอิสระเพื่อสร้างความน่าเชื่อถือและโปร่งใส"
    },
    {
      icon: <LineChart strokeWidth={1.5} className="w-6 h-6 text-emerald" />,
      title: "ที่ปรึกษาธุรกิจ",
      desc: "ให้คำปรึกษาเชิงลึกเพื่อช่วยให้ธุรกิจเติบโตอย่างมั่นใจ"
    }
  ];

  return (
    <section id="services" className="bg-ivory py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-gold uppercase tracking-widest text-xs font-semibold mb-4 block">
              OUR SERVICES
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-navy">
              Comprehensive Solutions for Your Business
            </h2>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: prefersReducedMotion ? 0 : idx * 0.1, duration: 0.5 }}
              whileHover={prefersReducedMotion ? {} : { y: -8 }}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-navy/5 hover:border-emerald/40 group relative overflow-hidden"
            >
              {/* Soft glow behind border on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald/0 via-emerald/0 to-emerald/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"></div>

              <motion.div 
                className="w-12 h-12 rounded-xl bg-ivory flex items-center justify-center mb-6 relative z-10"
                whileHover={prefersReducedMotion ? {} : { y: -3 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                {service.icon}
              </motion.div>
              <h3 className="text-lg font-semibold text-navy mb-3 relative z-10">{service.title}</h3>
              <p className="text-navy/70 leading-relaxed text-sm relative z-10">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
