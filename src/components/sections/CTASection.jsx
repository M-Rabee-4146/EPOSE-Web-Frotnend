import { Button } from "@/components/ui/button";
import { Download, ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-24 px-6 lg:px-8 bg-[#0F5156]">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl lg:text-5xl font-semibold text-white mb-6">
          Ready to Digitize Your Bike Shop?
        </h2>
        <p className="text-xl text-gray-300 mb-10 leading-relaxed">
          Join thousands of bike spare parts retailers using EPOSE. Start your free 7-day trial with complete access to all features.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <Button size="lg" className="bg-[#7FD4A8] hover:bg-[#6BC496] text-[#0F5156] shadow-none px-8 py-6 text-base">
            <Download className="w-5 h-5 mr-2" />
            Download Free Trial
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="bg-transparent text-white border-2 border-white hover:bg-white/10 px-8 py-6 text-base"
          >
            View Pricing
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-8 text-gray-300 text-sm">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-[#7FD4A8]" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>7-day free trial</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-[#7FD4A8]" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>100% offline POS</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-[#7FD4A8]" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>3 reactivation rights</span>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/20">
          <p className="text-gray-400 text-sm">
            For Windows 7, 8, 10, 11 • Thermal printer supported • Excel import ready
          </p>
        </div>
      </div>
    </section>
  );
}
