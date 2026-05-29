import { motion, useReducedMotion } from "motion/react";
import { Facebook, Linkedin, Twitter, ArrowRight } from "lucide-react";

export function Footer() {
  const prefersReducedMotion = useReducedMotion();

  const links = [
    { name: "หน้าแรก", href: "#" },
    { name: "บริการ", href: "#services" },
    { name: "แพ็กเกจราคา", href: "#pricing" },
    { name: "เกี่ยวกับเรา", href: "#about" },
    { name: "ติดต่อ", href: "#contact" }
  ];

  const services = [
    "รับทำบัญชีและบันทึกบัญชี",
    "วางแผนภาษีและยื่นภาษี",
    "ทำเงินเดือนพนักงาน",
    "จดทะเบียนบริษัท",
    "ตรวจสอบบัญชี",
    "ที่ปรึกษาธุรกิจ"
  ];

  return (
    <footer className="bg-navy text-white pt-20 pb-10 overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "50px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 border border-gold flex items-center justify-center font-serif text-gold text-xl shrink-0">
                P
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight leading-tight">Pattarakit<br/><span className="text-[10px] font-sans font-normal opacity-80 uppercase tracking-widest block">Accounting</span></span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              บัญชีที่ขับเคลื่อนการเติบโตของธุรกิจคุณ
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-emerald hover:text-white transition-all">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-emerald hover:text-white transition-all">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-emerald hover:text-white transition-all">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {links.map((link, idx) => (
                <li key={idx}>
                  <a href={link.href} className="text-white/60 hover:text-emerald transition-colors text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-6">Services</h4>
            <ul className="space-y-3">
              {services.map((service, idx) => (
                <li key={idx} className="text-white/60 text-sm">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-6">Newsletter</h4>
            <p className="text-white/60 text-sm mb-4">
              รับเคล็ดลับและข่าวสารดี ๆ ส่งตรงถึงคุณ
            </p>
            <form className="relative" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="กรอกอีเมลของคุณ" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 pr-12 text-sm focus:outline-none focus:border-emerald transition-colors text-white placeholder-white/30"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-emerald flex items-center justify-center hover:bg-emerald/90 transition-colors">
                <ArrowRight size={16} />
              </button>
            </form>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-sm text-white/40">
          <p>© 2025 Pattarakit Accounting Co., Ltd. สงวนลิขสิทธิ์</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">นโยบายความเป็นส่วนตัว</a>
            <span>|</span>
            <a href="#" className="hover:text-white transition-colors">ข้อกำหนดการใช้งาน</a>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
