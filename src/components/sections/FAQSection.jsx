import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";

const faqs = [
  {
    question: "How does the 7-day free trial work?",
    answer: "Download EPOSE and install it on your computer. All features are fully functional for 7 days with no limitations. You can test thermal printing, khata management, sales reports, product management, and all other features. No credit card required to start the trial."
  },
  {
    question: "Does EPOSE work without internet?",
    answer: "Yes! EPOSE is a completely offline POS system. After installation and activation, you don't need any internet connection. All your data is stored locally on your computer. This ensures you can always operate your business, even during internet outages."
  },
  {
    question: "What is machine code and hardware-locked license?",
    answer: "Machine code is a unique identifier generated from your computer's hardware (like motherboard, processor). Your license is locked to this code, meaning it works only on your specific computer. This prevents unauthorized copying and ensures maximum security for your investment."
  },
  {
    question: "What are the 3 reactivation rights?",
    answer: "If you reinstall Windows, change hardware, or move to a different computer, you can reactivate your license up to 3 times. Simply contact our support with your license key and new machine code, and we'll help you reactivate. This provides flexibility while maintaining security."
  },
  {
    question: "Can I print bills on thermal printer?",
    answer: "Absolutely! EPOSE supports thermal receipt printers. You can configure your printer in settings, customize bill format, and print instantly. The software also supports bill freeze (saving) and reprinting old bills whenever needed."
  },
  {
    question: "How does the Excel bulk import work?",
    answer: "EPOSE provides an Excel template where you can enter hundreds or thousands of products with details like name, price, stock, etc. Simply import this Excel file, and all products are added to your inventory instantly. This saves hours compared to manual entry."
  },
  {
    question: "What is khata management?",
    answer: "Khata is a digital credit book for customers who buy on credit. You can track who owes how much, payment history, credit limits, and outstanding amounts. Generate khata reports anytime to see all pending payments. It's like a traditional ledger book, but digital and easier to manage."
  },
  {
    question: "Is my business data safe?",
    answer: "Yes! All data is stored on your local computer, not on any cloud or external server. EPOSE includes backup and restore features in settings. You can backup your data to external drives or cloud storage manually. Your data never leaves your control."
  },
  {
    question: "What's included in the settings module?",
    answer: "Settings include: Tax configuration (GST, VAT), Backup & Restore data, Keyboard shortcuts customization, Print receipt settings, License details view, General software settings, User management, and more. All essential controls are available in one place."
  },
  {
    question: "Which thermal printers are supported?",
    answer: "EPOSE supports all standard thermal receipt printers that use ESC/POS commands (most common thermal printers). Popular brands like Epson, TVS, Zebra, and others work seamlessly. You can configure printer settings during installation or later in settings."
  }
];

export default function FAQSection() {
  return (
    <section className="py-24 px-6 lg:px-8 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-semibold text-[#0F5156] mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Find answers to common questions about EPOSE features, licensing, and usage.
          </p>
        </div>

        {/* FAQ Accordion */}
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-white border-2 border-gray-200 rounded-xl px-6 data-[state=open]:border-[#7FD4A8]"
            >
              <AccordionTrigger className="text-left font-semibold text-[#0F5156] hover:text-[#0F5156] py-6">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed pb-6">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {/* Contact CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-600">
            Still have questions?{" "}
            <a href="#contact" className="text-[#0F5156] hover:text-[#7FD4A8] font-semibold underline">
              Contact our support team
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
