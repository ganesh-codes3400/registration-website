import { useEffect } from "react";
import NavbarPage from "../NavbarPage";
import Footer from "../Footer";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  FaShieldAlt,
  FaUserLock,
  FaCookieBite,
  FaFileAlt,
  FaClipboardList,
  FaEnvelope,
  FaDatabase,
  
  FaSyncAlt,
} from "react-icons/fa";
import SEO from '../SEO'
export default function PrivacyPolicyPage() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, offset: 100 });
  }, []);

  return (
    <div className="min-h-screen bg-white">
       <SEO
  title="Privacy Policy | Registrations"
  description="Read the Privacy Policy of Registrations to understand how we collect, use, protect and manage your personal information."
  canonical="https://www.registration-s.com/privacy-policy"
  keywords="Privacy Policy, Registrations Privacy Policy, Data Privacy, Personal Information Policy"
/>
      <NavbarPage />

      {/* ================= HERO SECTION ==== */}
 
  <section className="relative overflow-hidden bg-gradient-to-br from-[#f8f5ff] via-white to-[#fff5f0] py-12 md:py-10">
    
    {/* Decorative Background Blobs */}
    <div className="absolute top-0 left-0 -ml-20 -mt-20 h-96 w-96 rounded-full bg-[#392c7d]/5 blur-3xl pointer-events-none"></div>
    <div className="absolute bottom-0 right-0 -mr-20 -mb-20 h-96 w-96 rounded-full bg-[#ff875a]/5 blur-3xl pointer-events-none"></div>

    {/* Added mt-6 here for top margin space */}
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mt-6 md:mt-10">
      <div className="max-w-4xl mx-auto text-center !mt-[-40px]">
        
        {/* Badge */}
        <div 
          className="inline-block px-4 py-1.5 mt-2 rounded-full bg-[#392c7d]/10 text-[#392c7d] text-xs font-semibold uppercase tracking-wider mb-6"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          Your Data, Our Responsibility
        </div>

        {/* Main Heading */}
        <h1 
          className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 !mt-[-8px] leading-tight mb-6"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          Privacy & {' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff875a]">
            Policy
          </span>
        </h1>

        {/* Subheading / Description - Added mx-auto to ensure it stays centered */}
        <p 
          className="text-lg text-gray-600 leading-relaxed max-w-4xl mx-auto px-4"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          At REGISTRATIONS, we handle the details you provide with the utmost care. 
          This policy explains what information we collect and how we protect your privacy.
        </p>
  
        {/* Optional Bottom Decorative Line */}
        <div 
          className="w-24 h-1 mx-auto mt-8 rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"
          data-aos="fade-up"
          data-aos-delay="400"
        ></div>

      </div>
    </div>
  </section>

      {/* ================= INFORMATION COLLECTION ================= */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div data-aos="fade-right">
              <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35] mb-4">
                What Information We Collect
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                When you use our services, you provide us with your information. We collect data to 
                deliver our services, minimize business risk, and help you make profitable decisions.
              </p>
              <ul className="space-y-3">
                {[
                  "Your Name (First & Last)",
                  "Email Address",
                  "Mobile Number",
                  "Navigation history & service usage details"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-gray-700">
                    <span className="w-2 h-2 rounded-full bg-[#392c7d]"></span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-sm text-gray-500 mt-6">
                <strong>Note:</strong> REGISTRATIONS does not collect any sensitive personal data beyond what is explicitly provided.
              </p>
            </div>
            <div className="bg-[#f8f5ff] rounded-2xl p-8 shadow-lg border border-gray-100" data-aos="fade-left">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-[#392c7d]/10 flex items-center justify-center text-[#392c7d] text-2xl">
                  <FaDatabase />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Data We Store</h3>
              </div>
              <ul className="space-y-4">
                {[
                  "Corporate data (Company name, address, finances)",
                  "Director information & People with Significant Control",
                  "Shareholder details"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <FaClipboardList className="text-[#392c7d] mt-1" />
                    <span className="text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================= HOW WE USE DATA ================= */}
      <section className="py-16 md:py-20 bg-[#f8fafc]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12" data-aos="fade-up">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#392c7d]/10 text-[#392c7d] text-xs font-semibold uppercase tracking-wider mb-4">
              Our Purpose
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
              How We Use Your Data
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8" data-aos="fade-up">
            {[
              { icon: <FaFileAlt />, title: "Internal Record Keeping", desc: "Maintain accurate records to ensure service continuity." },
              { icon: <FaEnvelope />, title: "Communication", desc: "Send periodic updates regarding the website or your services." },
              { icon: <FaSyncAlt />, title: "Customization", desc: "Tailor the website experience based on your interests." }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
                <div className="w-16 h-16 rounded-full bg-[#392c7d]/10 flex items-center justify-center text-3xl text-[#392c7d] mb-4 group-hover:bg-[#392c7d] group-hover:text-white transition-colors duration-300">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SECURITY & RIGHTS ================= */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Security */}
            <div className="bg-gradient-to-br from-[#392c7d] to-[#2a1f63] text-white p-8 md:p-10 rounded-2xl shadow-2xl" data-aos="fade-right">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center text-3xl">
                  <FaShieldAlt />
                </div>
                <h3 className="text-2xl font-bold">Security</h3>
              </div>
              <p className="text-gray-300 leading-relaxed mb-6">
                We take reasonable steps to keep personal data secure, accurate, and up to date. 
                We implement digital security systems across various parts of our website to protect your information.
              </p>
              <div className="bg-white/10 rounded-xl p-4 border border-white/10">
                <p className="text-sm text-gray-200">⚠️ The Internet is not always a reliable way of transmitting information, but we strive to protect your data.</p>
              </div>
            </div>

            {/* Rights */}
            <div className="bg-[#fff5f0] p-8 md:p-10 rounded-2xl border border-gray-100 shadow-lg" data-aos="fade-left">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-[#ff875a]/10 flex items-center justify-center text-3xl text-[#ff875a]">
                  <FaUserLock />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Your Rights</h3>
              </div>
              <ul className="space-y-3">
                {[
                  "Right to rectification (correct incomplete data)",
                  "Right to access your personal data",
                  "Right to request deletion of your data",
                  "Right to object to processing for direct marketing",
                  "Right to restrict processing"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-[#ff875a] mt-2"></span>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* ================= COOKIE POLICY ================= */}
      <section className="py-16 md:py-20 bg-[#f8fafc]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-12 items-center" data-aos="fade-up">
            <div className="w-full md:w-1/3">
              <div className="w-20 h-20 rounded-full bg-[#392c7d]/10 flex items-center justify-center text-5xl text-[#392c7d]">
                <FaCookieBite />
              </div>
            </div>
            <div className="w-full md:w-2/3">
              <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35] mb-4">Cookie Policy</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                A cookie is a small text file placed on your device to enable various features of REGISTRATIONS. 
                You can change your browser settings to accept or reject cookies.
              </p>
              <p className="text-sm text-gray-500">
                By accepting a cookie, you agree to our use of personal information collected via that cookie.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= POLICY UPDATES & CONTACT ================= */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-[#f8f5ff] to-[#fff5f0] rounded-3xl p-8 md:p-12 shadow-xl border border-gray-100" data-aos="fade-up">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  Updates to This Policy
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  We reserve the right to update this Privacy Policy at any time. Changes will be 
                  effective immediately upon posting. We recommend reviewing this page periodically.
                </p>
                <p className="text-gray-500 mt-4 text-sm">
                  By using this website, you imply your approval of this policy.
                </p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
                <h3 className="text-lg font-bold text-[#392c7d] mb-2">Connect with us</h3>
                <p className="text-sm text-gray-600">
                  If you have questions, please visit our <a href="/contact" className="text-[#392c7d] underline">Contact Us</a> page or write to us at:
                </p>
                <a 
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=info@registration-s.com"
                  target="_blank"
                  rel="noopener noreferrer" 
                  className="inline-block mt-3 font-medium text-[#392c7d] hover:text-[#2a1f63] transition-colors">
                  info@registration-s.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}