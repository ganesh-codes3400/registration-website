import { useEffect } from "react";
import NavbarPage from "../NavbarPage";
import Footer from "../Footer";
import AOS from "aos";
import SEO from '../SEO'
import "aos/dist/aos.css";
import { 
  FaWhatsapp, 
 
  FaArrowRight, 
  FaShieldAlt, 
  FaBuilding, 
  FaStore, 
  FaUsers, 
  FaTruck,
  FaHome,
  FaHandHoldingHeart,
  FaStar,
  // FaQuoteLeft
} from "react-icons/fa";
import {PopularServicesSection } from "../PresenceAndServices";

// Replace with your actual image path
import fssaiImage from "../assets/optimized/foodreg.webp"; 

export default function FSSAI() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, offset: 100 });
  }, []);

  // License Types Data
  const licenseTypes = [
    {
      title: "Basic Registration",
      turnover: "Annual turnover below ₹12 lakhs",
      icon: <FaShieldAlt />,
      desc: "Ideal for small food businesses, hawkers, and home-based sellers with low turnover."
    },
    {
      title: "State License",
      turnover: "Turnover between ₹12 lakhs and ₹20 crores",
      icon: <FaStore />,
      desc: "Required for medium-sized food businesses operating within a specific state."
    },
    {
      title: "Central License",
      turnover: "Turnover above ₹20 crores or interstate operations",
      icon: <FaBuilding />,
      desc: "Mandatory for large-scale food businesses with high turnover or interstate trade."
    }
  ];

  // Service Provider Types Data
  const providerTypes = [
    { title: "Individual/Proprietorship", icon: <FaHome />, desc: "Suitable for small food businesses, hawkers, or home-based sellers." },
    { title: "Partnership Firm", icon: <FaUsers />, desc: "For businesses operating under a partnership structure." },
    { title: "Limited Liability Partnership (LLP)", icon: <FaHandHoldingHeart />, desc: "For LLPs engaged in food manufacturing, trading, or restaurants." },
    { title: "Private Limited Company", icon: <FaBuilding />, desc: "Required for startups, cloud kitchens, and larger business entities." },
    { title: "Public Limited Company", icon: <FaStar />, desc: "Applicable for large-scale operations and food export units." },
    { title: "Society / Trust / NGO", icon: <FaTruck />, desc: "For food distribution organizations, NGOs, and charitable trusts." }
  ];

  // Documents Data
  const documents = [
    { doc: "Passport-size Photograph", desc: "Of the applicant" },
    { doc: "Identity Proof", desc: "PAN Card, Aadhaar Card, or Voter ID" },
    { doc: "Address Proof", desc: "Utility bill, Aadhaar, or Passport of the applicant" },
    { doc: "Business Constitution Certificate", desc: "Partnership deed, COI, Shop & Establishment License, etc." },
    { doc: "Proof of Business Premises", desc: "Rent Agreement or ownership documents" },
    { doc: "Food Safety Management Plan", desc: "Applicable for State & Central License" },
    { doc: "List of Food Products", desc: "Items to be manufactured/processed/stored" },
    { doc: "Form B", desc: "Duly filled and signed form by the applicant" }
  ];

  // FAQs Data
  const faqs = [
    { q: "Is FSSAI Registration mandatory for home-based food sellers?", a: "Yes, even home-based food businesses must obtain Basic FSSAI Registration if turnover is below ₹12 lakhs." },
    { q: "How long is an FSSAI license valid?", a: "It is valid for 1 to 5 years and must be renewed before expiry." },
    { q: "Can I start my food business without FSSAI?", a: "No, operating without a valid FSSAI license may lead to penalties or business closure." },
    { q: "What is the FSSAI number?", a: "It is a 14-digit registration number printed on all food packages." },
    { q: "How much time does it take to get FSSAI Registration?", a: "Basic registration takes 7–10 working days, while State/Central licenses may take 30–60 days." }
  ];

  return (
    <>
      <SEO
  title="FSSAI Registration in India"
  description="Get FSSAI Registration in India with complete assistance for food license documentation, application filing and regulatory compliance."
  canonical="https://www.registration-s.com/fssai-registration"
  keywords="FSSAI Registration, FSSAI Registration India, FSSAI License, Food License Registration, Online FSSAI Registration"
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
                Food Safety Standards
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                FSSAI Registration <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff875a]">
                  Food License in India
                </span>
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                FSSAI Registration is mandatory for anyone involved in the food business including 
                manufacturers, traders, restaurants, grocery stores, importers, exporters, 
                home-based food businesses, and cloud kitchens. It ensures the safety and 
                standardization of food products.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center" >
                <a 
                  href="https://wa.me/919948471711?text=I%20am%20interested%20in%20FSSAI%20Registration" 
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
                <img src={fssaiImage} loading="lazy" decoding="async" alt="FSSAI Registration" className="w-full h-auto object-cover rounded-xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= TYPES OF FSSAI LICENSES ================= */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="text-center mb-14" data-aos="fade-up">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
              Types of FSSAI Licenses
            </h2>
            <div className="w-24 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6" data-aos="fade-up" data-aos-delay="100">
            {licenseTypes.map((item, index) => (
              <div key={index} className="bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col h-full group">
                <div className="w-14 h-14 rounded-xl bg-[#392c7d]/10 flex items-center justify-center text-2xl text-[#392c7d] mb-4 group-hover:bg-[#392c7d] group-hover:text-white transition-colors duration-300">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <div className="inline-block bg-[#f8f5ff] px-3 py-1 rounded-full text-xs font-semibold text-[#392c7d] mb-3">
                  {item.turnover}
                </div>
                <p className="text-gray-600 text-sm flex-grow">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SERVICE PROVIDER TYPES ================= */}
      <section className="py-16 md:py-20 bg-[#f8fafc]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="text-center mb-14" data-aos="fade-up">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
              Registration Service Provider Types
            </h2>
            <div className="w-24 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-aos="fade-up" data-aos-delay="100">
            {providerTypes.map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#392c7d]/10 flex items-center justify-center text-xl text-[#392c7d] shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{item.title}</h4>
                  <p className="text-gray-600 text-sm mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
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
              <details key={index} className="group bg-white rounded-xl border border-gray-200 hover:border-[#392c7d]/30 transition duration-300 open:border-[#392c7d]/50">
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

     {/* ================= CTA / WHY CHOOSE US ================= */}
<section className="py-20 bg-gradient-to-b from-white via-slate-50 to-white">
  <div className="container mx-auto px-4 lg:px-8">

    {/* Heading */}
    <div className="max-w-3xl mx-auto text-center mb-14">
      <span className="inline-flex items-center px-4 py-2 rounded-full bg-green-100 text-green-700 font-semibold text-sm">
        FSSAI Registration
      </span>

      <h2 className="mt-5 text-4xl font-bold text-slate-900">
        Get Your Food License Without Hassle
      </h2>

      <p className="mt-4 text-slate-600 text-lg">
        We help food manufacturers, restaurants, cloud kitchens, traders,
        retailers and home-based food businesses obtain their FSSAI
        Registration quickly and smoothly.
      </p>
    </div>

    {/* Cards */}
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

      {/* Card */}
      <div className="group bg-white rounded-3xl border border-slate-200 p-8 shadow-sm transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-green-500 to-emerald-600 flex items-center justify-center text-3xl text-white transition duration-500 group-hover:scale-110">
          📄
        </div>

        <h3 className="mt-6 text-xl font-semibold text-slate-900">
          Documentation
        </h3>

        <p className="mt-3 text-slate-600">
          Complete assistance in preparing and verifying all required
          documents.
        </p>
      </div>

      {/* Card */}
      <div className="group bg-white rounded-3xl border border-slate-200 p-8 shadow-sm transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-600 flex items-center justify-center text-3xl text-white transition duration-500 group-hover:scale-110">
          ⚡
        </div>

        <h3 className="mt-6 text-xl font-semibold text-slate-900">
          Fast Processing
        </h3>

        <p className="mt-3 text-slate-600">
          Quick online filing with timely updates until your license is
          approved.
        </p>
      </div>

      {/* Card */}
      <div className="group bg-white rounded-3xl border border-slate-200 p-8 shadow-sm transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 flex items-center justify-center text-3xl text-white transition duration-500 group-hover:scale-110">
          🛡️
        </div>

        <h3 className="mt-6 text-xl font-semibold text-slate-900">
          100% Compliance
        </h3>

        <p className="mt-3 text-slate-600">
          Ensure your food business complies with all FSSAI regulations and
          standards.
        </p>
      </div>

      {/* Card */}
      <div className="group bg-white rounded-3xl border border-slate-200 p-8 shadow-sm transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-3xl text-white transition duration-500 group-hover:scale-110">
          💬
        </div>

        <h3 className="mt-6 text-xl font-semibold text-slate-900">
          Expert Support
        </h3>

        <p className="mt-3 text-slate-600">
          Dedicated professionals available to guide you throughout the
          registration process.
        </p>
      </div>

    </div>

    {/* CTA */}
    <div className="mt-14 text-center">
      <a
        href="https://wa.me/918686748383?text=I%20am%20interested%20in%20FSSAI%20Registration"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-[#25D366] text-white font-semibold shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:bg-[#128C7E]"
      >
        <FaWhatsapp className="text-2xl" />
        Chat on WhatsApp
      </a>
    </div>

  </div>
</section>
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
        Food Business Stories
      </span>
      <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
        Trusted by Food Businesses
      </h2>
      <div className="w-24 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
      <p className="mt-4 text-slate-600 text-lg">
        Real feedback from restaurant owners, home chefs, and food manufacturers who got their FSSAI license with us.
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
            "I run a small home-based bakery, and I was nervous about getting the FSSAI license. Their team guided me through the basic registration process step-by-step. I got my 14-digit license number in just a week!"
          </p>
          
          <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
            <img 
              src="https://i.pravatar.cc/150?img=33" 
              alt="Client" 
              className="w-12 h-12 rounded-full object-cover border-2 border-[#392c7d]/20 group-hover:border-[#392c7d] transition-colors duration-300" 
            />
            <div>
              <h4 className="font-bold text-gray-900 text-sm">Ananya Rao</h4>
              <p className="text-xs text-gray-500">Home Baker, Pune</p>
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
            "We were opening a new cloud kitchen and needed a Central License because we operate across multiple cities. The documentation was heavy, but Zero Corporates handled the entire food safety management plan submission for us."
          </p>
          
          <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
            <img 
              src="https://i.pravatar.cc/150?img=12" 
              alt="Client" 
              className="w-12 h-12 rounded-full object-cover border-2 border-[#392c7d]/20 group-hover:border-[#392c7d] transition-colors duration-300" 
            />
            <div>
              <h4 className="font-bold text-gray-900 text-sm">Vikram Singh</h4>
              <p className="text-xs text-gray-500">Co-Founder, Urban Eats</p>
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
            "We manufacture packaged snacks for exports. Getting our State License was a crucial step for our business. The team knew the exact requirements for Form B and expedited our application process smoothly."
          </p>
          
          <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
            <img 
              src="https://i.pravatar.cc/150?img=69" 
              alt="Client" 
              className="w-12 h-12 rounded-full object-cover border-2 border-[#392c7d]/20 group-hover:border-[#392c7d] transition-colors duration-300" 
            />
            <div>
              <h4 className="font-bold text-gray-900 text-sm">Thomos</h4>
              <p className="text-xs text-gray-500">Director, SnackVentures</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</section> */}
      {/* ================= PRESENCE & POPULAR SERVICES ================= */}
     
      <PopularServicesSection eyebrow="Beyond FSSAI" />

      <Footer />
    </>
  );
}