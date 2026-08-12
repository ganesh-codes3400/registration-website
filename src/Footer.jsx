import { Link } from "react-router-dom";
import {
  FaPhoneAlt,
  FaEnvelope,
  // FaFacebookF,
  // FaTwitter,
  // FaLinkedinIn,
  // FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  // Registration Links
  const regLinks = [
    { text: "GST Registration", path: "/registration/gst" },
    { text: "MSME Registration", path: "/registration/msme" },
    { text: "Shop & Establishment Registration", path: "/registration/shop-establishment" },
    { text: "Food license (FSSAI) Registration", path: "/registration/fssai" },
    { text: "Trade License Registration", path: "/registration/trade-license" },
    { text: "IEC Registration", path: "/registration/iec" },
    { text: "DPIIT Startup India Registration", path: "/registration/dpiit-startup" },
  ];

  // Company Registration Links
  const companyRegLinks = [
    { text: "Private Limited Company (PLC)", path: "/registration/private-limited-company" },
    { text: "Limited Liability Partnership (LLP)", path: "/registration/llp" },
    { text: "One Person Company (OPC)", path: "/registration/one-person-company" },
    { text: "Partnership Firm", path: "/registration/partnership-firm" },
    { text: "Sole Proprietorship", path: "/registration/sole-proprietorship" },
  ];

  // Certification Links
  const certLinks = [
    { text: "ISO Certification", path: "/certification/iso" },
  ];

  return (
    <>
      {/* ================= MAIN FOOTER ================= */}
      <footer className="relative text-white bg-gradient-to-br from-[#1a1040] via-[#2a1f63] to-[#1a1040] pt-16 pb-8 overflow-hidden">
        
        {/* Decorative Background Glow */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 h-96 w-96 rounded-full bg-[#ff875a]/5 blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-96 w-96 rounded-full bg-white/5 blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* ====== TOP ROW: LINKS ====== */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            
            {/* Col 1: Registrations */}
            <div className="flex flex-col items-start">
              <h5 className="text-lg font-semibold mb-4 border-b-2 border-[#ff875a]/50 pb-2 inline-block">
                Registrations
              </h5>
              <ul className="space-y-2">
                {regLinks.map((link, index) => (
                  <li key={index}>
                    <Link
                      to={link.path}
                      className="text-gray-300 hover:text-[#ff875a] transition-colors duration-200 text-sm block text-left"
                    >
                      {link.text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 2: Company Registrations */}
            <div className="flex flex-col items-start">
              <h5 className="text-lg font-semibold mb-4 border-b-2 border-[#ff875a]/50 pb-2 inline-block">
                Company Registration's
              </h5>
              <ul className="space-y-2">
                {companyRegLinks.map((link, index) => (
                  <li key={index}>
                    <Link
                      to={link.path}
                      className="text-gray-300 hover:text-[#ff875a] transition-colors duration-200 text-sm block text-left"
                    >
                      {link.text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Certifications & Other */}
            <div className="flex flex-col items-start">
              <h5 className="text-lg font-semibold mb-4 border-b-2 border-[#ff875a]/50 pb-2 inline-block">
                Certifications
              </h5>
              <ul className="space-y-2">
                {certLinks.map((link, index) => (
                  <li key={index}>
                    <Link
                      to={link.path}
                      className="text-gray-300 hover:text-[#ff875a] transition-colors duration-200 text-sm block text-left"
                    >
                      {link.text}
                    </Link>
                  </li>
                ))}
              </ul>
              
              <div className="mt-6 flex flex-col items-start">
                <h5 className="text-lg font-semibold mb-4 border-b-2 border-[#ff875a]/50 pb-2 inline-block">
                  Our T&C
                </h5>
                <ul className="space-y-2">
                  <li>
                    <a href="/terms-conditions" className="text-gray-300 hover:text-[#ff875a] transition-colors duration-200 text-sm block text-left">
                      Terms & Conditions
                    </a>
                  </li>
                  <li>
                    <a href="/privacy-policy" className="text-gray-300 hover:text-[#ff875a] transition-colors duration-200 text-sm block text-left">
                      Privacy Policy
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Col 4: Contact Info */}
            <div className="flex flex-col items-start">
              <h5 className="text-lg font-semibold mb-4 border-b-2 border-[#ff875a]/50 pb-2 inline-block">
                Contact Info
              </h5>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <FaPhoneAlt className="text-[#ffffff]" />
                  <div>
                    <a href="tel:+91 99484 71711" className="text-gray-300 hover:text-white transition text-sm">
                      +91 99484 71711
                    </a>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <FaEnvelope className="text-[#ffffff]" />
                  <div>
                    <a 
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=info@registration-s.com"
                    target="_blank"
                    rel="noopener noreferrer" 
                    className="text-gray-300 hover:text-white transition text-sm">
                      info@registration-s.com
                    </a>
                  </div>
                </li>
              </ul>

              {/* Social Icons */}
              {/* <div className="flex gap-3 mt-6">
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#ff875a] flex items-center justify-center transition duration-300">
                  <FaFacebookF />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#ff875a] flex items-center justify-center transition duration-300">
                  <FaTwitter />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#ff875a] flex items-center justify-center transition duration-300">
                  <FaLinkedinIn />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#ff875a] flex items-center justify-center transition duration-300">
                  <FaInstagram />
                </a>
              </div> */}
            </div>
          </div>

          {/* ====== MIDDLE ROW: ABOUT ====== */}
          <div className="border-t border-white/10 pt-8 mb-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8 flex flex-col items-start sm:items-start lg:items-start">
                <h5 className="text-lg font-semibold mb-3">REGISTRATIONS</h5>
                <p className="text-gray-300 text-sm leading-relaxed max-w-2xl text-left">
                 REGISTRATIONS is the largest and leading corporate service provider in India and our head office's located in Hyderabad, Bangalore, Chennai, Mumbai, Delhi, Visakhapatnam. Our services Company Registration, Trademark Registration, GST Registration, Copyright Registration, ITR filing, Patent Registration, Import export code Registration, ISO Registration, FSSAI Registration, Labour License, Udyam MSME Registration all over india.
                </p>
              </div>
              <div className="lg:col-span-4 flex items-center lg:justify-end justify-start mt-6 lg:mt-0">
                <Link to="/" className="text-white font-bold text-2xl tracking-wider">
                  REGISTRATIONS
                </Link>
              </div>
            </div>
          </div>

          {/* ====== BOTTOM ROW: COPYRIGHT ====== */}
          <div className="border-t border-white/10 pt-6 text-center">
            <p className="text-gray-400 text-sm">
              Copyright © 2020 - {currentYear}{" "}
              <span className="text-white font-bold">REGISTRATIONS</span> - All rights reserved
            </p>
            <p className="text-gray-400 text-xs mt-1">
              Designed and Developed, Managed by{" "}
              <a href="#" className="text-white font-bold hover:text-[#ff875a] transition">
                TRILLIONS EDGE
              </a>
            </p>
          </div>

        </div>
      </footer>

    
            {/* ================= FLOATING ACTION BUTTONS ================= */}   {/* ================= FLOATING ACTION BUTTONS (PROFESSIONAL LAYER) ================= */}
 <div
  className="footer-action-bar
    fixed bottom-0 left-0 right-0 z-[9999]
    flex justify-center
    px-4 pt-3 pb-5

    bg-gradient-to-t
    from-[#1a1040]/90
    via-[#1a1040]/60
    to-transparent
    backdrop-blur-sm

    lg:bottom-6
    lg:left-auto
    lg:right-6
    lg:p-0
    lg:bg-none
    lg:backdrop-blur-none
  "
>
  <div className="flex flex-col gap-3 w-full max-w-xs">

    {/* Call Button */}
    <a
      href="tel:+919948471711"
      className="
        flex items-center justify-center gap-2
        w-full
        bg-[#C00000]
        hover:bg-[#A00000]
        text-white
        font-bold
        text-sm
        py-3
        px-4
        rounded-xl

        shadow-[0_8px_30px_rgba(192,0,0,0.45)]
        lg:shadow-none

        transition-all duration-300
        hover:scale-[1.02]
        active:scale-95
      "
    >
      <FaPhoneAlt className="text-base" />
      <span className="text-[12px]">+91 9948471711</span>
    </a>

    {/* WhatsApp Button */}
    <a
      href="https://wa.me/919948471711?text=Hi%2C%20I%E2%80%99m%20interested%20in%20Service"
      target="_blank"
      rel="noopener noreferrer"
      className="
        flex items-center justify-center gap-2
        w-full
        bg-[#25D366]
        hover:bg-[#20BD5B]
        text-white
        font-bold
        text-base
        py-3
        px-4
        rounded-xl

        shadow-[0_8px_30px_rgba(37,211,102,0.45)]
        lg:shadow-none

        transition-all duration-300
        hover:scale-[1.02]
        active:scale-95
      "
    >
      <FaWhatsapp className="text-base" />
      <span className="text-[12px]">CHAT ON WHATSAPP</span>
    </a>

  </div>
</div>
    </>
  );
}
