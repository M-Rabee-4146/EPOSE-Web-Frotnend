import { Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer id="contact" className="bg-white border-t border-gray-200 py-16 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <svg width="42" height="42" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="42" height="42" rx="8" fill="#0F5156" />
                <path d="M21 12V21L26 26M21 30C15.4772 30 11 25.5228 11 20C11 14.4772 15.4772 10 21 10C26.5228 10 31 14.4772 31 20C31 25.5228 26.5228 30 21 30Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div>
                <div className="text-2xl font-semibold text-[#0F5156] leading-none">EPOSE</div>
                <div className="text-xs text-gray-600">Enterprise POS Engine</div>
              </div>
            </div>
            <p className="text-gray-600 leading-relaxed mb-6 max-w-md">
              Complete offline POS solution designed specifically for bike spare parts retailers.
              Trusted across India for reliability, speed, and ease of use.
            </p>
            <div className="space-y-3">
              <a href="tel:+911234567890" className="flex items-center gap-3 text-gray-600 hover:text-[#0F5156] transition-colors">
                <Phone className="w-5 h-5" />
                <span>+91 123 456 7890</span>
              </a>
              <a href="mailto:support@epose.com" className="flex items-center gap-3 text-gray-600 hover:text-[#0F5156] transition-colors">
                <Mail className="w-5 h-5" />
                <span>support@epose.com</span>
              </a>
              <div className="flex items-start gap-3 text-gray-600">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span>Mumbai, Maharashtra, India</span>
              </div>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="text-[#0F5156] font-semibold mb-4">Product</h3>
            <ul className="space-y-3">
              <li><Link to="/" className="text-gray-600 hover:text-[#0F5156] transition-colors text-[15px]">Features</Link></li>
              <li><Link to="/" className="text-gray-600 hover:text-[#0F5156] transition-colors text-[15px]">Pricing</Link></li>
              <li><Link to="/tutorial" className="text-gray-600 hover:text-[#0F5156] transition-colors text-[15px]">How It Works</Link></li>
              <li><Link to="/" className="text-gray-600 hover:text-[#0F5156] transition-colors text-[15px]">Download</Link></li>
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="text-[#0F5156] font-semibold mb-4">Support</h3>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-gray-600 hover:text-[#0F5156] transition-colors text-[15px]">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-600 hover:text-[#0F5156] transition-colors text-[15px]">Contact Us</Link></li>
              <li><Link to="/tutorial" className="text-gray-600 hover:text-[#0F5156] transition-colors text-[15px]">Video Tutorials</Link></li>
              <li><Link to="/tutorial" className="text-gray-600 hover:text-[#0F5156] transition-colors text-[15px]">User Manual</Link></li>
              <li><Link to="/tutorial" className="text-gray-600 hover:text-[#0F5156] transition-colors text-[15px]">License Reactivation</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-600 text-sm">
              © 2026 EPOSE. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-600 hover:text-[#0F5156] transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-600 hover:text-[#0F5156] transition-colors">Terms of Service</a>
              <a href="#" className="text-gray-600 hover:text-[#0F5156] transition-colors">Refund Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
