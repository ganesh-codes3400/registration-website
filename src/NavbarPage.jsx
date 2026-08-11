import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaChevronDown,
  FaBars,
  FaTimes,
  FaPhoneAlt,
} from "react-icons/fa";

import logo from "./assets/logo-nav.png";

export default function NavbarPage() {
  const [mobileMenu, setMobileMenu] = useState(false);

  const registrations = [
    { text: "Company Registration", path: "/registration/company-registration" },
    { text: "Private Limited Company", path: "/registration/private-limited-company"},
    { text: "LLP Registration", path: "/registration/llp" },
    { text: "One Person Company Registration", path: "/registration/one-person-company" },
    { text: "Partnership Firm Registration", path: "/registration/partnership-firm" },
    { text: "Sole Proprietorship Registration", path: "/registration/sole-proprietorship" },
    { text: "GST Registration", path: "/registration/gst" },
    { text: "MSME Registration", path: "/registration/msme" },
    { text: "FSSAI Registration", path: "/registration/fssai" },
    { text: "Trademark Registration", path: "/registration/trademark" },
    { text: "IEC Registration", path: "/registration/iec" },
    { text: "DPIIT Startup India Registration", path: "/registration/dpiit-startup" },
    { text: "Shop Establishment Registration", path: "/registration/shop-establishment" },
    { text: "Trade License Registration", path: "/registration/trade-license" },
  ];

  const certifications = [
    { text: "ISO Certification", path: "/certification/iso" },
  ];

  // ==========================================
  // BEAUTIFIED DROPDOWN ITEM COMPONENT
  // ==========================================
  const DropdownItem = ({ text, path }) => (
    <li>
      <Link
        to={path}
        className="block px-5 py-3 text-sm text-gray-700 hover:bg-[#392c7d] hover:text-white transition-all duration-200 no-underline border-b border-gray-50 last:border-0 text-left"
      >
        {text}
      </Link>
    </li>
  );

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      {/* Outer container */}
      <div className="w-full px-4 sm:px-6 lg:max-w-7xl lg:mx-auto">

        <div className="flex items-center justify-between h-16 sm:h-15">

          {/* Logo - Fixed on the left */}
          <div className="flex-shrink-0">
            <Link to="/">
              <img
                src={logo}
                alt="Logo"
                className="h-8 sm:h-10 w-auto object-contain"
              />
            </Link>
          </div>

          {/* Desktop Menu - PERFECTLY CENTERED */}
          <nav className="hidden lg:flex items-center justify-center flex-1 gap-8">

            {/* Home */}
            <Link
              to="/"
              className="font-medium text-gray-700 hover:text-[#bb1920] no-underline transition"
            >
              Home
            </Link>

            {/* ===== REGISTRATIONS ===== */}
            <div className="relative group">

              <button className="flex items-center gap-1 font-medium text-gray-700 hover:text-[#bb1920] transition">
                Registrations
                <FaChevronDown className="text-xs group-hover:rotate-180 transition duration-300" />
              </button>

              {/* Dropdown with pointer arrow on top */}
              <div className="absolute top-full left-0 w-[320px] mt-3 rounded-xl bg-white shadow-2xl border border-gray-100 invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-300 origin-top scale-95 group-hover:scale-100 z-50 overflow-hidden">

                {/* Decorative top arrow */}
                <div className="absolute -top-2 left-6 w-4 h-4 bg-white border-t border-l border-gray-100 rotate-45"></div>

                <ul className="max-h-[400px] overflow-y-auto py-2 custom-scrollbar">
                  {registrations.map((item, index) => (
                    <DropdownItem key={index} text={item.text} path={item.path} />
                  ))}
                </ul>
              </div>

            </div>

            {/* ===== CERTIFICATIONS ===== */}
            <div className="relative group">

              <button className="flex items-center gap-1 font-medium text-gray-700 hover:text-[#bb1920] transition">
                Certifications
                <FaChevronDown className="text-xs group-hover:rotate-180 transition duration-300" />
              </button>

              <div className="absolute top-full left-0 w-[240px] mt-3 rounded-xl bg-white shadow-2xl border border-gray-100 invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-300 origin-top scale-95 group-hover:scale-100 z-50 overflow-hidden">

                <div className="absolute -top-2 left-6 w-4 h-4 bg-white border-t border-l border-gray-100 rotate-45"></div>

                <ul className="py-2">
                  {certifications.map((item, index) => (
                    <DropdownItem key={index} text={item.text} path={item.path} />
                  ))}
                </ul>
              </div>

            </div>

          </nav>

          {/* Call Button - Flushed to the right edge */}
          <a
            href="tel:+919948471711"
            className="hidden lg:flex items-center gap-2 bg-transparent 
            text-gray-700 border-[1.5px] border-[#B70000] px-4 py-2 rounded-full
             hover:bg-[#B70000] hover:text-white transition duration-300 ml-auto"
          >
            <FaPhoneAlt className="text-sm" />
            <span className="text-sm font-medium">+91 99484 71711</span>
          </a>

          {/* Mobile Button - Now visible on all mobile sizes */}
          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="lg:hidden text-xl sm:text-2xl text-gray-700 ml-auto"
          >
            {mobileMenu ? <FaTimes /> : <FaBars />}
          </button>

        </div>


        {/* ===== MOBILE MENU ===== */}
        {mobileMenu && (
          <div className="lg:hidden py-6 border-t border-gray-200 bg-white">
            <div className="flex flex-col items-center gap-4">

              {/* Home - Centered */}
              <Link
                to="/"
                className="font-medium text-gray-700 hover:text-[#bb1920] no-underline text-center w-full py-2"
                onClick={() => setMobileMenu(false)}
              >
                Home
              </Link>

              {/* Mobile Registrations Accordion - Centered */}
              <details className="w-full px-4">
                <summary className="cursor-pointer font-medium text-gray-700 list-none flex items-center justify-center gap-2 py-2">
                  <span>Registrations</span>
                  <FaChevronDown className="text-xs transition-transform group-open:rotate-180" />
                </summary>

                <ul className="mt-3 flex flex-col items-center rounded-xl overflow-hidden w-full max-w-sm mx-auto">
                  {registrations.map((item, index) => (
                    <li key={index} className="w-full">
                      <Link
                        to={item.path}
                        className="block w-full text-center text-sm text-gray-600 
                   active:bg-[#392c7d] active:text-white
                   focus:bg-[#392c7d] focus:text-white
                   transition-colors duration-200 no-underline py-3 px-4"
                        onClick={() => setMobileMenu(false)}
                      >
                        {item.text}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>

              {/* Mobile Certifications Accordion - Centered */}
              <details className="w-full px-4">
                <summary className="cursor-pointer font-medium text-gray-700 list-none flex items-center justify-center gap-2 py-2">
                  <span>Certifications</span>
                  <FaChevronDown className="text-xs transition-transform group-open:rotate-180" />
                </summary>

                <ul className="mt-3 flex flex-col items-center rounded-xl overflow-hidden w-full max-w-sm mx-auto">
                  {certifications.map((item, index) => (
                    <li key={index} className="w-full">
                      <Link
                        to={item.path}
                        className="block w-full text-center text-sm text-gray-600 
                   active:bg-[#392c7d] active:text-white
                   focus:bg-[#392c7d] focus:text-white
                   transition-colors duration-200 no-underline py-3 px-4"
                        onClick={() => setMobileMenu(false)}
                      >
                        {item.text}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>


              {/* Call Now Button - Centered */}
              <a
                href="tel:+91 99484 71711"
                className="mt-4 bg-[#392c7d] text-white text-center rounded-full py-3 px-8 no-underline font-medium w-full max-w-xs"
              >
                Call Now
              </a>

            </div>
          </div>
        )}

      </div>

      {/* ==========================================
          CSS FOR CUSTOM SCROLLBAR
         ========================================== */}
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #392c7d;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #2a1f63;
        }
        .custom-scrollbar {
          scrollbar-width: thin;
          scrollbar-color: #392c7d #f1f1f1;
        }
      `}</style>
    </header>
  );
}