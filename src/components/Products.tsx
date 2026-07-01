import { motion } from "framer-motion";
import { IndianRupee, MessageCircle } from "lucide-react";
import SectionHeading from "./SectionHeading";
import SafeImage from "./SafeImage";
import { products } from "../data/content";

export default function Products() {
  return (
    <section id="products" className="py-24 md:py-32 bg-beige/40 dark:bg-ink transition-colors">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading
          eyebrow="Our Flour Range"
          title="Stone-fresh flour, milled to order"
          description="Every variety is ground in small batches so what reaches you is always fresh, never stocked for weeks."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              whileHover={{ y: -10 }}
              className="group rounded-3xl bg-white dark:bg-white/5 border border-black/5 dark:border-white/10 overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-wheat/15 transition-shadow"
            >
              <div className="relative aspect-square overflow-hidden">
                <SafeImage
                  src={p.image}
                  alt={`${p.name} (${p.nameHindi}) sold at Sahaj Atta Chakki`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-wheat text-ink text-xs font-bold px-3 py-1.5 rounded-full shadow-md flex items-center gap-0.5">
                  <IndianRupee size={11} strokeWidth={3} />
                  {p.price}/{p.unit}
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display font-semibold text-lg text-ink dark:text-cream">{p.name}</h3>
                <p className="font-deva text-sm text-leaf dark:text-wheat-light mb-2">{p.nameHindi}</p>
                <p className="text-stone dark:text-cream/60 text-sm leading-relaxed mb-4">{p.description}</p>
                <a
                  href="https://wa.me/919711186986"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-leaf dark:text-wheat-light font-semibold text-sm hover:gap-2.5 transition-all"
                >
                  <MessageCircle size={15} /> Order now
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
