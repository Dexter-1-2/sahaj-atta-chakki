import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export default function FloatingWhatsApp() {
  return (
    <motion.a
      href="https://wa.me/919711186986"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 200, damping: 14 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-leaf text-white flex items-center justify-center shadow-xl shadow-leaf/40"
    >
      <span className="absolute inset-0 rounded-full bg-leaf animate-ping opacity-40" />
      <MessageCircle size={26} className="relative" />
    </motion.a>
  );
}
