import { useEffect } from "react";
import NavbarPage from "../NavbarPage";
import Footer from "../Footer";
import AOS from "aos";
import "aos/dist/aos.css";
import { 
  FaWhatsapp, 
  FaCheckCircle, 
  FaArrowRight, 
  FaQuoteLeft,
  FaLeaf, 
  FaLock, 
  FaUtensils, 
  FaUserShield, 
  FaHeartbeat,
  FaStar,
  FaExclamationTriangle
} from "react-icons/fa";
import {PopularServicesSection } from "../PresenceAndServices";

// Replace with your actual image path
import isoImage from "../assets/isocertificate.png"; 

export default function ISOCertification() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, offset: 100 });
  }, []);

  // Popular ISO Types Data
  const isoTypes = [
    { code: "ISO 9001", title: "Quality Management Systems", icon: <FaStar />, desc: "Ensures consistent quality in products and services, improving customer satisfaction." },
    { code: "ISO 14001", title: "Environmental Management", icon: <FaLeaf />, desc: "Helps organizations minimize their environmental impact and comply with regulations." },
    { code: "ISO 27001", title: "Information Security Management", icon: <FaLock />, desc: "Provides a framework for managing information security risks and protecting data." },
    { code: "ISO 22000", title: "Food Safety Management", icon: <FaUtensils />, desc: "Ensures food safety throughout the entire supply chain, from farm to table." },
    { code: "ISO 45001", title: "Occupational Health & Safety", icon: <FaUserShield />, desc: "Reduces workplace risks and creates safer, healthier working conditions." },
    { code: "ISO 13485", title: "Medical Devices Quality", icon: <FaHeartbeat />, desc: "Specifies requirements for a quality management system for medical device manufacturing." }
  ];

  // Benefits Data
  const benefits = [
    "Enhances brand credibility and trustworthiness",
    "Improves internal efficiency and consistency",
    "Ensures customer satisfaction through quality assurance",
    "Boosts chances of winning government & corporate tenders",
    "Improves global market access and competitiveness",
    "Minimizes product/service defects and business risks"
  ];

  // Complications Data
  const complications = [
    "Loss of customer confidence in product/service quality",
    "Ineligibility for government or international contracts",
    "Reduced competitiveness in global markets",
    "No standardization or streamlined internal systems",
    "Lower brand value and customer retention"
  ];

  // Documents Data
  const documents = [
    { doc: "Business Registration Proof", desc: "GST, MSME, or Incorporation Certificate" },
    { doc: "PAN Card", desc: "Of the business or proprietor" },
    { doc: "Address Proof", desc: "Utility bill, lease agreement, or ownership papers" },
    { doc: "Nature of Business", desc: "Brief description of products/services" },
    { doc: "Organization Structure", desc: "Details of departments, roles, responsibilities" },
    { doc: "Existing Quality Manuals (if any)", desc: "Helps with audit readiness" }
  ];

  // FAQs Data
  const faqs = [
    { q: "Is ISO certification mandatory?", a: "No, it's voluntary but highly recommended for quality assurance and credibility." },
    { q: "How long is ISO certification valid?", a: "Typically valid for 3 years, with annual surveillance audits." },
    { q: "Can a startup apply for ISO certification?", a: "Yes, even small and new businesses can benefit from ISO certification." },
    { q: "How long does the ISO certification process take?", a: "Usually 7–30 working days depending on documentation and audit readiness." },
    { q: "Who issues ISO certificates in India?", a: "ISO certification is issued by accredited certification bodies, not directly by ISO." }
  ];

  return (
    <>
      <NavbarPage />
      
      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#f8f5ff] via-white to-[#fff5f0] py-12 md:py-18">
        <div className="absolute top-0 right-0 -mr-10 -mt-20 h-96 w-96 rounded-full bg-[#392c7d]/5 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-72 w-72 rounded-full bg-[#ff875a]/5 blur-3xl"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Text Content */}
            <div data-aos="fade-right">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#392c7d]/10 text-[#392c7d] text-xs font-semibold uppercase tracking-wider mb-4">
                Global Standards
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                ISO Registration <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff875a]">
                  Get Your Business ISO Certified in India
                </span>
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-8 text-center">
                We provide ISO registration services to help businesses get internationally recognized 
                certifications with ease and expert guidance. ISO Registration certifies that a management 
                system, manufacturing process, or service meets the requirements of international standards 
                set by the International Organization for Standardization (ISO).
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center" >
                <a 
                  href="https://wa.me/918686748383?text=I%20am%20interested%20in%20ISO%20Certification" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#392c7d] text-white rounded-xl hover:bg-[#2a1f63] transition-all duration-300 shadow-lg"
                >
                  <FaWhatsapp /> Get Started on WhatsApp
                </a>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative flex justify-center lg:justify-end" data-aos="fade-left">
              <div className="w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl shadow-[#392c7d]/10 border border-gray-100 bg-white p-2">
                <img src={isoImage} alt="ISO Certification" className="w-full h-auto object-cover rounded-xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= POPULAR ISO TYPES ================= */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="text-center mb-14" data-aos="fade-up">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
              Popular Types of ISO Certifications
            </h2>
            <div className="w-24 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-aos="fade-up" data-aos-delay="100">
            {isoTypes.map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
                <div className="w-14 h-14 rounded-xl bg-[#392c7d]/10 flex items-center justify-center text-2xl text-[#392c7d] mb-4 group-hover:bg-[#392c7d] group-hover:text-white transition-colors duration-300">
                  {item.icon}
                </div>
                <div className="inline-block bg-[#f8f5ff] px-3 py-1 rounded-full text-xs font-semibold text-[#392c7d] mb-3">
                  {item.code}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= BENEFITS & COMPLICATIONS ================= */}
      <section className="py-16 md:py-20 bg-[#f8fafc]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="text-center mb-14" data-aos="fade-up">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
              Benefits of ISO Certification
            </h2>
            <div className="w-24 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            
            {/* Benefits */}
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-gray-100" data-aos="fade-right">
              <ul className="space-y-3">
                {benefits.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <FaCheckCircle className="text-[#392c7d] mt-1 shrink-0 text-lg" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Complications */}
            <div className="bg-gradient-to-r from-red-50 to-orange-50 p-6 md:p-8 rounded-2xl border border-red-100" data-aos="fade-left">
              <h3 className="text-xl font-bold text-red-600 mb-4 flex items-center gap-2">
                <FaExclamationTriangle className="text-xl" /> Complications Without ISO Certification
              </h3>
              <ul className="grid grid-cols-1 gap-2">
                {complications.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-gray-700 text-sm">
                    <span className="text-red-500 mt-1">✗</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================= DOCUMENTS TABLE ================= */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="text-center mb-10" data-aos="fade-up">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
              Documents Required
            </h2>
            <div className="w-20 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white" data-aos="fade-up">
            <table className="w-full text-sm text-left">
              <thead className="bg-gradient-to-r from-[#392c7d] to-[#2a1f63] text-white">
                <tr>
                  <th className="px-6 py-4 rounded-tl-2xl">Document</th>
                  <th className="px-6 py-4 rounded-tr-2xl">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {documents.map((row, index) => (
                  <tr key={index} className="hover:bg-[#f8f5ff] transition duration-200">
                    <td className="px-6 py-4 font-semibold text-gray-800">{row.doc}</td>
                    <td className="px-6 py-4 text-gray-600">{row.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ================= FAQ SECTION ================= */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="text-center mb-10" data-aos="fade-up">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
              Frequently Asked Questions
            </h2>
            <div className="w-20 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
          </div>

          <div className="space-y-4" data-aos="fade-up">
            {faqs.map((faq, index) => (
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
      </section>

     {/* ================= ISO CTA SECTION ================= */}
<section className="relative overflow-hidden py-24">

  {/* Background */}
  <div className="absolute inset-0 bg-gradient-to-br from-[#392c7d] via-[#4d3fa5] to-[#ff875a]" />

  {/* Decorative Blurs */}
  <div className="absolute -top-20 -left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
  <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-300/20 rounded-full blur-3xl"></div>
  <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-indigo-300/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>

  <div className="container relative z-10 mx-auto px-6">

    {/* Badge */}
    <div className="flex justify-center">
      <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-semibold text-white backdrop-blur-md">
        🌍 International Quality Standards
      </span>
    </div>

    {/* Heading */}
    <div className="mx-auto mt-8 max-w-4xl text-center">

      <h2 className="text-5xl md:text-6xl font-extrabold leading-tight text-white">
        Get Your Business
        <span className="block text-orange-300">
          ISO Certified
        </span>
      </h2>

      <p className="mx-auto mt-8 max-w-5xl text-lg leading-8 text-white/80">
        Improve business credibility, customer trust, operational efficiency,
        and global recognition with professional ISO Certification services.
        We assist with documentation, audits, certification, and complete
        compliance support.
      </p>

    </div>

    {/* Statistics */}
    <div className="mt-16 grid gap-8 md:grid-cols-3">

      <div className="text-center">
        <h3 className="text-5xl font-bold text-white">9001</h3>
        <p className="mt-3 text-white/70">
          Quality Management
        </p>
      </div>

      <div className="text-center">
        <h3 className="text-5xl font-bold text-white">27001</h3>
        <p className="mt-3 text-white/70">
          Information Security
        </p>
      </div>

      <div className="text-center">
        <h3 className="text-5xl font-bold text-white">22000</h3>
        <p className="mt-3 text-white/70">
          Food Safety Management
        </p>
      </div>

    </div>

    {/* Divider */}
    <div className="mx-auto mt-16 h-px max-w-5xl bg-white/20"></div>

    {/* Bottom */}
    <div className="mt-12 flex flex-col items-center justify-center gap-6">

      <p className="max-w-2xl text-center text-white/80 text-lg">
        Ready to strengthen your business with internationally recognized
        quality standards? Let our experts guide you through the complete
        ISO Certification process.
      </p>

      <a
        href="https://wa.me/918686748383?text=I%20am%20interested%20in%20ISO%20Certification"
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-lg font-semibold text-[#392c7d] transition-all duration-300 hover:scale-105 hover:shadow-2xl"
      >
        <FaWhatsapp className="text-2xl text-green-500" />
        Chat on WhatsApp
        <span className="transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      </a>

    </div>

  </div>

</section>

    
      <PopularServicesSection eyebrow="Beyond ISO Certificate" />

{/* ================= TESTIMONIALS SECTION ================= */}
<section className="py-16 md:py-24 bg-white relative overflow-hidden">
  
  {/* Premium Background Decor */}
  <div className="absolute top-0 left-0 -ml-20 -mt-20 h-64 w-64 rounded-full bg-[#392c7d]/5 blur-3xl pointer-events-none"></div>
  <div className="absolute bottom-0 right-0 -mr-20 -mb-20 h-64 w-64 rounded-full bg-[#ff875a]/5 blur-3xl pointer-events-none"></div>

  <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
    
    {/* Section Header */}
    <div 
      className="text-center max-w-3xl mx-auto mb-14"
      data-aos="fade-up"
      data-aos-delay="100"
    >
      <span className="inline-block px-4 py-1.5 rounded-full bg-[#392c7d]/10 text-[#392c7d] text-xs font-semibold uppercase tracking-wider mb-4">
        Quality Assurance
      </span>
      <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
        Certified by ISO Standards
      </h2>
      <div className="w-24 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
      <p className="text-gray-600 mt-4 text-lg max-w-3xl mx-auto">
        Real success stories from businesses that achieved international quality standards with our help.
      </p>
    </div>

    {/* Testimonial Cards Grid */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      
      {/* Card 1: Manufacturing Company (ISO 9001) */}
      <div 
        className="group bg-white p-8 rounded-2xl border border-gray-100 shadow-lg hover:shadow-2xl hover:shadow-[#392c7d]/10 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden"
        data-aos="fade-up"
        data-aos-delay="200"
      >
        <div className="absolute top-0 right-0 -mr-12 -mt-12 w-32 h-32 rounded-full bg-[#392c7d]/5 transition-all duration-300 group-hover:scale-150"></div>
        
        <div className="relative z-10 flex items-center gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <FaStar key={i} className="text-[#ff875a] text-sm" />
          ))}
        </div>

        <div className="relative z-10 mb-4">
          <FaQuoteLeft className="text-3xl text-[#392c7d]/10 group-hover:text-[#392c7d]/20 transition-colors duration-300" />
        </div>

        <div className="relative z-10">
          <p className="text-gray-600 leading-relaxed text-sm italic mb-6">
            "We were losing government tenders because we lacked ISO 9001 certification. Zero Corporates guided us through the entire documentation and audit process. Within weeks, we were certified and ready to bid!"
          </p>
          
          <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
            <img 
              src="https://i.pravatar.cc/150?img=50" 
              alt="Client" 
              className="w-12 h-12 rounded-full object-cover border-2 border-[#392c7d]/20 group-hover:border-[#392c7d] transition-colors duration-300" 
            />
            <div>
              <h4 className="font-bold text-gray-900 text-sm">Max Willson</h4>
              <p className="text-xs text-gray-500">Director, Sai Engineering Works</p>
            </div>
          </div>
        </div>
      </div>

      {/* Card 2: IT / Tech Company (ISO 27001) */}
      <div 
        className="group bg-white p-8 rounded-2xl border border-gray-100 shadow-lg hover:shadow-2xl hover:shadow-[#392c7d]/10 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden"
        data-aos="fade-up"
        data-aos-delay="300"
      >
        <div className="absolute top-0 right-0 -mr-12 -mt-12 w-32 h-32 rounded-full bg-[#392c7d]/5 transition-all duration-300 group-hover:scale-150"></div>
        
        <div className="relative z-10 flex items-center gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <FaStar key={i} className="text-[#ff875a] text-sm" />
          ))}
        </div>

        <div className="relative z-10 mb-4">
          <FaQuoteLeft className="text-3xl text-[#392c7d]/10 group-hover:text-[#392c7d]/20 transition-colors duration-300" />
        </div>

        <div className="relative z-10">
          <p className="text-gray-600 leading-relaxed text-sm italic mb-6">
            "As an IT services company, client data security is our top priority. Getting ISO 27001 certification was a game-changer for us. Zero Corporates helped us implement the required security controls and prepared us for the audit flawlessly."
          </p>
          
          <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
            <img 
              src="https://i.pravatar.cc/150?img=40" 
              alt="Client" 
              className="w-12 h-12 rounded-full object-cover border-2 border-[#392c7d]/20 group-hover:border-[#392c7d] transition-colors duration-300" 
            />
            <div>
              <h4 className="font-bold text-gray-900 text-sm">Lilly</h4>
              <p className="text-xs text-gray-500">CTO, SecureData Solutions</p>
            </div>
          </div>
        </div>
      </div>

      {/* Card 3: Food Processing (ISO 22000) */}
      <div 
        className="group bg-white p-8 rounded-2xl border border-gray-100 shadow-lg hover:shadow-2xl hover:shadow-[#392c7d]/10 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden"
        data-aos="fade-up"
        data-aos-delay="400"
      >
        <div className="absolute top-0 right-0 -mr-12 -mt-12 w-32 h-32 rounded-full bg-[#392c7d]/5 transition-all duration-300 group-hover:scale-150"></div>
        
        <div className="relative z-10 flex items-center gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <FaStar key={i} className="text-[#ff875a] text-sm" />
          ))}
        </div>

        <div className="relative z-10 mb-4">
          <FaQuoteLeft className="text-3xl text-[#392c7d]/10 group-hover:text-[#392c7d]/20 transition-colors duration-300" />
        </div>

        <div className="relative z-10">
          <p className="text-gray-600 leading-relaxed text-sm italic mb-6">
            "We wanted to expand our food products to international markets, but ISO 22000 was a mandatory requirement. Their team helped us set up our Food Safety Management System and we successfully passed the audit. Now we are exporting globally!"
          </p>
          
          <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
            <img 
              src="https://i.pravatar.cc/150?img=51" 
              alt="Client" 
              className="w-12 h-12 rounded-full object-cover border-2 border-[#392c7d]/20 group-hover:border-[#392c7d] transition-colors duration-300" 
            />
            <div>
              <h4 className="font-bold text-gray-900 text-sm">Samules</h4>
              <p className="text-xs text-gray-500">Founder, FreshBites Foods</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>
      <Footer />
    </>
  );
}