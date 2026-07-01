import { motion } from "framer-motion";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import ChakkiWheel from "./ChakkiWheel";

export default function CallToAction() {
  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden bg-gradient-to-br from-leaf-dark via-leaf to-wheat-dark">
      <ChakkiWheel size={320} className="absolute -left-20 -bottom-20 text-white/10" />
      <ChakkiWheel size={200} className="absolute right-10 top-10 text-white/10" spinning />

      <div className="relative max-w-4xl mx-auto px-5 md:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white text-balance mb-5">
            Visit Sahaj Atta Chakki Today
          </h2>
          <p className="text-white/85 text-base md:text-lg max-w-xl mx-auto mb-10">
            Walk in for fresh flour or bring your grain for grinding — we're ready with a warm welcome and freshly milled atta.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://www.google.com/maps/search/?api=1&query=Shop+No.+22+Sector+2+Rohtak+Haryana"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-ink font-semibold px-7 py-3.5 rounded-full shadow-lg hover:-translate-y-0.5 transition-transform"
            >
              <MapPin size={18} /> Get Directions
            </a>
            <a
              href="https://wa.me/919711186986"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 glass-dark text-white font-semibold px-7 py-3.5 rounded-full hover:-translate-y-0.5 transition-transform"
            >
              <MessageCircle size={18} /> WhatsApp
            </a>
            <a
              href="tel:+919711186986"
              className="inline-flex items-center gap-2 glass-dark text-white font-semibold px-7 py-3.5 rounded-full hover:-translate-y-0.5 transition-transform"
            >
              <Phone size={18} /> Call Now
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
