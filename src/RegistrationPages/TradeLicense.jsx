import { useEffect } from "react";
import NavbarPage from "../NavbarPage";
import Footer from "../Footer";
import AOS from "aos";
import "aos/dist/aos.css";
import { 
  FaWhatsapp, 
  FaCheckCircle, 
  FaArrowRight, 
  FaStore, 
  FaShieldAlt, 
  FaGavel,
  FaBuilding,
  FaStar,
  FaQuoteLeft
} from "react-icons/fa";
import {  PopularServicesSection } from "../PresenceAndServices";

// Replace with your actual image path
import tradeLicenseImage from "../assets/tradelicence.png"; 

export default function TradeLicense() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, offset: 100 });
  }, []);

  // Services / What We Offer Data
  const services = [
    "Expert consultation to understand your business and license requirements",
    "Document collection, verification, and preparation",
    "Filing the trade license application with municipal authorities",
    "Regular updates on the progress of your application",
    "Assistance with inspection or queries raised by local authorities",
    "Obtaining your approved trade license certificate",
    "Support with renewal and compliance after registration"
  ];

  // Who Needs Data
  const whoNeeds = [
    "Any individual or entity starting a commercial, mercantile, or manufacturing activity",
    "Businesses operating within municipal limits",
    "Shops, offices, factories, warehouses, and small establishments"
  ];

  // Benefits Data
  const benefits = [
    { icon: <FaShieldAlt />, title: "Legal Authorization", desc: "Get official permission to operate your business legally within the municipal area." },
    { icon: <FaStore />, title: "Customer Credibility", desc: "Enhances trust and confidence among your customers and clients." },
    { icon: <FaGavel />, title: "Avoid Penalties", desc: "Prevents heavy fines, legal notices, or forced closure by local authorities." },
    { icon: <FaBuilding />, title: "Compliance & Support", desc: "Ensures compliance with local laws and helps in obtaining other business licenses." }
  ];

  // Complications Data
  const complications = [
    "Heavy penalties by local authorities",
    "Business may be declared illegal and sealed",
    "No legal protection or government support",
    "Issues in obtaining other licenses or financial assistance"
  ];

  // Documents Data
  const documents = [
    { doc: "Identity Proof", desc: "PAN, Aadhaar of applicant" },
    { doc: "Address Proof", desc: "Utility bills (electricity/water)" },
    { doc: "Proof of Ownership", desc: "Sale deed or property tax receipt" },
    { doc: "Rental Agreement", desc: "If rented, along with owner NOC" },
    { doc: "Site Plan/Layout", desc: "Business location plan with usage" },
    { doc: "Business Registration Proof", desc: "Partnership deed, incorporation certificate, etc." },
    { doc: "Cancelled Cheque", desc: "For bank account verification" },
    { doc: "Other Licenses (if applicable)", desc: "FSSAI, GST, Pollution NOC, etc." }
  ];

  // FAQs Data
  const faqs = [
    { q: "Is a trade license mandatory?", a: "Yes, it is compulsory for all businesses operating in municipal areas." },
    { q: "How long does it take to get a trade license?", a: "Typically 7–15 working days, depending on the local body and document accuracy." },
    { q: "Can I apply online?", a: "Most major cities provide online application through their municipal portals." },
    { q: "What is the validity of the trade license?", a: "Usually valid for 1 year and must be renewed annually." },
    { q: "Is it different from Shop & Establishment License?", a: "Yes, though both are local registrations, they serve different purposes." },
    { q: "What if I start a business without a trade license?", a: "Your business can be penalized, shut down, or declared illegal." }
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
                Municipal Compliance
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Trade License <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff875a]">
                  Registration in India
                </span>
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                We provide end-to-end Trade License Registration services at Zero Corporates. 
                We simplify the entire process of obtaining your Trade License—from guiding you 
                on required documents to filing your application with the municipal authorities.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center" >
                <a 
                  href="https://wa.me/918686748383?text=I%20am%20interested%20in%20Trade%20License%20Registration" 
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
                <img src={tradeLicenseImage} alt="Trade License Registration" className="w-full h-auto object-cover rounded-xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= OUR SERVICE INCLUDES ================= */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="text-center mb-14" data-aos="fade-up">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
              Our Service Includes
            </h2>
            <div className="w-24 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4" data-aos="fade-up" data-aos-delay="100">
            {services.map((item, index) => (
              <div key={index} className="flex items-start gap-3 p-4 bg-[#f8f5ff] rounded-xl border border-[#392c7d]/10 hover:shadow-md transition duration-300">
                <FaCheckCircle className="text-[#392c7d] mt-1 shrink-0" />
                <p className="text-gray-700 text-sm">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHO NEEDS & BENEFITS ================= */}
      <section className="py-16 md:py-20 bg-[#f8fafc]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="text-center mb-14" data-aos="fade-up">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
              Who Needs a Trade License?
            </h2>
            <div className="w-24 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            
            {/* Who Needs */}
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-gray-100" data-aos="fade-right">
              <ul className="space-y-3">
                {whoNeeds.map((item, index) => (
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
                <div key={index} className="bg-white p-5 rounded-xl border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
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
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="text-center mb-10" data-aos="fade-up">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
              Complications of Not Registering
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
      <section className="py-16 md:py-20 bg-[#f8fafc]">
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

      {/* ================= CTA SECTION ================= */}
<section className="relative overflow-hidden py-20 md:py-28 bg-gradient-to-br from-[#392c7d] via-[#51439a] to-[#ff875a]">

  {/* Decorative circles */}
  <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-white/10 blur-2xl"></div>

  <div className="absolute -bottom-40 -left-32 w-[450px] h-[450px] rounded-full bg-[#ff875a]/20 blur-3xl"></div>

  <div className="absolute top-1/2 left-1/2 w-72 h-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-3xl"></div>

  <div
    className="container mx-auto px-5 sm:px-8 lg:px-12 relative z-10"
    data-aos="fade-up"
    data-aos-duration="1000"
  >

    <div className="max-w-5xl mx-auto text-center">

      {/* Small Label */}
      <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-7">

        <span className="w-2.5 h-2.5 rounded-full bg-[#25D366] animate-pulse"></span>

        <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-white">
          Get Started Today
        </span>

      </div>

      {/* Heading */}
      <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-white">

        Make Your Business
        <br />

        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-orange-200">
          Legally Compliant.
        </span>

      </h2>

      {/* Description */}
      <p className="max-w-5xl mx-auto mt-7 text-base sm:text-lg md:text-xl leading-8 text-white/80">

        Need a Trade License for your business?
        Our experts help you manage documentation, application filing,
        and registration with a simple and hassle-free process.

      </p>

      {/* Benefits */}
      <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 mt-9">

        <div className="flex items-center gap-2 text-white/90">
          <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white/20 text-sm">
            ✓
          </span>
          Expert Guidance
        </div>

        <div className="flex items-center gap-2 text-white/90">
          <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white/20 text-sm">
            ✓
          </span>
          Complete Documentation
        </div>

        <div className="flex items-center gap-2 text-white/90">
          <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white/20 text-sm">
            ✓
          </span>
          Hassle-Free Process
        </div>

      </div>

      {/* CTA Buttons */}
      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-10">

        {/* WhatsApp */}
        <a
          href="https://wa.me/918686748383?text=I%20am%20interested%20in%20Trade%20License%20Registration"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#25D366] text-white font-semibold shadow-xl shadow-black/10 hover:bg-[#128C7E] hover:-translate-y-1 transition-all duration-300"
        >

          <FaWhatsapp className="text-2xl group-hover:scale-110 transition-transform duration-300" />

          <span>
            Chat With Our Experts
          </span>

          <span className="text-xl group-hover:translate-x-1 transition-transform duration-300">
            →
          </span>

        </a>

        {/* Call */}
        <a
          href="tel:+918686748383"
          className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-white text-[#392c7d] font-semibold shadow-xl hover:bg-gray-100 hover:-translate-y-1 transition-all duration-300"
        >
          <span className="text-xl">
            ☎
          </span>

          Call Us Now

        </a>

      </div>

      {/* Bottom Message */}
      <div className="mt-10">

        <p className="text-sm text-white/60">
          Start your registration journey with confidence.
        </p>

      </div>

    </div>

  </div>

</section>

      
      <PopularServicesSection eyebrow="Beyond Trade Licence" />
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
        Local Trade Stories
      </span>
      <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
        Trusted by Local Businesses
      </h2>
      <div className="w-24 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
      <p className="text-gray-600 mt-4 text-lg max-w-2xl mx-auto">
        Real experiences from businesses that secured their Trade License with our help.
      </p>
    </div>

    {/* Testimonial Cards Grid */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      
      {/* Card 1: Retail Shop Owner */}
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
            "I was worried about getting fined by the municipal corporation for running my shop without a license. Zero Corporates handled everything—from the site plan to the application filing. I got my Trade License in less than 10 days!"
          </p>
          
          <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
            <img 
              src="https://i.pravatar.cc/150?img=27" 
              alt="Client" 
              className="w-12 h-12 rounded-full object-cover border-2 border-[#392c7d]/20 group-hover:border-[#392c7d] transition-colors duration-300" 
            />
            <div>
              <h4 className="font-bold text-gray-900 text-sm">Ruby</h4>
              <p className="text-xs text-gray-500">Owner, Gupta General Store</p>
            </div>
          </div>
        </div>
      </div>

      {/* Card 2: Restaurant Owner */}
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
            "Opening a restaurant required multiple licenses, and the Trade License was the most important one. Their team guided us through the process seamlessly and even assisted with the municipal inspection visit. Couldn't have done it without them!"
          </p>
          
          <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
            <img 
              src="https://i.pravatar.cc/150?img=38" 
              alt="Client" 
              className="w-12 h-12 rounded-full object-cover border-2 border-[#392c7d]/20 group-hover:border-[#392c7d] transition-colors duration-300" 
            />
            <div>
              <h4 className="font-bold text-gray-900 text-sm">Stanley</h4>
              <p className="text-xs text-gray-500">Owner, Spice Garden Restaurant</p>
            </div>
          </div>
        </div>
      </div>

      {/* Card 3: Small Commercial Business */}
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
            "We run a small commercial office and the municipal authorities kept sending us notices. Zero Corporates stepped in, verified all our documentation, and got our Trade License approved. Now we are fully compliant!"
          </p>
          
          <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
            <img 
              src="https://i.pravatar.cc/150?img=31" 
              alt="Client" 
              className="w-12 h-12 rounded-full object-cover border-2 border-[#392c7d]/20 group-hover:border-[#392c7d] transition-colors duration-300" 
            />
            <div>
              <h4 className="font-bold text-gray-900 text-sm">Reena Sharma</h4>
              <p className="text-xs text-gray-500">Partner, TechSpace Solutions</p>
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