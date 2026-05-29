import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState, useRef } from "react";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          videoRef.current?.play().catch(() => {});
        } else {
          videoRef.current?.pause();
        }
      },
      { threshold: 0 }
    );

    if (videoRef.current) {
      observer.observe(videoRef.current);
    }
    return () => observer.disconnect();
  }, [isMobile, prefersReducedMotion]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 20, filter: prefersReducedMotion ? "none" : "blur(10px)" },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: prefersReducedMotion ? "none" : "blur(0px)",
      transition: { duration: 0.8, ease: "easeOut" } 
    }
  };

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 bg-navy text-white overflow-hidden">
      {/* Background Video or Static Image Fallback */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden bg-navy">
        {isMobile || prefersReducedMotion ? (
          <img 
            src="/hero-bg.jpg" 
            alt="Hero background layout" 
            className="w-full h-full object-cover opacity-60"
          />
        ) : (
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster="/hero-bg.png"
            className="w-full h-full object-cover"
          >
            <source src="/hero-bg.mp4" type="video/mp4" />
          </video>
        )}
        
        {/* Navy Gradient Overlays */}
        <div 
          className="absolute inset-0 pointer-events-none" 
          style={{ 
            background: 'linear-gradient(to right, rgba(15,27,45,0.88) 0%, rgba(15,27,45,0.4) 50%, rgba(15,27,45,0) 100%)' 
          }} 
        />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy to-transparent pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.span variants={itemVariants} className="text-gold uppercase tracking-[0.2em] text-xs font-semibold mb-6 block">
              ACCOUNTING THAT EMPOWERS GROWTH
            </motion.span>
            <motion.h1 variants={itemVariants} className="font-serif text-5xl md:text-7xl leading-tight mb-6">
              <span className="block text-white/90">Clarity.</span>
              <span className="block text-white/95">Compliance.</span>
              <span className="block text-white">Confident Growth.</span>
            </motion.h1>
            <motion.p variants={itemVariants} className="text-lg md:text-xl text-white/80 font-light max-w-2xl mb-10 leading-relaxed">
              บริการบัญชีและภาษีครบวงจร สำหรับธุรกิจที่ต้องการมากกว่าแค่ตัวเลข
            </motion.p>
            
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
              <motion.a 
                href="#contact"
                whileHover={prefersReducedMotion ? {} : { scale: 1.03 }}
                whileTap={prefersReducedMotion ? {} : { scale: 0.98 }}
                className="relative inline-flex justify-center items-center px-8 py-4 bg-emerald text-white rounded-full font-medium transition-colors group"
              >
                {!prefersReducedMotion && (
                  <span className="absolute inset-0 rounded-full bg-emerald opacity-40 blur-md group-hover:opacity-60 transition-opacity animate-pulse"></span>
                )}
                <span className="relative z-10 flex items-center">ปรึกษาฟรี <span className="ml-2 group-hover:translate-x-1 transition-transform">&rarr;</span></span>
              </motion.a>
              <motion.a 
                href="#services"
                whileHover={prefersReducedMotion ? {} : { scale: 1.03 }}
                whileTap={prefersReducedMotion ? {} : { scale: 0.98 }}
                className="inline-flex justify-center items-center px-8 py-4 border border-white/30 text-white rounded-full font-medium hover:bg-white/10 transition-colors group"
              >
                ดูบริการของเรา <span className="ml-2 group-hover:translate-x-1 transition-transform">&rarr;</span>
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
