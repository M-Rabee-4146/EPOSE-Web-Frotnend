import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Single Shop License",
    price: "₹4,999",
    period: "one-time payment",
    description: "Perfect for individual bike spare parts shop",
    features: [
      "Single machine license",
      "All core POS features",
      "Khata management",
      "Thermal bill printing",
      "Sales reports & graphs",
      "Product management",
      "Excel bulk import",
      "3 reactivation rights",
      "7-day free trial",
      "Email support"
    ],
    cta: "Start 7-Day Free Trial",
    highlighted: false
  },
  {
    name: "Multi-Shop License",
    price: "₹12,999",
    period: "one-time payment",
    description: "For businesses with multiple locations",
    features: [
      "Up to 3 machine licenses",
      "All Single Shop features",
      "Multi-location support",
      "Centralized reporting",
      "Priority support",
      "3 reactivation per license",
      "Advanced analytics",
      "Custom shortcuts",
      "7-day free trial",
      "Phone & email support"
    ],
    cta: "Start 7-Day Free Trial",
    highlighted: true
  },
  {
    name: "Enterprise License",
    price: "Custom",
    period: "tailored pricing",
    description: "For large chains and distributors",
    features: [
      "Unlimited machine licenses",
      "All Multi-Shop features",
      "White-label options",
      "Custom integrations",
      "On-site installation",
      "Dedicated account manager",
      "24/7 priority support",
      "Custom feature development",
      "Free updates forever",
      "Training included"
    ],
    cta: "Contact Sales",
    highlighted: false
  }
];

export default function PricingSection() {
  return (
    <section id="pricing" className="py-24 px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h2 className="text-4xl lg:text-5xl font-semibold text-[#0F5156] mb-6">
            Simple, Affordable Pricing
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            One-time investment. No monthly fees. Hardware-locked license for maximum security. Try free for 7 days.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
              whileHover={{ y: -10, transition: { duration: 0.2 } }}
              className={`rounded-xl p-8 relative ${plan.highlighted
                  ? "bg-[#0F5156] text-white shadow-2xl scale-105 z-10"
                  : "bg-white border-2 border-gray-200"
                }`}
            >
              <div className="mb-8">
                <h3 className={`text-2xl font-semibold mb-2 ${plan.highlighted ? 'text-white' : 'text-[#0F5156]'}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm mb-6 ${plan.highlighted ? 'text-gray-300' : 'text-gray-600'}`}>
                  {plan.description}
                </p>
                <div className="mb-2">
                  <span className={`text-5xl font-semibold ${plan.highlighted ? 'text-white' : 'text-[#0F5156]'}`}>
                    {plan.price}
                  </span>
                </div>
                <p className={`text-sm ${plan.highlighted ? 'text-gray-300' : 'text-gray-600'}`}>
                  {plan.period}
                </p>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <div className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5 ${plan.highlighted ? 'bg-[#7FD4A8]' : 'bg-gray-100'
                      }`}>
                      <Check className={`w-3 h-3 ${plan.highlighted ? 'text-[#0F5156]' : 'text-[#0F5156]'}`} />
                    </div>
                    <span className={`text-sm ${plan.highlighted ? 'text-gray-200' : 'text-gray-700'}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                className={`w-full transform transition-all active:scale-95 ${plan.highlighted
                    ? "bg-[#7FD4A8] hover:bg-[#6BC496] text-[#0F5156] shadow-lg"
                    : "bg-white hover:bg-gray-50 text-[#0F5156] border-2 border-[#0F5156]"
                  }`}
                size="lg"
              >
                {plan.cta}
              </Button>
            </motion.div>
          ))}
        </div>

        {/* License Info */}
        <div className="mt-16 bg-gray-50 rounded-xl p-8 border border-gray-200">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-[#0F5156] mb-3">Hardware-Locked License</h3>
              <p className="text-gray-600 leading-relaxed">
                Your license is generated based on your machine code (hardware ID). This ensures maximum security
                and prevents unauthorized use. The license works only on your registered machine.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-[#0F5156] mb-3">3 Reactivation Rights</h3>
              <p className="text-gray-600 leading-relaxed">
                If you change your Windows installation or upgrade hardware, you can reactivate your license up to 3 times.
                This provides flexibility while maintaining security.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
