import { useEffect } from "react";
import NavbarPage from "../NavbarPage";
import Footer from "../Footer";
import AOS from "aos";
import "aos/dist/aos.css";
import SEO from '../SEO'
import { 
  FaWhatsapp, 
  FaCheckCircle, 
  FaArrowRight, 
  FaStore, 
  FaUsers, 
  FaShieldAlt, 
  // FaStar, FaQuoteLeft ,
  FaHandHoldingHeart
} from "react-icons/fa";
import {  PopularServicesSection } from "../PresenceAndServices";
import shopEstablishment from '../assets/optimized/shopestablishmentreg.webp';

export default function ShopEstablishment() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, offset: 100 });
  }, []);

  // Where it is required data
  const requirements = [
    "All shops, offices, commercial establishments, and retail outlets",
    "Businesses employing staff, including full-time, part-time, or contractual employees",
    "Applicable to startups, trading firms, and service providers"
  ];

  // Benefits Data
  const benefits = [
    { icon: <FaShieldAlt />, title: "Legal Compliance", desc: "Stay compliant and avoid hefty fines or legal notices from state authorities." },
    { icon: <FaUsers />, title: "Employee Rights", desc: "Regulate working hours and ensure proper employee rights and protections." },
    { icon: <FaHandHoldingHeart />, title: "Government Schemes", desc: "Become eligible for government business loans, subsidies, and schemes." },
    { icon: <FaStore />, title: "Enhanced Credibility", desc: "Build trust with customers, vendors, and financial institutions." }
  ];

  // Documents Data
  const documents = [
    { doc: "Identity Proof", desc: "PAN Card / Aadhaar of the owner" },
    { doc: "Address Proof", desc: "Utility bill, Rent agreement, or Ownership proof of the premises" },
    { doc: "Business Details", desc: "Nature of business, trade name, and registration details" },
    { doc: "Employee Details", desc: "List of staff with roles and salaries" },
    { doc: "License Fee Receipt", desc: "State-specific registration fee payment proof" },
    { doc: "Rental Agreement / Ownership Document", desc: "Proof of premises ownership or lease agreement" }
  ];

  // Complications Data
  const complications = [
    "Penalties and legal action under state shop acts",
    "Ineligibility for business loans and government schemes",
    "Difficulty in hiring and paying employees legally",
    "Loss of credibility and operational disruptions"
  ];

  // FAQs Data
  const faqs = [
    { q: "Who needs to register?", a: "All shop owners, commercial establishments, and businesses employing staff." },
    { q: "Is it a one-time registration?", a: "Yes, registration is usually once, but some states require renewal or updates on changes." },
    { q: "What happens if I don’t register?", a: "Non-compliance may lead to fines, legal notices, or operational restrictions." },
    { q: "How much does it cost?", a: "Cost varies by state and size of the establishment (typically ₹500 to ₹5,000) and more." }
  ];

  return (
    <>
     <SEO
  title="Shop and Establishment Registration in India"
  description="Get Shop and Establishment Registration in India with complete assistance for documentation, application filing and business compliance."
  canonical="https://www.registration-s.com/shop-establishment-registration"
  keywords="Shop and Establishment Registration, Shop Act Registration, Shop Establishment License, Shop Act Registration India, Business Registration"
/>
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
                State Compliance
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Shop Establishment <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff875a]">
                  Registration in India
                </span>
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                We provide Shop Establishment Registration services for business owners and entrepreneurs 
                across India. Our experts handle state-specific compliance, documentation, and online 
                registration so you can focus on running your business without legal hassles.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center" >
                <a 
                  href="https://wa.me/919948471711?text=I%20am%20interested%20in%20Shop%20Establishment%20Registration" 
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
                <img src={shopEstablishment} loading="lazy" decoding="async" alt="Shop Establishment Registration" className="w-full h-auto object-cover rounded-xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= WHERE REQUIRED & BENEFITS ================= */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="text-center mb-14" data-aos="fade-up">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
              Shop Establishment Registration
            </h2>
            <div className="w-24 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            
            {/* Where Required */}
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-gray-100" data-aos="fade-right">
              <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35] mb-4">
                Where It is Required
              </h3>
              <ul className="space-y-3">
                {requirements.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <FaCheckCircle className="text-[#392c7d] mt-1 shrink-0 text-lg" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Benefits Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" data-aos="fade-left">
              {benefits.map((item, index) => (
                <div key={index} className="bg-[#f8fafc] p-5 rounded-xl border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <div className="w-10 h-10 rounded-full bg-[#392c7d]/10 flex items-center justify-center text-lg text-[#392c7d] mb-3">
                    {item.icon}
                  </div>
                  <h4 className="font-bold text-gray-900 text-sm">{item.title}</h4>
                  <p className="text-gray-600 text-xs mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= COMPLICATIONS SECTION ================= */}
      <section className="py-16 md:py-20 bg-[#f8fafc]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="text-center mb-10" data-aos="fade-up">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
              Complications Without Registration
            </h2>
            <div className="w-20 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
          </div>

          <div className="bg-gradient-to-r from-red-50 to-orange-50 p-6 md:p-8 rounded-2xl border border-red-100" data-aos="fade-up">
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {complications.map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-gray-700 text-sm">
                  <span className="text-red-500 mt-1">✗</span>
                  {item}
                </li>
              ))}
            </ul>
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
      <section className="py-16 md:py-20 bg-[#f8fafc]">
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

      {/* ================= SHOP ESTABLISHMENT CTA SECTION ================= */}
<section className="relative overflow-hidden py-20 md:py-28 bg-gradient-to-br from-[#f8f6ff] via-white to-[#fff5ef]">

  {/* Decorative background glow */}
  <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#392c7d]/10 blur-3xl pointer-events-none"></div>

  <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#ff875a]/10 blur-3xl pointer-events-none"></div>

  <div className="container mx-auto px-5 sm:px-8 lg:px-12 relative z-10">

    <div
      className="max-w-4xl mx-auto text-center"
      data-aos="fade-up"
      data-aos-duration="1000"
    >

      {/* Small Label */}
      <div className="inline-flex items-center gap-2 mb-6">

        <span className="w-2.5 h-2.5 rounded-full bg-[#392c7d] animate-pulse"></span>

        <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[#392c7d]">
          Get Started Today
        </span>

      </div>


      {/* Heading */}
      <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-gray-900">

        Build Your Business
        <br />

        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff875a]">
          With Confidence
        </span>

      </h2>


      {/* Description */}
      <p className="mx-auto mt-7 text-base sm:text-lg leading-8 text-gray-600">

        Get your Shop Establishment Registration completed smoothly
        and stay compliant with applicable state regulations.
        Our experts assist you with documentation, application filing,
        and the complete registration process.

      </p>


      {/* Benefits */}
      <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 mt-8">

        <span className="flex items-center gap-2 text-sm text-gray-700">
          <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#392c7d] text-white text-xs">
            ✓
          </span>
          Expert Assistance
        </span>

        <span className="flex items-center gap-2 text-sm text-gray-700">
          <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#392c7d] text-white text-xs">
            ✓
          </span>
          Simple Documentation
        </span>

        <span className="flex items-center gap-2 text-sm text-gray-700">
          <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#392c7d] text-white text-xs">
            ✓
          </span>
          Complete Registration Support
        </span>

      </div>


      {/* CTA */}
      <div className="mt-10">

        <a
          href="https://wa.me/919948471711?text=I%20am%20interested%20in%20Shop%20Establishment%20Registration"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 px-8 py-4 bg-[#392c7d] text-white font-semibold rounded-full shadow-lg shadow-[#392c7d]/20 hover:bg-[#2d2265] hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
        >

          <FaWhatsapp className="text-xl group-hover:scale-110 transition-transform duration-300" />

          <span>
            Get Registration Assistance
          </span>

          <span className="text-xl group-hover:translate-x-1 transition-transform duration-300">
            →
          </span>

        </a>

      </div>


      {/* Bottom Accent */}
      <div className="flex justify-center items-center gap-2 mt-10">

        <span className="w-12 h-[3px] rounded-full bg-[#392c7d]"></span>

        <span className="w-5 h-[3px] rounded-full bg-[#ff875a]"></span>

        <span className="w-2 h-[3px] rounded-full bg-gray-300"></span>

      </div>

    </div>

  </div>

</section>

   
      <PopularServicesSection eyebrow="Beyond Shop Establishment" />

{/* ================= TESTIMONIALS SECTION ================= */}
{/* <section className="py-16 md:py-24 bg-white relative overflow-hidden">
  
  
  <div className="absolute top-0 left-0 -ml-20 -mt-20 h-64 w-64 rounded-full bg-[#392c7d]/5 blur-3xl pointer-events-none"></div>
  <div className="absolute bottom-0 right-0 -mr-20 -mb-20 h-64 w-64 rounded-full bg-[#ff875a]/5 blur-3xl pointer-events-none"></div>

  <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
    
   
    <div 
      className="text-center max-w-3xl mx-auto mb-14"
      data-aos="fade-up"
      data-aos-delay="100"
    >
      <span className="inline-block px-4 py-1.5 rounded-full bg-[#392c7d]/10 text-[#392c7d] text-xs font-semibold uppercase tracking-wider mb-4">
        Local Business Stories
      </span>
      <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
        Trusted by Shop Owners
      </h2>
      <div className="w-24 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
      <p className="text-gray-600 mt-4 text-lg max-w-3xl mx-auto">
        Hear from local business owners who got their Shop Establishment registered with our help.
      </p>
    </div>

   
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      
     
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
            "I run a retail store in Mumbai and was worried about getting fined by the local authorities. Zero Corporates took care of the entire Shop Establishment registration for me. Now I can run my business completely stress-free!"
          </p>
          
          <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
            <img 
              src="https://i.pravatar.cc/150?img=4" 
              alt="Client" 
              className="w-12 h-12 rounded-full object-cover border-2 border-[#392c7d]/20 group-hover:border-[#392c7d] transition-colors duration-300" 
            />
            <div>
              <h4 className="font-bold text-gray-900 text-sm">Lilly Philips</h4>
              <p className="text-xs text-gray-500">Owner, Rajesh General Store</p>
            </div>
          </div>
        </div>
      </div>

 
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
            "We have a small co-working space and needed to register as a commercial establishment. The team handled all the employee details and compliance paperwork flawlessly. We got our certificate within a week."
          </p>
          
          <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
            <img 
              src="https://i.pravatar.cc/150?img=61" 
              alt="Client" 
              className="w-12 h-12 rounded-full object-cover border-2 border-[#392c7d]/20 group-hover:border-[#392c7d] transition-colors duration-300" 
            />
            <div>
              <h4 className="font-bold text-gray-900 text-sm">Ranveer</h4>
              <p className="text-xs text-gray-500">Founder, SpaceHub</p>
            </div>
          </div>
        </div>
      </div>

   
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
            "I was confused about the state-specific rules for my salon. Their team guided me through the entire process, from the rent agreement to the license fee payment. I can now legally employ my staff without any worries."
          </p>
          
          <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
            <img 
              src="https://i.pravatar.cc/150?img=64" 
              alt="Client" 
              className="w-12 h-12 rounded-full object-cover border-2 border-[#392c7d]/20 group-hover:border-[#392c7d] transition-colors duration-300" 
            />
            <div>
              <h4 className="font-bold text-gray-900 text-sm">Paroul Thomos</h4>
              <p className="text-xs text-gray-500">Owner, Glamour Salon</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</section> */}
      <Footer />
    </>
  );
}