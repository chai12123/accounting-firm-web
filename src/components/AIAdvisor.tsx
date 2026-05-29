import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Sparkles, ArrowRight, Loader2 } from "lucide-react";

export function AIAdvisor() {
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{package: string, reason: string} | null>(null);
  const [isFocused, setIsFocused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;

    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/advise", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description })
      });
      const data = await res.json();
      if (data.package && data.reason) {
        setResult(data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-navy py-24 relative overflow-hidden">
      {/* Background glowing mesh effect */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-40">
        <motion.div 
          animate={{ scale: prefersReducedMotion ? 1 : [1, 1.1, 1], opacity: prefersReducedMotion ? 1 : [0.5, 0.8, 0.5] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-emerald/10 blur-[100px]"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: prefersReducedMotion ? 0 : -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <span className="text-gold uppercase tracking-widest text-xs font-semibold mb-4 block">
              SMART RECOMMENDATION
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-4">
              AI Package Advisor
            </h2>
            <p className="text-white/70 mb-8 max-w-md">
              ตอบคำถามสั้น ๆ เกี่ยวกับธุรกิจของคุณ แล้วให้ AI แนะนำแพ็กเกจที่เหมาะที่สุด
            </p>

            <form onSubmit={handleSubmit} className="relative max-w-xl group">
              <div className="relative rounded-2xl overflow-hidden p-[2px]">
                {/* Animated glowing border background */}
                {!prefersReducedMotion && (
                  <motion.div 
                    initial={false}
                    animate={{ opacity: isFocused || description.trim() ? 1 : 0.3 }}
                    className="absolute inset-0 bg-gradient-to-br from-emerald via-navy to-gold"
                  ></motion.div>
                )}
                <div className={`absolute inset-0 bg-white/20 transition-opacity ${prefersReducedMotion ? 'opacity-100' : 'opacity-0'}`}></div>

                <div className="relative bg-navy rounded-xl w-full h-full">
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    placeholder="เล่าเกี่ยวกับธุรกิจของคุณ เช่น ประเภทธุรกิจ จำนวนพนักงาน จำนวนเอกสารต่อเดือน..."
                    className="w-full bg-transparent border-transparent rounded-xl p-5 pr-16 text-white placeholder-white/40 focus:outline-none focus:ring-0 resize-none h-32 transition-all relative z-10"
                  />
                  <motion.button 
                    whileHover={prefersReducedMotion ? {} : { scale: 1.1 }}
                    whileTap={prefersReducedMotion ? {} : { scale: 0.95 }}
                    type="submit" 
                    disabled={loading || !description.trim()}
                    className="absolute bottom-4 right-4 text-emerald hover:text-emerald/80 transition-colors disabled:opacity-50 z-20 flex items-center justify-center p-2 rounded-full bg-emerald/10 hover:bg-emerald/20"
                  >
                    {loading ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <motion.div
                        animate={{ rotate: isFocused ? [0, 15, -15, 0] : 0, scale: isFocused ? [1, 1.2, 1] : 1 }}
                        transition={{ duration: 1, repeat: isFocused ? Infinity : 0, repeatDelay: 1 }}
                      >
                        <Sparkles className="w-5 h-5" />
                      </motion.div>
                    )}
                  </motion.button>
                </div>
              </div>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: prefersReducedMotion ? 0 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            className="flex items-center justify-center lg:justify-end"
          >
            {result ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, x: 20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="bg-white border-2 border-emerald rounded-2xl p-8 max-w-sm w-full relative shadow-2xl shadow-emerald/20"
              >
                <div className="absolute top-0 right-8 -translate-y-1/2 bg-emerald text-white text-[10px] font-bold tracking-widest uppercase py-1.5 px-4 rounded-full shadow-md flex items-center">
                  <Sparkles size={12} className="mr-1" /> AI RECOMMENDED
                </div>

                <span className="text-gold uppercase tracking-widest text-xs font-semibold mb-2 block">
                  แนะนำสำหรับคุณ
                </span>
                <h3 className="text-3xl font-serif font-bold text-navy mb-4">{result.package} Package</h3>
                <p className="text-navy/70 text-sm leading-relaxed mb-6">
                  {result.reason}
                </p>
                <motion.a 
                  whileHover={{ x: 4 }}
                  href="#pricing" 
                  className="inline-flex items-center text-emerald hover:text-emerald/80 text-sm font-medium transition-colors"
                >
                  ดูรายละเอียด <ArrowRight className="w-4 h-4 ml-1" />
                </motion.a>
              </motion.div>
            ) : (
              <div className="bg-white/5 border border-white/10 rounded-2xl p-8 max-w-sm w-full flex items-center justify-center h-[280px] border-dashed backdrop-blur-sm">
                <p className="text-white/40 text-center text-sm px-6 font-light">
                  พิมพ์ข้อมูลธุรกิจของคุณแล้วกดส่ง เพื่อรับคำแนะนำแพ็กเกจที่เหมาะสมจาก AI ของเรา
                </p>
              </div>
            )}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
