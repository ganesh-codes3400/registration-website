import  { useEffect } from "react";
import NavbarPage from "../NavbarPage";
import Footer from "../Footer";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaWhatsapp, FaArrowRight, FaExclamationTriangle } from "react-icons/fa";
import {  PopularServicesSection } from "../PresenceAndServices";
// Replace with your actual image path
import labourImage from "../assets/optimized/labourImage.webp";
import labourImage1 from "../assets/optimized/labourImage1.webp"
import SEO from '../SEO'
export default function LLP() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, offset: 100 });
  }, []);

  return (
    <>
    <SEO
  title="LLP Registration in India"
  description="Register your Limited Liability Partnership in India with complete assistance for documentation, LLP incorporation, MCA filing and compliance."
  canonical="https://www.registration-s.com/llp-registration"
  keywords="LLP Registration, LLP Registration India, Online LLP Registration, Limited Liability Partnership Registration, LLP Incorporation"
/>
      <NavbarPage />
      
      {/* ================= HERO / BANNER SECTION ================= */}
<section className="relative overflow-hidden bg-gradient-to-br from-[#f8f5ff] via-white to-[#fff5f0] py-12 md:py-18">
  <div className="absolute top-0 right-0 -mr-20 -mt-20 h-96 w-96 rounded-full bg-[#392c7d]/5 blur-3xl pointer-events-none"></div>
  <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-72 w-72 rounded-full bg-[#ff875a]/5 blur-3xl pointer-events-none"></div>

  <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      
      {/* Text Content */}
      <div data-aos="fade-right">
        <span className="inline-block px-4 py-1.5 rounded-full bg-[#392c7d]/10 text-[#392c7d] text-xs font-semibold uppercase tracking-wider mb-4">
          Labour License
        </span>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
          Labour License <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff875a]">
            Registration 
          </span>
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed mb-8">
          <span className="font-semibold text-gray-800">We Provide Labour License Registration Services</span> for businesses, 
          contractors, and establishments across India. Our experts handle state-specific 
          compliance, documentation, and online registration so you can focus on running 
          your business without legal hassles.
        </p>
       <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center" >
          <a 
            href="https://wa.me/919948471711?text=I%20am%20interested%20in%20Labour%20License%20Registration" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#392c7d] text-white rounded-xl hover:bg-[#2a1f63] transition-all duration-300 shadow-lg shadow-[#392c7d]/30"
          >
            <FaWhatsapp /> Get Started on WhatsApp
          </a>
         
        </div>
      </div>

      {/* Right Image */}
      <div className="relative flex justify-center lg:justify-end" data-aos="fade-left">
        <div className="w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl shadow-[#392c7d]/10 border border-gray-100 bg-white p-2">
          <img src={labourImage} loading="lazy" decoding="async" alt="Labour License Registration" className="w-full h-auto object-cover rounded-xl" />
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
              Labour License Registration
            </h2>
            <div className="w-24 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
            <p className="text-gray-600 mt-4  max-w-4xl mx-auto px-4">
              Labour License Registration is mandatory for contractors or establishments employing 
              more than a specific number of workers, varying by state, under the Contract Labour 
              (Regulation and Abolition) Act, 1970.
            </p>
          </div>

          {/* Info Grids */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16" data-aos="fade-up">
            
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-gray-100">
              <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35] mb-4">
                Where Labour License is Required
              </h3>
              <ul className="space-y-2">
                {[
                  "If you employ 20 or more contract workers (10 in some states)",
                  "If you are a contractor providing services to a principal employer",
                  "Applicable to factories, construction sites, mining, and large businesses"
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
                Benefits of Labour License
              </h3>
              <ul className="space-y-2">
                {[
                  "Legal compliance and avoidance of penalties",
                  "Employee rights and wage protection",
                  "Eligible for government contracts and tenders",
                  "Improves trust and organizational transparency"
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-gray-600">
                    <span className="text-[#392c7d] mt-1">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Complications Section */}
          <div className="bg-gradient-to-r from-red-50 to-orange-50 p-6 md:p-8 rounded-2xl border border-red-100 mb-16" data-aos="fade-up">
            <h3 className="text-xl font-bold text-red-600 mb-4 flex items-center gap-2">
              <FaExclamationTriangle className="text-xl" /> Complications Without Labour License
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                "Hefty penalties and legal action under labour laws",
                "Disqualification from government work",
                "Loss of credibility and trust with workers and clients",
                "Labour unrest and wage disputes"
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
              Documents Required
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
                    { doc: "Identity Proof", desc: "PAN Card / Aadhaar of the employer" },
                    { doc: "Address Proof", desc: "Utility bill, Rent agreement, or Ownership proof" },
                    { doc: "Contract Agreement", desc: "With principal employer if applicable" },
                    { doc: "Registration Certificate", desc: "Of the establishment or firm" },
                    { doc: "Employee Details", desc: "List of employed workers with job roles" },
                    { doc: "Wage Structure", desc: "Salary breakup and proof of wage disbursement" },
                    { doc: "Challan/Fees Paid Receipt", desc: "State-specific registration fee proof" }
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
          <div className="max-w-3xl mx-auto mb-16" data-aos="fade-up" id="faq">
            <div className="text-center mb-10">
              <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
                Frequently Asked Questions
              </h3>
              <div className="w-20 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
            </div>
            <div className="space-y-4">
              {[
                { q: "Who needs to apply for a labour license?", a: "Any contractor or employer hiring 1+ (or 5+ in some states) contract workers." },
                { q: "Is it a one-time registration?", a: "No, it must be renewed annually or as per state law." },
                { q: "What happens if I don’t get a labour license?", a: "You may face heavy penalties, imprisonment, and blacklisting." },
                { q: "Can I apply online?", a: "Yes, most states have dedicated labour portals for online registration." },
                { q: "How much does it cost?", a: "Cost varies by number of workers and state government rules (typically ₹1,000 to ₹1,00,000)." }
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
                    Labour License Registration?
                  </span>
                </h2>
                <p className="text-gray-600 leading-relaxed text-base">
                  Get your Labour License registered quickly and stay compliant with labour laws in India. 
                  We provide complete assistance in documentation, application filing, and securing 
                  your Labour License hassle-free.
                </p>
                <div className="pt-2">
                  <a 
                    href="https://wa.me/918686748383?text=I%20am%20interested%20in%20Labour%20License%20Registration" 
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
                  src={labourImage1} 
                  loading="lazy" 
                  decoding="async"
                  alt="Labour License Support" 
                  className="w-full h-full object-contain p-4"
                />
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* <PresenceSection
             serviceName="Labour Licence Registration"
             basePath="/registration/llp"
           /> */}
          <PopularServicesSection eyebrow="Beyond Labour Licence Company" />

      {/* ================= TESTIMONIALS SECTION ================= */}
{/* <section className="py-20 md:py-28 bg-white">
  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
    
  
    <div 
      className="text-center max-w-3xl mx-auto mb-16"
      data-aos="fade-up"
      data-aos-delay="100"
    >
      <span className="inline-block px-4 py-1.5 rounded-full bg-[#392c7d]/10 text-[#392c7d] text-xs font-semibold uppercase tracking-wider mb-4">
        Testimonials
      </span>
      <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
        What Our Clients Say
      </h2>
      <div className="w-20 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
      <p className="text-gray-600 mt-4 text-lg max-w-3xl mx-auto px-4 leading-relaxed">
        Real feedback from real businesses who trusted us with their registrations.
      </p>
    </div>

   
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      
     
      <div 
        className="group bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-[#392c7d]/10 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden"
        data-aos="fade-up"
        data-aos-delay="200"
      >
     
        <div className="absolute top-0 right-0 -mr-12 -mt-12 w-32 h-32 rounded-full bg-[#392c7d]/5 transition-all duration-300 group-hover:scale-150"></div>
        
       
        <div className="relative z-10 mb-6">
          <FaQuoteLeft className="text-4xl text-[#392c7d]/20 group-hover:text-[#392c7d]/30 transition-colors duration-300" />
        </div>
        
        <div className="relative z-10">
          <p className="text-gray-600 leading-relaxed mb-6 italic">
            "Zero Corporates made our LLP registration incredibly smooth. Their team was responsive, professional, and handled all the paperwork with ease. Highly recommend their services!"
          </p>
          
          <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
            <img 
              src="https://i.pravatar.cc/150?img=13" 
              alt="Client" 
              className="w-12 h-12 rounded-full object-cover border-2 border-[#392c7d]/20" 
            />
            <div>
              <h4 className="font-bold text-gray-900">Rajesh Kumar</h4>
              <p className="text-sm text-gray-500">Founder, TechHub Solutions</p>
            </div>
          </div>
        </div>
      </div>

    
      <div 
        className="group bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-[#392c7d]/10 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden"
        data-aos="fade-up"
        data-aos-delay="300"
      >
        <div className="absolute top-0 right-0 -mr-12 -mt-12 w-32 h-32 rounded-full bg-[#392c7d]/5 transition-all duration-300 group-hover:scale-150"></div>
        
        <div className="relative z-10 mb-6">
          <FaQuoteLeft className="text-4xl text-[#392c7d]/20 group-hover:text-[#392c7d]/30 transition-colors duration-300" />
        </div>
        
        <div className="relative z-10">
          <p className="text-gray-600 leading-relaxed mb-6 italic">
            "Getting our Private Limited Company registered seemed complicated, but Zero Corporates guided us every step of the way. We were approved faster than expected!"
          </p>
          
          <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
            <img 
              src="https://i.pravatar.cc/150?img=44" 
              alt="Client" 
              className="w-12 h-12 rounded-full object-cover border-2 border-[#392c7d]/20" 
            />
            <div>
              <h4 className="font-bold text-gray-900">Priya Sharma</h4>
              <p className="text-sm text-gray-500">CEO, GreenLeaf Organics</p>
            </div>
          </div>
        </div>
      </div>

      
      <div 
        className="group bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-[#392c7d]/10 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden"
        data-aos="fade-up"
        data-aos-delay="400"
      >
        <div className="absolute top-0 right-0 -mr-12 -mt-12 w-32 h-32 rounded-full bg-[#392c7d]/5 transition-all duration-300 group-hover:scale-150"></div>
        
        <div className="relative z-10 mb-6">
          <FaQuoteLeft className="text-4xl text-[#392c7d]/20 group-hover:text-[#392c7d]/30 transition-colors duration-300" />
        </div>
        
        <div className="relative z-10">
          <p className="text-gray-600 leading-relaxed mb-6 italic">
            "I needed help with GST registration for my online store. Their team was incredibly knowledgeable and made the entire process hassle-free. Excellent support!"
          </p>
          
          <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
            <img 
              src="https://i.pravatar.cc/150?img=51" 
              alt="Client" 
              className="w-12 h-12 rounded-full object-cover border-2 border-[#392c7d]/20" 
            />
            <div>
              <h4 className="font-bold text-gray-900">Amit Patel</h4>
              <p className="text-sm text-gray-500">Owner, FreshMart</p>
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