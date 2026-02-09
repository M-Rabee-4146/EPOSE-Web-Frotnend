import { motion } from "framer-motion";
import { Download, Terminal, Key, PlayCircle, BookOpen, CheckCircle, Info } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Tutorial() {
    const steps = [
        {
            title: "Download & Install",
            content: "First, download the EPOSE installer. Run the .exe file and follow the on-screen instructions. It works on Windows 7, 8, 10, and 11.",
            icon: Download,
            color: "bg-blue-100 text-blue-600"
        },
        {
            title: "Getting Machine Code",
            content: "Open EPOSE. Go to 'License' section in Settings. You will see a 25-character 'Machine Code'. Copy this code accurately.",
            icon: Terminal,
            color: "bg-purple-100 text-purple-600"
        },
        {
            title: "Purchase License",
            content: "Contact our sales team with your Machine Code. Once payment is confirmed, we will generate your unique License Key.",
            icon: Key,
            color: "bg-green-100 text-green-600"
        },
        {
            title: "Activation",
            content: "Enter the License Key in the activation box in EPOSE. Click 'Activate'. Your software is now ready for lifetime use!",
            icon: CheckCircle,
            color: "bg-[#7FD4A8]/20 text-[#0F5156]"
        }
    ];

    return (
        <div className="pt-20">
            {/* Header */}
            <section className="py-20 px-6 lg:px-8 bg-gray-50 border-b border-gray-200">
                <div className="max-w-7xl mx-auto text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl lg:text-6xl font-bold text-[#0F5156] mb-6"
                    >
                        Getting Started with EPOSE
                    </motion.h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Everything you need to know about installing, obtaining a license, and activating your EPOSE POS system.
                    </p>
                </div>
            </section>

            {/* Steps Section */}
            <section className="py-24 px-6 lg:px-8 bg-white">
                <div className="max-w-5xl mx-auto">
                    <div className="space-y-16">
                        {steps.map((step, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="flex flex-col md:flex-row gap-8 items-start"
                            >
                                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 ${step.color}`}>
                                    <step.icon className="w-8 h-8" />
                                </div>
                                <div className="space-y-4">
                                    <div className="text-[#7FD4A8] font-bold text-sm uppercase tracking-wider">Step {i + 1}</div>
                                    <h2 className="text-3xl font-bold text-[#0F5156]">{step.title}</h2>
                                    <p className="text-gray-600 text-lg leading-relaxed">{step.content}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Video Tutorial Placeholder */}
            <section className="py-24 px-6 lg:px-8 bg-[#0F5156] text-white">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-8">
                            <h2 className="text-4xl font-bold">Watch Video Tutorial</h2>
                            <p className="text-gray-300 text-lg">
                                Prefer watching? Our step-by-step video guide covers everything from
                                adding your first product to managing complex khata accounts.
                            </p>
                            <div className="space-y-4">
                                {[
                                    "How to import products from Excel",
                                    "Fast billing with barcode scanner",
                                    "Managing credit (Khata) customers",
                                    "Viewing sales analytics & graphs"
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <PlayCircle className="w-5 h-5 text-[#7FD4A8]" />
                                        <span>{item}</span>
                                    </div>
                                ))}
                            </div>
                            <Button size="lg" className="bg-[#7FD4A8] text-[#0F5156] hover:bg-[#6BC496] font-bold">
                                Go to YouTube Playlist
                            </Button>
                        </div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            className="aspect-video bg-black/20 rounded-3xl border-2 border-white/10 flex items-center justify-center group cursor-pointer overflow-hidden relative"
                        >
                            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-[#0F5156] group-hover:scale-110 transition-transform shadow-2xl z-10">
                                <PlayCircle className="w-10 h-10 fill-current" />
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* FAQ Link */}
            <section className="py-24 px-6 lg:px-8 bg-white text-center">
                <div className="max-w-3xl mx-auto space-y-8">
                    <Info className="w-16 h-16 text-[#0F5156] mx-auto opacity-20" />
                    <h2 className="text-3xl font-bold text-[#0F5156]">Still Have Questions?</h2>
                    <p className="text-gray-600 text-lg">
                        Check our comprehensive FAQ section or reach out to our support team directly
                        via WhatsApp or Email. We're here to help you 24/7.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Button variant="outline" className="border-[#0F5156] text-[#0F5156]">
                            View Full FAQ
                        </Button>
                        <Button className="bg-[#0F5156] text-white">
                            Contact Support
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    );
}
