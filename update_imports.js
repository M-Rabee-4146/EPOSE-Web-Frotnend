import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const srcDir = path.resolve(__dirname, './src');

function walk(dir, callback) {
    fs.readdirSync(dir).forEach(f => {
        let dirPath = path.join(dir, f);
        let isDirectory = fs.statSync(dirPath).isDirectory();
        isDirectory ? walk(dirPath, callback) : callback(path.join(dir, f));
    });
}

const replacements = [
    { from: /@\/app\/components\/ui\//g, to: '@/components/ui/' },
    { from: /@\/app\/components\/figma\//g, to: '@/components/common/' },
    { from: /@\/app\/components\/Header/g, to: '@/components/layout/Header' },
    { from: /@\/app\/components\/Footer/g, to: '@/components/layout/Footer' },
    // Handle sections
    { from: /@\/app\/components\/HeroSection/g, to: '@/components/sections/HeroSection' },
    { from: /@\/app\/components\/TrustedBySection/g, to: '@/components/sections/TrustedBySection' },
    { from: /@\/app\/components\/FeaturesSection/g, to: '@/components/sections/FeaturesSection' },
    { from: /@\/app\/components\/ProductShowcase/g, to: '@/components/sections/ProductShowcase' },
    { from: /@\/app\/components\/PricingSection/g, to: '@/components/sections/PricingSection' },
    { from: /@\/app\/components\/ActivationSection/g, to: '@/components/sections/ActivationSection' },
    { from: /@\/app\/components\/TrialCTASection/g, to: '@/components/sections/TrialCTASection' },
    { from: /@\/app\/components\/TestimonialsSection/g, to: '@/components/sections/TestimonialsSection' },
    { from: /@\/app\/components\/FAQSection/g, to: '@/components/sections/FAQSection' },
    { from: /@\/app\/components\/CTASection/g, to: '@/components/sections/CTASection' },
    // Relative imports fix (if any)
    { from: /\/app\/App/g, to: '/App' }
];

walk(srcDir, (filePath) => {
    if (filePath.endsWith('.js') || filePath.endsWith('.jsx')) {
        let content = fs.readFileSync(filePath, 'utf8');
        let original = content;

        replacements.forEach(r => {
            content = content.replace(r.from, r.to);
        });

        if (content !== original) {
            fs.writeFileSync(filePath, content);
            console.log(`Updated imports in: ${filePath}`);
        }
    }
});
