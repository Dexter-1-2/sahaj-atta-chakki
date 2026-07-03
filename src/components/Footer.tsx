import { MapPin, Phone, MessageCircle, Clock, Share2, AtSign } from "lucide-react";
import ChakkiWheel from "./ChakkiWheel";

async function handleShare() {
  const shareData = {
    title: "सहज आटा चक्की | 100% Pure Fresh Flour",
    text: "Check out Sahaj Atta Chakki — 100% pure freshly ground flour & grinding service in Rohtak, Sector 2. Shop No. 22.",
    url: window.location.href,
  };
  if (navigator.share) {
    try { await navigator.share(shareData); } catch (_) { /* dismissed */ }
  } else {
    await navigator.clipboard.writeText(window.location.href);
    alert("Link copied to clipboard!");
  }
}

export default function Footer() {
  return (
    <footer className="bg-ink text-cream/80">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <ChakkiWheel size={32} className="text-wheat-light" spinning={false} />
            <div className="flex flex-col leading-none">
              <span className="font-deva text-lg text-cream">सहज आटा चक्की</span>
              <span className="text-[10px] tracking-[0.18em] uppercase text-cream/50">Sahaj Atta Chakki</span>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-cream/60">100% Purity • Freshly Ground • Trusted Quality</p>
        </div>

        <div>
          <h4 className="font-display font-semibold text-cream mb-4">Visit Us</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2.5"><MapPin size={16} className="shrink-0 mt-0.5 text-wheat-light" /> Shop No. 22, Sector 2, Rohtak, Haryana</li>
            <li className="flex gap-2.5"><Clock size={16} className="shrink-0 mt-0.5 text-wheat-light" /> Mon–Sun: 7:00 AM – 7:00 PM</li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold text-cream mb-4">Get In Touch</h4>
          <ul className="space-y-3 text-sm">
            <li><a href="tel:+919711186986" className="flex gap-2.5 hover:text-wheat-light transition-colors"><Phone size={16} className="text-wheat-light" /> +91 97111 86986</a></li>
            <li><a href="https://wa.me/919711186986" target="_blank" rel="noopener noreferrer" className="flex gap-2.5 hover:text-wheat-light transition-colors"><MessageCircle size={16} className="text-wheat-light" /> WhatsApp Us</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold text-cream mb-4">Follow Us</h4>
          <div className="flex gap-3">
            <button onClick={handleShare} aria-label="Share this website" className="w-10 h-10 rounded-full bg-white/10 hover:bg-wheat hover:text-ink flex items-center justify-center transition-colors">
              <Share2 size={17} />
            </button>
            <a href="https://wa.me/919711186986" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="w-10 h-10 rounded-full bg-white/10 hover:bg-wheat hover:text-ink flex items-center justify-center transition-colors">
              <AtSign size={17} />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-xs text-cream/45">
        © {new Date().getFullYear()} Sahaj Atta Chakki. All rights reserved.
      </div>
    </footer>
  );
}
