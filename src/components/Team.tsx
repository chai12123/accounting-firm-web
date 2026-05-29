import { motion, useReducedMotion } from "motion/react";
import { Linkedin, Mail } from "lucide-react";

export function Team() {
  const prefersReducedMotion = useReducedMotion();

  const members = [
    {
      name: "Nattaya Pattarakit, CPA",
      role: "ผู้ก่อตั้งและหุ้นส่วนผู้จัดการ",
      desc: "ประสบการณ์กว่า 15 ปี ด้านตรวจสอบบัญชีและที่ปรึกษา",
      img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=400"
    },
    {
      name: "Teerawat Pattarakit, CPA",
      role: "ผู้อำนวยการฝ่ายภาษี",
      desc: "เชี่ยวชาญการวางแผนภาษีและการปฏิบัติตามกฎหมายของนิติบุคคล",
      img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400&h=400"
    },
    {
      name: "Sirinun K., CPA",
      role: "ผู้จัดการฝ่ายที่ปรึกษา",
      desc: "มุ่งมั่นช่วยให้ธุรกิจของลูกค้าเติบโต",
      img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400&h=400"
    }
  ];

  return (
    <section id="about" className="bg-ivory py-24 border-b border-navy/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-gold uppercase tracking-widest text-xs font-semibold mb-4 block">
              OUR TEAM
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-navy">
              Experts Who Care
            </h2>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">
          {members.map((member, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: prefersReducedMotion ? 0 : idx * 0.15, duration: 0.6, type: "spring", stiffness: 100, damping: 20 }}
              className="group flex flex-col items-center sm:items-start sm:flex-row gap-6 px-4 py-6 md:p-0 md:flex-col md:text-center text-center"
            >
              <motion.div 
                whileHover={prefersReducedMotion ? {} : { scale: 1.05 }}
                className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden mb-2 sm:mb-0 md:mb-6 border-4 border-white shadow-md relative mx-auto sm:ml-0 md:mx-auto flex-shrink-0"
              >
                <img src={member.img} alt={member.name} className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500" />
              </motion.div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-navy">{member.name}</h3>
                <p className="text-navy/60 text-sm font-medium mb-3">{member.role}</p>
                <p className="text-navy/70 text-sm leading-relaxed mb-4">{member.desc}</p>
                <div className="flex items-center justify-center sm:justify-start md:justify-center space-x-3 text-emerald">
                  <motion.a whileHover={{ scale: 1.1 }} href="#" className="hover:text-emerald/80 transition-colors p-1"><Linkedin size={18} /></motion.a>
                  <motion.a whileHover={{ scale: 1.1 }} href="#" className="hover:text-emerald/80 transition-colors p-1"><Mail size={18} /></motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
