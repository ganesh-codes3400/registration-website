import { useEffect } from "react";
import NavbarPage from "../NavbarPage";
import Footer from "../Footer";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  FaGavel,
  FaUserShield,
  FaFileContract,
  FaCopyright,
  FaExclamationTriangle,
  FaBan,
  FaEnvelope,
  FaGlobe,
  FaShieldAlt,
  FaCheckCircle
} from "react-icons/fa";
import SEO from '../SEO'

const BulletItem = ({ text }) => (
  <li className="flex items-start gap-3">
    <FaCheckCircle className="text-[#392c7d] mt-1 flex-shrink-0" />
    <span className="text-gray-600">{text}</span>
  </li>
);

export default function TermsAndConditionsPage() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, offset: 100 });
  }, []);

  return (
    <div className="min-h-screen bg-white">
       <SEO
  title="Terms and Conditions | Registrations"
  description="Read the Terms and Conditions governing the use of Registrations services, website, applications and business registration services."
  canonical="https://www.registration-s.com/terms-and-conditions"
  keywords="Terms and Conditions, Registrations Terms, Terms of Service, Website Terms and Conditions"
/>
      <NavbarPage />

      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#f8f5ff] via-white to-[#fff5f0] py-14 md:py-22">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 h-96 w-96 rounded-full bg-[#392c7d]/5 blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-96 w-96 rounded-full bg-[#ff875a]/5 blur-3xl pointer-events-none"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center !mt-[-55px]">
            <div 
              className="inline-block px-4 py-1.5 rounded-full bg-[#392c7d]/10 text-[#392c7d] text-xs font-semibold uppercase tracking-wider !mb-[-6px] mt-6"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              Legal Notice
            </div>
            <h1 
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 !ml-[98px]!mt-[-18px] !mb-[14px] leading-tight mb-6"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              Terms & {' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff875a]">
                Conditions
              </span>
            </h1>
            <p 
              className="text-lg text-gray-600 leading-relaxed mx-auto"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              Know our rules and regulations that dictate your use of our websites and services. 
              By accessing and using our website, you agree to be legally obliged by these Terms and Conditions.
            </p>
          </div>
        </div>
      </section>

      {/* ================= EFFECTIVE DATE & INTRODUCTION ================= */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#f8fafc] rounded-3xl p-8 md:p-12 shadow-lg border border-gray-100" data-aos="fade-up">
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="w-14 h-14 rounded-full bg-[#392c7d]/10 flex items-center justify-center text-3xl text-[#392c7d] flex-shrink-0">
                <FaGavel />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[#392c7d] mb-2">User's Acknowledgment & Acceptance</h2>
                <p className="text-gray-600 leading-relaxed mb-4">
                  REGISTRATIONS ("Us" or "We") provides the REGISTRATIONS website and various related services (collectively, the "Site") to you, the user, subject to your compliance with all the terms, conditions, and notices contained or referenced herein (the "Terms and Conditions").
                </p>
                <div className="bg-[#fff5f0] border-l-4 border-[#ff875a] p-4 rounded-r-lg">
                  <p className="text-sm font-semibold text-gray-800">
                    📌 Effective Date: <span className="text-[#392c7d]">January 1, 2022</span>
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    We expressly reserve our rights to change, update or modify any of these Terms from time to time without prior notice.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= DESCRIPTION OF SERVICES ================= */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div data-aos="fade-right">
              <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35] mb-4">
                Description of Services
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                We make various services available on this site including, but not limited to, providing latest insights and information about all companies incorporated in India under the Ministry of Corporate Affairs.
              </p>
              <div className="space-y-3">
                <BulletItem text="Get basic to detailed analytical reports about companies incorporated in India." />
                <BulletItem text="Subscribe for regular updates and download public documents of a company." />
                <BulletItem text="Obtain premium or detailed financial analysis reports and legal cases." />
              </div>
              <div className="mt-6 bg-gray-50 p-4 rounded-xl border border-gray-200">
                <p className="text-sm text-gray-500">
                  <strong>Note:</strong> You are responsible for providing all necessary equipment (computer, modem, internet access) to use the services at your own expense.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-[#392c7d] to-[#2a1f63] text-white p-8 md:p-10 rounded-2xl shadow-2xl" data-aos="fade-left">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center text-3xl">
                  <FaFileContract />
                </div>
                <h3 className="text-2xl font-bold">Our Content</h3>
              </div>
              <p className="text-gray-300 leading-relaxed mb-6">
                The Content is our exclusive property or its licensors, and is protected by copyright and other intellectual property laws.
              </p>
              <div className="bg-white/10 rounded-xl p-4 border border-white/10">
                <p className="text-sm text-gray-200">
                  ⚖️ All trade names, trademarks, service marks and logos are proprietary to their respective owners. Any unauthorized use is strictly prohibited.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= REGISTRATION & CONDUCT ================= */}
      <section className="py-16 md:py-20 bg-[#f8fafc]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12" data-aos="fade-up">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#392c7d]/10 text-[#392c7d] text-xs font-semibold uppercase tracking-wider mb-4">
              User Guidelines
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
              Registration & Conduct on Site
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8" data-aos="fade-up">
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
              <div className="w-16 h-16 rounded-full bg-[#392c7d]/10 flex items-center justify-center text-3xl text-[#392c7d] mb-4">
                <FaUserShield />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Registration Data & Privacy</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                To access some services, you will be required to use an account and password. By registering, you agree that all provided information is true and accurate.
              </p>
              <div className="bg-[#fff5f0] p-3 rounded-lg border border-[#ff875a]/20">
                <p className="text-xs text-gray-700">
                  <span className="font-bold">Note:</span> You grant us the right to disclose certain Registration Data to third parties as per our Privacy Policy.
                </p>
              </div>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
              <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center text-3xl text-red-500 mb-4">
                <FaBan />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Acceptable Conduct</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                Your use of the site is subject to all applicable laws. You agree not to upload, share, or distribute any content that is unlawful, defamatory, harassing, or infringes on intellectual property rights.
              </p>
              <div className="bg-red-50 p-3 rounded-lg border border-red-200">
                <p className="text-xs text-red-700 font-medium">
                  ⚠️ We reserve the right to terminate your account for violating these provisions without prior notice.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= INTELLECTUAL PROPERTY ================= */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-[#f8f5ff] to-[#fff5f0] rounded-3xl p-8 md:p-12 shadow-xl border border-gray-100" data-aos="fade-up">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-20 h-20 rounded-full bg-[#392c7d]/10 flex items-center justify-center text-5xl text-[#392c7d] flex-shrink-0">
                <FaCopyright />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35] mb-4">
                  Intellectual Property Information
                </h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Copyright (c) January, 2022, REGISTRATIONS. All Rights Reserved. All content presented on this site is protected by copyrights, trademarks, service marks, patents, or other proprietary rights.
                </p>
                <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
                  <p className="text-sm text-gray-700">
                    <strong>Unauthorized Use:</strong> You may not copy, reproduce, modify, republish, upload, post, transmit, or distribute any documents without prior written permission.
                  </p>
                </div>
                <p className="text-xs text-gray-500 mt-4">
                  Any unauthorized use may violate copyright and trademark laws and could result in criminal or civil penalties.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= DISCLAIMER & INDEMNIFICATION ================= */}
      <section className="py-16 md:py-20 bg-[#f8fafc]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300" data-aos="fade-right">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-2xl text-amber-600">
                  <FaExclamationTriangle />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Disclaimer of Warranties</h3>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                This report is prepared based on publicly available information. While due care has been taken, REGISTRATIONS does not guarantee the accuracy, completeness, reliability, or fitness for any particular purpose.
              </p>
              <div className="mt-4 bg-gray-50 p-3 rounded-lg border border-gray-200">
                <p className="text-xs text-gray-600">
                  In no event shall liability exceed the amount charged for making this report available.
                </p>
              </div>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300" data-aos="fade-left">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-[#392c7d]/10 flex items-center justify-center text-2xl text-[#392c7d]">
                  <FaShieldAlt />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Indemnification</h3>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                Upon request, you agree to defend, indemnify, and hold us and our Affiliates harmless from all liabilities, claims, and expenses arising from your use or misuse of this site.
              </p>
              <div className="mt-4 bg-[#f8f5ff] p-3 rounded-lg border border-[#392c7d]/20">
                <p className="text-xs text-[#392c7d]">
                  We reserve the right to assume the exclusive defense and control of any matter subject to indemnification.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= REFUND & CANCELLATION ================= */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto bg-[#f8f5ff] rounded-3xl p-8 md:p-12 shadow-lg border border-gray-100 text-center" data-aos="fade-up">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#392c7d]/10 flex items-center justify-center text-3xl text-[#392c7d] mb-4">
              <FaEnvelope />
            </div>
            <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35] mb-2">
              Refunds & Cancellation Policy
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              We do not issue refunds for digital products once the order is confirmed. However, if you are not satisfied or experience issues receiving your product, our support team is here to help.
            </p>
           <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 bg-white px-6 py-4 rounded-full shadow-sm border border-gray-200 max-w-xs sm:max-w-md mx-auto">
        <span className="text-gray-600 text-sm whitespace-nowrap">Contact us at:</span>
        <a 
          href="https://mail.google.com/mail/?view=cm&fs=1&to=info@registration-s.com"
          target="_blank"
          rel="noopener noreferrer" 
          className="font-medium text-[#392c7d] hover:text-[#2a1f63] transition-colors text-sm break-all text-center leading-tight"
        >
          info@registration-s.com
        </a>
      </div>
          </div>
        </div>
      </section>

      {/* ================= CONTACT & FOOTER NOTES ================= */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300" data-aos="fade-right">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-[#392c7d]/10 flex items-center justify-center text-2xl text-[#392c7d]">
                  <FaGlobe />
                </div>
                <h3 className="text-xl font-bold text-gray-900">International Use</h3>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                We make no representation that materials on this site are appropriate for use outside India. Those who choose to access from other locations do so on their own initiative.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300" data-aos="fade-left">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-2xl text-blue-600">
                  <FaCheckCircle />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Entire Agreement</h3>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                These terms constitute the entire agreement and supersede all prior agreements. They may not be altered unless agreed upon in writing and signed by both parties.
              </p>
            </div>
          </div>
          
          {/* Final Contact Note */}
          <div className="mt-12 text-center" data-aos="fade-up">
            <p className="text-gray-500 text-sm">
              If you notice any user violating these Terms and Conditions, please contact us at{" "}
              <a   
              href="https://mail.google.com/mail/?view=cm&fs=1&to=info@registration-s.com"
              target="_blank"
              rel="noopener noreferrer"  
              className="text-[#392c7d] font-medium hover:underline">
                info@registration-s.com
              </a>
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}