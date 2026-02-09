import HeroSection from "@/components/sections/HeroSection";
import TrustedBySection from "@/components/sections/TrustedBySection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import ProductShowcase from "@/components/sections/ProductShowcase";
import PricingSection from "@/components/sections/PricingSection";
import ActivationSection from "@/components/sections/ActivationSection";
import TrialCTASection from "@/components/sections/TrialCTASection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import FAQSection from "@/components/sections/FAQSection";
import CTASection from "@/components/sections/CTASection";

export default function Home() {
    return (
        <>
            <HeroSection />
            <TrustedBySection />
            <FeaturesSection />
            <ProductShowcase />
            <PricingSection />
            <ActivationSection />
            <TrialCTASection />
            <TestimonialsSection />
            <FAQSection />
            <CTASection />
        </>
    );
}
