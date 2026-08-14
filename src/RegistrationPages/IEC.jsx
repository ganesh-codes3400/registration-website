import  { useEffect } from "react";
import NavbarPage from "../NavbarPage";
import Footer from "../Footer";
import AOS from "aos";
import SEO from '../SEO'
import "aos/dist/aos.css";
import { FaWhatsapp,  FaArrowRight, FaExclamationTriangle } from "react-icons/fa";
import { PopularServicesSection } from "../PresenceAndServices";

// Replace with your actual image path
import iecImage from "../assets/optimized/iecregistration.webp"; // Or use a public URL
import icereg1 from '../assets/optimized/iecreg1.webp'
export default function IEC() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, offset: 100 });
  }, []);

  return (
    <>
    <SEO
  title="IEC Registration in India"
  description="Get Import Export Code registration in India with complete assistance for documentation, application filing and IEC certification for your business."
  canonical="https://www.registration-s.com/iec-registration"
  keywords="IEC Registration, IEC Registration India, Import Export Code, IEC Certificate, Online IEC Registration, Import Export Code Registration"
/>
      <NavbarPage />
      
  <section className="relative overflow-hidden bg-gradient-to-br from-[#f8f5ff] via-white to-[#fff5f0] py-12 md:py-18">
  <div className="absolute top-0 right-0 -mr-10 -mt-20 h-96 w-96 rounded-full bg-[#392c7d]/5 blur-3xl pointer-events-none"></div>
  <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-72 w-72 rounded-full bg-[#ff875a]/5 blur-3xl pointer-events-none"></div>

 

  <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
      
      {/* ===== LEFT COLUMN: TEXT CONTENT ===== */}
      <div 
        className="space-y-6"
        data-aos="fade-right"
        data-aos-delay="200"
      >
        {/* Premium Badge */}
        <div className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-sm text-[#392c7d] px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider shadow-sm border border-[#392c7d]/10">
          <span className="w-2 h-2 rounded-full bg-[#392c7d] animate-pulse"></span>
          Foreign Trade
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
          IEC Registration <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff875a]">
            Import Export Code in India
          </span>
        </h1>

        {/* Subheading */}
        <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
          <strong>Import Export Code (IEC)</strong> is a unique 10-digit code issued by the 
          Directorate General of Foreign Trade (DGFT). It is mandatory for any person or 
          business involved in import or export of goods and services from India.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center" >
          <a 
            href="https://wa.me/919948471711?text=I%20am%20interested%20in%20IEC%20Registration" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#392c7d] text-white font-semibold rounded-xl hover:bg-[#2a1f63] transition-all duration-300 shadow-lg hover:shadow-[#392c7d]/30"
          >
            <FaWhatsapp className="text-lg" />
            Get Started on WhatsApp
          </a>
         
        </div>
      </div>

      {/* ===== RIGHT COLUMN: IMAGE ===== */}
      <div 
        className="relative flex justify-center lg:justify-end"
        data-aos="fade-left"
        data-aos-delay="300"
      >
        {/* Floating Image Card with modern styling */}
        <div className="relative w-full max-w-lg lg:max-w-xl rounded-2xl overflow-hidden shadow-2xl shadow-[#392c7d]/15 border border-gray-100 bg-white p-2 transition-transform hover:scale-[1.02] duration-300">
          <img 
            src={iecImage} 
            loading="lazy" decoding="async"
            alt="IEC Registration" 
            className="w-full h-auto object-cover rounded-xl"
          />
          
          {/* Decorative Floating Badge */}
          <div className="absolute -bottom-4 -right-4 bg-white rounded-full shadow-lg px-5 py-3 border border-gray-100 hidden md:flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="font-bold text-[#392c7d] text-sm">DGFT Approved</span>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>

      {/* ================= MAIN CONTENT SECTION ================= */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          
          {/* Introduction */}
          <div className="text-center mb-12" data-aos="fade-up">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
              We Provide IEC Registration Services
            </h2>
            <div className="w-24 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
            <p className="text-gray-600 mt-4 max-w-5xl mx-auto">
              Our team offers complete support for Import Export Code (IEC) registration in India. 
              From document preparation to filing with DGFT and quick approval, we ensure a smooth 
              and hassle-free registration process for individuals, startups, SMEs, and corporates.
            </p>
          </div>

          {/* Info Grid: Benefits & When Required */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16" data-aos="fade-up">
            
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-gray-100">
              <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35] mb-4">
                Benefits of IEC Registration
              </h3>
              <ul className="space-y-2">
                {[
                  "Legal authorization for import and export activities",
                  "Access to global markets and international customers",
                  "Availing benefits from DGFT, Customs, and Export Promotion Councils",
                  "No need to file returns after registration",
                  "One-time registration, valid for lifetime",
                  "Increases business credibility and branding"
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-gray-600">
                    <span className="text-[#392c7d] mt-1">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-gray-100">
              <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35] mb-4">
                When is IEC Registration Required?
              </h3>
              <ul className="space-y-2">
                {[
                  "When importing goods into India",
                  "When exporting goods or services outside India",
                  "For receiving payments in foreign currency",
                  "When shipping goods across borders via air/sea",
                  "For availing export incentives from the government"
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-gray-600">
                    <span className="text-[#392c7d] mt-1">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Who Can Apply */}
          <div className="bg-[#f8fafc] p-6 md:p-8 rounded-2xl border border-gray-200 mb-16" data-aos="fade-up">
            <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35] mb-6 text-center">
              Who Can Apply for IEC Registration?
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                "Individuals – Freelancers, professionals, or solo entrepreneurs",
                "Proprietorship Firms – Small businesses and sole traders",
                "Partnership Firms & LLPs – Businesses with partners engaged in cross-border trade",
                "Private & Public Limited Companies – Both small and large businesses",
                "Trusts, Societies, and NGOs – Involved in import/export for charitable or commercial purposes",
                "Government Undertakings – State and central government departments or PSUs"
              ].map((item, index) => (
                <div key={index} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition duration-300 text-center">
                  <p className="text-gray-700 text-sm font-medium">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Consequences Section */}
          <div className="bg-gradient-to-r from-red-50 to-orange-50 p-6 md:p-8 rounded-2xl border border-red-100 mb-16" data-aos="fade-up">
            <h3 className="text-xl font-bold text-red-600 mb-4 flex items-center gap-2">
              <FaExclamationTriangle className="text-xl" /> Consequences of Not Having IEC
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                "Imports/exports may be blocked at customs",
                "Unable to receive or send international payments",
                "Missed opportunities to claim export benefits",
                "Loss of business reputation in international trade",
                "Risk of penalties and delays in shipments"
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-gray-700 text-sm">
                  <span className="text-red-500 mt-1">✗</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Documents Table */}
          <div className="bg-[#f8fafc] p-6 md:p-8 rounded-2xl border border-gray-200 mb-16" data-aos="fade-up">
            <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35] mb-6 text-center">
              Documents Required for IEC Registration
            </h3>
            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
              <table className="w-full text-sm text-left">
                <thead className="bg-gradient-to-r from-[#392c7d] to-[#2a1f63] text-white">
                  <tr>
                    <th className="px-6 py-4 rounded-tl-xl">Document</th>
                    <th className="px-6 py-4 rounded-tr-xl">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    { doc: "PAN Card", desc: "Of the individual or business entity" },
                    { doc: "Identity Proof", desc: "Aadhaar, Passport, or Voter ID of applicant" },
                    { doc: "Address Proof", desc: "Utility bill, lease/rent agreement, or ownership document" },
                    { doc: "Bank Certificate or Cancelled Cheque", desc: "In the name of applicant/business" },
                    { doc: "Digital Photograph", desc: "Recent passport-size photo of applicant" },
                    { doc: "Email ID and Mobile Number", desc: "To receive OTP for verification" }
                  ].map((row, index) => (
                    <tr key={index} className="hover:bg-[#f8f5ff] transition duration-200">
                      <td className="px-6 py-4 font-semibold text-gray-800">{row.doc}</td>
                      <td className="px-6 py-4 text-gray-600">{row.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* FAQ SECTION */}
          <div className="max-w-3xl mx-auto mb-16" data-aos="fade-up">
            <div className="text-center mb-10">
              <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
                Frequently Asked Questions
              </h3>
              <div className="w-20 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
            </div>
            <div className="space-y-4">
              {[
                { q: "Is IEC mandatory for all imports and exports?", a: "Yes, except for specific categories like personal use or government departments." },
                { q: "How long is the IEC code valid?", a: "IEC is valid for the lifetime of the entity and does not require renewal." },
                { q: "Can an individual apply for IEC?", a: "Yes, both individuals and businesses can apply for IEC registration." },
                { q: "Is GST registration required for IEC?", a: "No, it is not mandatory, but helpful in claiming tax benefits." },
                { q: "What is the timeline for IEC issuance?", a: "Generally issued within 1–2 working days after complete online submission." }
              ].map((faq, index) => (
                <details key={index} className="group bg-gray-50 rounded-xl border border-gray-100 hover:border-[#392c7d]/30 transition duration-300 open:border-[#392c7d]/50">
                  <summary className="flex items-center justify-between cursor-pointer p-5 font-semibold text-gray-800 list-none">
                    <span>{faq.q}</span>
                    <span className="text-[#392c7d] group-open:rotate-180 transition-transform duration-300">
                      <FaArrowRight className="rotate-90" />
                    </span>
                  </summary>
                  <div className="p-5 pt-0 text-gray-600 leading-relaxed">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </div>

          {/* CTA SECTION */}
          <div 
            className="max-w-4xl mx-auto bg-gradient-to-br from-[#f8f5ff] via-white to-[#fff5f0] rounded-3xl shadow-2xl border border-gray-100 overflow-hidden"
            data-aos="fade-up"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0 items-stretch">
              <div className="p-8 md:p-12 flex flex-col justify-center space-y-6 bg-white/80 backdrop-blur-sm">
                <div className="inline-flex items-center gap-2 bg-[#392c7d]/10 text-[#392c7d] px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wide w-fit">
                  <span className="w-2 h-2 rounded-full bg-[#392c7d] animate-pulse"></span>
                  Get Started Today
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
                  Looking for <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff875a]">
                    IEC Registration?
                  </span>
                </h2>
                <p className="text-gray-600 leading-relaxed text-base">
                  Get your Import Export Code (IEC) Registration quickly and expand your business globally. 
                  We provide complete assistance in documentation, application filing, and obtaining 
                  your IEC certificate hassle-free.
                </p>
                <div className="pt-2">
                  <a 
                    href="https://wa.me/918686748383?text=I%20am%20interested%20in%20IEC%20Registration" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] text-white font-semibold rounded-xl hover:bg-[#128C7E] hover:scale-105 transition-all duration-300 shadow-lg shadow-green-500/20"
                  >
                    <FaWhatsapp className="text-xl" />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
              <div className="relative h-64 md:h-auto min-h-[300px] bg-white flex items-center justify-center">
                <img 
                  src={icereg1} 
                  loading="lazy" decoding="async"
                  alt="IEC Registration Support" 
                  className="w-full h-full object-contain p-4"
                />
              </div>
            </div>
          </div>

        </div>
      </section>
      {/* ================= IEC TESTIMONIALS SECTION ================= */}
{/* <section className="py-20 md:py-28 bg-white">
  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
    
    <div 
      className="text-center max-w-3xl mx-auto mb-16"
      data-aos="fade-up"
      data-aos-delay="100"
    >
      <span className="inline-block px-4 py-1.5 rounded-full bg-[#392c7d]/10 text-[#392c7d] text-xs font-semibold uppercase tracking-wider mb-4">
        IEC Success Stories
      </span>
      <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
        Trusted by Importers & Exporters
      </h2>
      <div className="w-20 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
      <p className="text-gray-600 mt-4 text-lg">
        Hear from businesses that got their Import Export Code (IEC) registered with us.
      </p>
    </div>


    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
      

      <div 
        className="group bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-[#392c7d]/10 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden"
        data-aos="fade-up"
        data-aos-delay="200"
      >
        <div className="absolute top-0 right-0 -mr-12 -mt-12 w-32 h-32 rounded-full bg-[#392c7d]/5 transition-all duration-300 group-hover:scale-150"></div>
        
        <div className="relative z-10 mb-4">
          <FaQuoteLeft className="text-3xl text-[#392c7d]/20 group-hover:text-[#392c7d]/30 transition-colors duration-300" />
        </div>
        
        <div className="relative z-10">
          <p className="text-gray-600 leading-relaxed mb-5 italic text-sm md:text-base">
            "Getting our IEC code was super fast! We applied on Monday and received our certificate on Tuesday. Zero Corporates handled all the DGFT paperwork seamlessly."
          </p>
          
          <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
            <img 
              src="https://i.pravatar.cc/150?img=34" 
              alt="Client" 
              className="w-10 h-10 rounded-full object-cover border-2 border-[#392c7d]/20" 
            />
            <div>
              <h4 className="font-bold text-gray-900 text-sm">Alissa</h4>
              <p className="text-xs text-gray-500">Founder, GreenExports</p>
            </div>
          </div>
        </div>
      </div>

  
      <div 
        className="group bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-[#392c7d]/10 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden"
        data-aos="fade-up"
        data-aos-delay="300"
      >
        <div className="absolute top-0 right-0 -mr-12 -mt-12 w-32 h-32 rounded-full bg-[#392c7d]/5 transition-all duration-300 group-hover:scale-150"></div>
        
        <div className="relative z-10 mb-4">
          <FaQuoteLeft className="text-3xl text-[#392c7d]/20 group-hover:text-[#392c7d]/30 transition-colors duration-300" />
        </div>
        
        <div className="relative z-10">
          <p className="text-gray-600 leading-relaxed mb-5 italic text-sm md:text-base">
            "I was worried about the documentation required for IEC, but their team guided me through every single requirement. Now we're successfully exporting to the UAE!"
          </p>
          
          <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
            <img 
              src="https://i.pravatar.cc/150?img=55" 
              alt="Client" 
              className="w-10 h-10 rounded-full object-cover border-2 border-[#392c7d]/20" 
            />
            <div>
              <h4 className="font-bold text-gray-900 text-sm">Rampal</h4>
              <p className="text-xs text-gray-500">Director, Jaipur Handicrafts</p>
            </div>
          </div>
        </div>
      </div>

   
      <div 
        className="group bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-[#392c7d]/10 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden"
        data-aos="fade-up"
        data-aos-delay="400"
      >
        <div className="absolute top-0 right-0 -mr-12 -mt-12 w-32 h-32 rounded-full bg-[#392c7d]/5 transition-all duration-300 group-hover:scale-150"></div>
        
        <div className="relative z-10 mb-4">
          <FaQuoteLeft className="text-3xl text-[#392c7d]/20 group-hover:text-[#392c7d]/30 transition-colors duration-300" />
        </div>
        
        <div className="relative z-10">
          <p className="text-gray-600 leading-relaxed mb-5 italic text-sm md:text-base">
            "I needed IEC to receive international payments for my consulting work. The process was incredibly fast and I got my 10-digit code in just one day!"
          </p>
          
          <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
            <img 
              src="https://i.pravatar.cc/150?img=42" 
              alt="Client" 
              className="w-10 h-10 rounded-full object-cover border-2 border-[#392c7d]/20" 
            />
            <div>
              <h4 className="font-bold text-gray-900 text-sm">Anjali Kumari</h4>
              <p className="text-xs text-gray-500">Freelance IT Consultant</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</section> */}

    
      <PopularServicesSection eyebrow="Beyond IEC" />



      <Footer />
    </>
  );
}