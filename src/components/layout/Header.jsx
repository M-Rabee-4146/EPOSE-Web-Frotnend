import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200">
      <nav className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-3">
              <svg width="42" height="42" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="42" height="42" rx="8" fill="#0F5156" />
                <path d="M21 12V21L26 26M21 30C15.4772 30 11 25.5228 11 20C11 14.4772 15.4772 10 21 10C26.5228 10 31 14.4772 31 20C31 25.5228 26.5228 30 21 30Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div>
                <div className="text-2xl font-semibold text-[#0F5156] leading-none">EPOSE</div>
                <div className="text-xs text-gray-600">Enterprise POS Engine</div>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-10">
            <Link to="/" className="text-gray-700 hover:text-[#0F5156] transition-colors text-[15px]">
              Home
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-[#0F5156] transition-colors text-[15px]">
              About
            </Link>
            <Link to="/tutorial" className="text-gray-700 hover:text-[#0F5156] transition-colors text-[15px]">
              Tutorial
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-[#0F5156] transition-colors text-[15px]">
              Support
            </Link>
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <Button variant="ghost" className="text-[#0F5156] hover:text-[#0F5156] hover:bg-gray-100">
              Login
            </Button>
            <Button className="bg-[#7FD4A8] hover:bg-[#6BC496] text-[#0F5156] shadow-none">
              Download Free Trial
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-gray-700" />
            ) : (
              <Menu className="w-6 h-6 text-gray-700" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-6 border-t border-gray-200">
            <div className="flex flex-col gap-6">
              <Link to="/" className="text-gray-700 hover:text-[#0F5156] text-[15px]">
                Home
              </Link>
              <Link to="/about" className="text-gray-700 hover:text-[#0F5156] text-[15px]">
                About
              </Link>
              <Link to="/tutorial" className="text-gray-700 hover:text-[#0F5156] text-[15px]">
                Tutorial
              </Link>
              <Link to="/contact" className="text-gray-700 hover:text-[#0F5156] text-[15px]">
                Support
              </Link>
              <div className="flex flex-col gap-3 pt-4 border-t border-gray-200">
                <Button variant="outline" className="w-full border-[#0F5156] text-[#0F5156]">
                  Login
                </Button>
                <Button className="w-full bg-[#7FD4A8] hover:bg-[#6BC496] text-[#0F5156]">
                  Download Free Trial
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
