import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Moon, Sun } from "lucide-react";
import ChakkiWheel from "./ChakkiWheel";

const links = [
  { label: "Products", href: "#products" },
  { label: "Grinding Service", href: "#grinding" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

interface NavbarProps {
  dark: boolean;
  onToggleDark: () => void;
}

export default function Navbar({ dark, onToggleDark }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className={`flex items-center justify-between rounded-2xl px-4 md:px-6 py-3 transition-all duration-300 ${
          scrolled ? "glass dark:glass-dark shadow-lg shadow-black/5" : ""
        }`}>
          <a href="#home" className="flex items-center gap-2.5 group">
            <ChakkiWheel size={32} className="text-wheat-dark dark:text-wheat-light" />
            <div className="flex flex-col leading-none">
              <span className="font-deva text-lg md:text-xl text-ink dark:text-cream">सहज आटा चक्की</span>
              <span className="text-[10px] tracking-[0.18em] uppercase text-stone dark:text-cream/60">Sahaj Atta Chakki</span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-ink/80 dark:text-cream/80 hover:text-leaf dark:hover:text-wheat-light transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={onToggleDark}
              aria-label="Toggle dark mode"
              className="p-2.5 rounded-full text-ink/70 dark:text-cream/70 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <a
              href="tel:+919711186986"
              className="flex items-center gap-2 bg-leaf hover:bg-leaf-dark text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors shadow-md shadow-leaf/30"
            >
              <Phone size={15} /> Call Now
            </a>
          </div>

          <button
            className="lg:hidden p-2 text-ink dark:text-cream"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden overflow-hidden"
            >
              <div className="glass dark:glass-dark mt-2 rounded-2xl p-5 flex flex-col gap-1">
                {links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="py-3 px-2 text-ink dark:text-cream font-medium border-b border-black/5 dark:border-white/10 last:border-0"
                  >
                    {l.label}
                  </a>
                ))}
                <div className="flex items-center gap-3 mt-4">
                  <button
                    onClick={onToggleDark}
                    className="p-3 rounded-full bg-black/5 dark:bg-white/10 text-ink dark:text-cream"
                  >
                    {dark ? <Sun size={18} /> : <Moon size={18} />}
                  </button>
                  <a
                    href="tel:+919711186986"
                    className="flex-1 flex items-center justify-center gap-2 bg-leaf text-white text-sm font-semibold px-5 py-3 rounded-full"
                  >
                    <Phone size={15} /> Call Now
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
