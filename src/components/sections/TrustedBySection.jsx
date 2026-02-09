import { ImageWithFallback } from "@/components/common/ImageWithFallback";
import { motion } from "framer-motion";

const brands = [
  { name: "Honda", logo: "🏍️" },
  { name: "Yamaha", logo: "🏍️" },
  { name: "Bajaj", logo: "🏍️" },
  { name: "Hero", logo: "🏍️" },
  { name: "TVS", logo: "🏍️" },
  { name: "Royal Enfield", logo: "🏍️" },
  { name: "Suzuki", logo: "🏍️" },
  { name: "KTM", logo: "🏍️" }
];

export default function TrustedBySection() {
  return (
    <section className="py-16 px-6 lg:px-8 bg-white border-y border-gray-200">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-gray-600 text-lg mb-8">
            Trusted by retailers of all major bike brands
          </p>
        </div>

        {/* Brand logos grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8 items-center">
          {brands.map((brand, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.6 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ opacity: 1, scale: 1.1 }}
              className="flex flex-col items-center justify-center gap-2 transition-all cursor-default"
            >
              <div className="text-4xl">{brand.logo}</div>
              <span className="text-sm font-medium text-gray-600">{brand.name}</span>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-gray-200">
          {[
            { value: "5000+", label: "Active Shops" },
            { value: "50L+", label: "Bills Generated" },
            { value: "15+", label: "States Covered" },
            { value: "4.8/5", label: "User Rating" }
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + idx * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl font-semibold text-[#0F5156] mb-2">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
