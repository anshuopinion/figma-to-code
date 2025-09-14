import { useState } from 'react';

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-[#E5E8EB] bg-[#121A21] backdrop-blur-sm">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-6 lg:px-10 py-3">
        <div className="flex items-center gap-4">
          <div className="w-4 h-4">
            <img src="/images/home/logo.svg" alt="Logo" className="w-full h-full" />
          </div>
          <h1 className="text-[#FFFFFF] font-bold text-base sm:text-lg leading-[1.28]" style={{ fontFamily: 'Space Grotesk' }}>
            Anshu Academy
          </h1>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          <div className="flex items-center gap-9 h-10">
            <div className="flex items-center">
              <span className="text-[#FFFFFF] font-medium text-sm leading-[1.5] cursor-pointer hover:text-[#1273D4] transition-colors" style={{ fontFamily: 'Space Grotesk' }}>
                Courses
              </span>
            </div>
            <div className="flex items-center">
              <span className="text-[#FFFFFF] font-medium text-sm leading-[1.5] cursor-pointer hover:text-[#1273D4] transition-colors" style={{ fontFamily: 'Space Grotesk' }}>
                Instructors
              </span>
            </div>
            <div className="flex items-center">
              <span className="text-[#FFFFFF] font-medium text-sm leading-[1.5] cursor-pointer hover:text-[#1273D4] transition-colors" style={{ fontFamily: 'Space Grotesk' }}>
                About Us
              </span>
            </div>
            <div className="flex items-center">
              <span className="text-[#FFFFFF] font-medium text-sm leading-[1.5] cursor-pointer hover:text-[#1273D4] transition-colors" style={{ fontFamily: 'Space Grotesk' }}>
                Contact
              </span>
            </div>
          </div>

          <div className="flex gap-2">
            <button className="flex justify-center items-center px-4 h-10 bg-[#1273D4] rounded-lg hover:bg-[#0f5ea8] transition-colors">
              <span className="text-[#FFFFFF] font-bold text-sm leading-[1.5] text-center" style={{ fontFamily: 'Space Grotesk' }}>
                Get Started
              </span>
            </button>
            <button className="flex justify-center items-center px-4 h-10 bg-[#243647] rounded-lg hover:bg-[#1a2834] transition-colors">
              <span className="text-[#FFFFFF] font-bold text-sm leading-[1.5] text-center" style={{ fontFamily: 'Space Grotesk' }}>
                Login
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden">
          <button
            onClick={toggleMobileMenu}
            className="flex justify-center items-center px-3 py-2 bg-[#1273D4] rounded-lg hover:bg-[#0f5ea8] transition-colors"
          >
            <span className="text-[#FFFFFF] font-bold text-sm" style={{ fontFamily: 'Space Grotesk' }}>
              {isMobileMenuOpen ? 'Close' : 'Menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#121A21] border-t border-[#E5E8EB]">
          <div className="px-4 py-4 space-y-4">
            {/* Mobile Menu Items */}
            <div className="flex flex-col space-y-4">
              <span className="text-[#FFFFFF] font-medium text-base leading-[1.5] cursor-pointer hover:text-[#1273D4] transition-colors py-2" style={{ fontFamily: 'Space Grotesk' }}>
                Courses
              </span>
              <span className="text-[#FFFFFF] font-medium text-base leading-[1.5] cursor-pointer hover:text-[#1273D4] transition-colors py-2" style={{ fontFamily: 'Space Grotesk' }}>
                Instructors
              </span>
              <span className="text-[#FFFFFF] font-medium text-base leading-[1.5] cursor-pointer hover:text-[#1273D4] transition-colors py-2" style={{ fontFamily: 'Space Grotesk' }}>
                About Us
              </span>
              <span className="text-[#FFFFFF] font-medium text-base leading-[1.5] cursor-pointer hover:text-[#1273D4] transition-colors py-2" style={{ fontFamily: 'Space Grotesk' }}>
                Contact
              </span>
            </div>

            {/* Mobile Menu Buttons */}
            <div className="flex flex-col space-y-3 pt-4 border-t border-[#243647]">
              <button className="flex justify-center items-center px-4 py-3 bg-[#1273D4] rounded-lg hover:bg-[#0f5ea8] transition-colors w-full">
                <span className="text-[#FFFFFF] font-bold text-sm leading-[1.5] text-center" style={{ fontFamily: 'Space Grotesk' }}>
                  Get Started
                </span>
              </button>
              <button className="flex justify-center items-center px-4 py-3 bg-[#243647] rounded-lg hover:bg-[#1a2834] transition-colors w-full">
                <span className="text-[#FFFFFF] font-bold text-sm leading-[1.5] text-center" style={{ fontFamily: 'Space Grotesk' }}>
                  Login
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}