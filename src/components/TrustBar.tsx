import { motion, useReducedMotion, useInView } from "motion/react";
import { Users, Award, ShieldCheck } from "lucide-react";
import { useEffect, useRef, useState } from "react";

function Counter({ from, to, duration, prefix = "", suffix = "" }: { from: number, to: number, duration: number, prefix?: string, suffix?: string }) {
  const nodeRef = useRef<HTMLHeadingElement>(null);
  const inView = useInView(nodeRef, { once: true, margin: "-50px" });
  const prefersReducedMotion = useReducedMotion();
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion) {
      if (nodeRef.current) nodeRef.current.textContent = `${prefix}${to}${suffix}`;
      setComplete(true);
      return;
    }

    let startTime: number;
    let animationFrame: number;

    const tick = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(from + (to - from) * easeOut);
      
      if (nodeRef.current) {
        nodeRef.current.textContent = `${prefix}${current}${suffix}`;
      }

      if (progress < 1) {
        animationFrame = requestAnimationFrame(tick);
      } else {
        setComplete(true);
      }
    };

    animationFrame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animationFrame);
  }, [from, to, duration, inView, prefersReducedMotion, prefix, suffix]);

  return (
    <h3 
      ref={nodeRef} 
      className={`text-4xl font-serif font-semibold text-navy mb-2 relative ${complete ? 'after:content-[""] after:absolute after:inset-0 after:bg-emerald/20 after:blur-md after:z-[-1] after:animate-pulse' : ''}`}
    >
      {prefix}{from}{suffix}
    </h3>
  );
}

export function TrustBar() {
  const prefersReducedMotion = useReducedMotion();

  const stats = [
    {
      icon: <Users className="w-8 h-8 text-emerald mb-4" strokeWidth={1.5} />,
      value: 200,
      suffix: "+",
      prefix: "",
      label: "ลูกค้าที่ไว้วางใจ",
      subtext: "จากหลากหลายอุตสาหกรรม"
    },
    {
      icon: <Award className="w-8 h-8 text-emerald mb-4" strokeWidth={1.5} />,
      value: 18,
      suffix: "",
      prefix: "",
      label: "ปีแห่งความเชี่ยวชาญ",
      subtext: "ด้านบัญชีและภาษี"
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-emerald mb-4" strokeWidth={1.5} />,
      value: 0,
      suffix: "",
      prefix: "DBD", // Special case handled manually if needed, but we can just use 0 -> 0 and show DBD
      customText: "DBD",
      label: "ขึ้นทะเบียนสำนักงานบัญชีคุณภาพ",
      subtext: "กรมพัฒนาธุรกิจการค้า"
    }
  ];

  return (
    <section className="bg-ivory py-16 border-b border-navy/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 divide-y md:divide-y-0 md:divide-x divide-navy/10 relative z-10">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: prefersReducedMotion ? 0 : index * 0.1, duration: 0.6 }}
              className={`flex flex-col items-center text-center group ${index !== 0 ? 'pt-10 md:pt-0' : ''}`}
            >
              <motion.div 
                whileHover={prefersReducedMotion ? {} : { scale: 1.1, rotate: [-2, 2, 0] }}
                transition={{ duration: 0.3 }}
              >
                {stat.icon}
              </motion.div>
              {stat.customText ? (
                <h3 className="text-4xl font-serif font-semibold text-navy mb-2 relative hover:after:content-[''] hover:after:absolute hover:after:inset-0 hover:after:bg-emerald/20 hover:after:blur-md hover:after:z-[-1] transition-all">
                  {stat.customText}
                </h3>
              ) : (
                <Counter from={0} to={stat.value} duration={2000} prefix={stat.prefix} suffix={stat.suffix} />
              )}
              <p className="text-navy font-medium group-hover:text-emerald transition-colors">{stat.label}</p>
              <p className="text-navy/60 text-sm mt-1">{stat.subtext}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
