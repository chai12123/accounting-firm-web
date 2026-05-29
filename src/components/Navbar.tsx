import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: "หน้าแรก", href: "#" },
    { name: "บริการ", href: "#services" },
    { name: "แพ็กเกจราคา", href: "#pricing" },
    { name: "เกี่ยวกับเรา", href: "#about" },
    { name: "บทความ", href: "#" },
    { name: "ติดต่อ", href: "#contact" },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-navy text-white shadow-md py-4" : "bg-transparent text-white py-6"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ duration: 1 }}
            className="flex items-center space-x-3"
          >
            <div className="w-10 h-10 border border-gold flex items-center justify-center font-serif text-gold text-xl">
              P
            </div>
            <span className="font-serif text-2xl font-bold tracking-tight leading-tight">Pattarakit<br/><span className="text-[10px] font-sans font-normal opacity-80 uppercase tracking-widest block">Accounting</span></span>
          </motion.div>
          
          <nav className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <a key={link.name} href={link.href} className="group relative text-sm font-medium transition-colors">
                {link.name}
                <span className="absolute left-0 bottom-0 w-full h-[1.5px] bg-emerald scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></span>
              </a>
            ))}
            <motion.a 
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              href="#contact" 
              className="bg-emerald hover:bg-emerald/90 text-white px-5 py-2 rounded-full text-sm font-medium transition-colors"
            >
              ปรึกษาฟรี
            </motion.a>
          </nav>

          <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-navy shadow-lg py-4 px-4 flex flex-col space-y-4 md:hidden border-t border-white/10"
          >
            {links.map((link) => (
              <a key={link.name} href={link.href} onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium hover:text-emerald transition-colors px-2 py-1">
                {link.name}
              </a>
            ))}
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="bg-emerald hover:bg-emerald/90 text-white px-5 py-2 rounded-full text-sm font-medium transition-colors inline-block text-center mt-2">
              ปรึกษาฟรี
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
