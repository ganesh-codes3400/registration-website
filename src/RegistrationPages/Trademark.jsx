import { useEffect } from "react";
import NavbarPage from "../NavbarPage";
import Footer from "../Footer";
import AOS from "aos";
import "aos/dist/aos.css";
import { 
  FaWhatsapp, 
  FaCheckCircle, 
  FaArrowRight, 
  FaSearch,
  FaFileAlt,
  FaGavel,
  FaShieldAlt,
  FaHandHoldingHeart,
  FaStar, FaQuoteLeft 
} from "react-icons/fa";
import {PopularServicesSection } from "../PresenceAndServices";
import imageTrade from '../assets/TrademarkReg.png';

export default function Trademark() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, offset: 100 });
  }, []);

  // Services / What We Offer Data
  const services = [
    { icon: <FaSearch />, title: "Expert Consultation", desc: "Guidance on trademark class, eligibility, and brand protection strategy." },
    { icon: <FaSearch />, title: "Trademark Search", desc: "Conducting prior checks to ensure your brand name/logo is unique and available." },
    { icon: <FaFileAlt />, title: "Application Drafting & Filing", desc: "Preparing accurate documentation and filing the TM application with the Registrar." },
    { icon: <FaGavel />, title: "Objection/Reply Handling", desc: "Drafting and filing responses to any objections raised by the examiner." },
    { icon: <FaShieldAlt />, title: "Opposition Management", desc: "Defending your application in case of third-party opposition." },
    { icon: <FaHandHoldingHeart />, title: "End-to-End Follow-Up", desc: "Continuous updates until you receive your Registration Certificate." }
  ];

  // Importance Data
  const importance = [
    "Provides exclusive rights to use the trademark",
    "Builds brand reputation and trust",
    "Protects against infringement and misuse",
    "Valuable intangible asset for business",
    "Helps in business expansion and franchising"
  ];

  // Documents Data
  const documents = [
    { doc: "Applicant’s Identity Proof", desc: "PAN Card, Aadhaar Card, Passport, or Driving License" },
    { doc: "Address Proof", desc: "Utility bill, Passport, or Aadhaar card of the applicant" },
    { doc: "Business Registration Proof", desc: "Partnership deed, Incorporation Certificate, or GST Registration" },
    { doc: "Brand Logo", desc: "High-resolution image (preferably in black & white)" },
    { doc: "Trademark Name", desc: "Wordmark or device mark you wish to register" },
    { doc: "Power of Attorney (Form TM-48)", desc: "Signed by the applicant authorizing the agent/attorney" },
    { doc: "User Affidavit", desc: "If trademark is already in use (with usage details)" },
    { doc: "MSME/Startup Certificate", desc: "Optional – for fee concession" }
  ];

  // FAQs Data
  const faqs = [
    { q: "What is a trademark?", a: "A trademark is a recognizable sign, design, or expression that identifies products or services of a particular source." },
    { q: "Who can apply for a trademark?", a: "Individuals, businesses, startups, NGOs, and proprietors can apply for a trademark in India." },
    { q: "How long is a trademark valid in India?", a: "A registered trademark is valid for 10 years and can be renewed indefinitely every 10 years." },
    { q: "How long does it take to register a trademark?", a: "Trademark registration may take 6 to 18 months, but you can use the ™ symbol upon application." },
    { q: "What is the difference between ™ and ® symbols?", a: "™ indicates a pending trademark application. ® is used once the trademark is registered." },
    { q: "Can I register a logo and brand name together?", a: "Yes, you can register both the wordmark (name) and logo as separate trademarks or combined." }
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
                Brand Protection
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Trademark <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff875a]">
                  Registration in India
                </span>
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                At Zero Corporates, we provide complete Trademark Registration services in India – 
                right from consultation to getting your brand officially registered. Our team ensures 
                a smooth and hassle-free experience, handling all legal documentation, government filings, 
                and follow-ups with the Trademark Registry.
              </p>
             <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center" >
                <a 
                  href="https://wa.me/918686748383?text=I%20am%20interested%20in%20Trademark%20Registration" 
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
                <img src={imageTrade} alt="Trademark Registration" className="w-full h-auto object-cover rounded-xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= WHAT WE OFFER SECTION ================= */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="text-center mb-14" data-aos="fade-up">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
              What We Offer in Our Service
            </h2>
            <div className="w-24 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-aos="fade-up" data-aos-delay="100">
            {services.map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
                <div className="w-14 h-14 rounded-xl bg-[#392c7d]/10 flex items-center justify-center text-2xl text-[#392c7d] mb-4 group-hover:bg-[#392c7d] group-hover:text-white transition-colors duration-300">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= IMPORTANCE SECTION ================= */}
      <section className="py-16 md:py-20 bg-[#f8fafc]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="text-center mb-10" data-aos="fade-up">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
              Why Trademark Registration is Important?
            </h2>
            <div className="w-20 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
          </div>

          <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-gray-100" data-aos="fade-up">
            <ul className="space-y-3">
              {importance.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <FaCheckCircle className="text-[#392c7d] mt-1 shrink-0 text-lg" />
                  <span className="text-gray-700">{item}</span>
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

     {/* ================= TRADEMARK CTA SECTION ================= */}
<section className="py-20 bg-gradient-to-br from-slate-50 via-white to-indigo-50 overflow-hidden">
  <div className="container mx-auto px-4 lg:px-8">

    {/* Header */}
    <div className="max-w-3xl mx-auto text-center">
      <span className="inline-flex items-center px-4 py-2 rounded-full bg-[#392c7d]/10 text-[#392c7d] font-semibold text-sm">
        ™ Trademark Registration
      </span>

      <h2 className="mt-6 text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
        Secure Your
        <span className="block bg-gradient-to-r from-[#392c7d] to-[#ff875a] bg-clip-text text-transparent">
          Brand Identity
        </span>
      </h2>

      <p className="mt-6 text-lg text-gray-600 leading-8">
        Protect your business name, logo, slogan, or brand with expert
        Trademark Registration services. We handle everything from trademark
        search to registration certification.
      </p>
    </div>

    {/* Feature Cards */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7 mt-16">

      {/* Card */}
      <div className="group bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all duration-500">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 flex items-center justify-center text-3xl text-white group-hover:rotate-6 transition-all duration-500">
          🔍
        </div>

        <h3 className="mt-6 text-xl font-semibold text-gray-900">
          Trademark Search
        </h3>

        <p className="mt-3 text-gray-600 leading-7">
          Check the availability of your brand name or logo before filing the
          application.
        </p>
      </div>

      {/* Card */}
      <div className="group bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all duration-500">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 flex items-center justify-center text-3xl text-white group-hover:rotate-6 transition-all duration-500">
          📄
        </div>

        <h3 className="mt-6 text-xl font-semibold text-gray-900">
          Application Filing
        </h3>

        <p className="mt-3 text-gray-600 leading-7">
          Accurate preparation and filing of your trademark application with
          complete documentation.
        </p>
      </div>

      {/* Card */}
      <div className="group bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all duration-500">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-green-500 to-emerald-600 flex items-center justify-center text-3xl text-white group-hover:rotate-6 transition-all duration-500">
          🛡️
        </div>

        <h3 className="mt-6 text-xl font-semibold text-gray-900">
          Legal Protection
        </h3>

        <p className="mt-3 text-gray-600 leading-7">
          Get exclusive legal rights and safeguard your brand from unauthorized
          use or infringement.
        </p>
      </div>

      {/* Card */}
      <div className="group bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all duration-500">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 flex items-center justify-center text-3xl text-white group-hover:rotate-6 transition-all duration-500">
          🤝
        </div>

        <h3 className="mt-6 text-xl font-semibold text-gray-900">
          Expert Support
        </h3>

        <p className="mt-3 text-gray-600 leading-7">
          Dedicated professionals assist you throughout the registration
          process until approval.
        </p>
      </div>

    </div>

    {/* Bottom CTA */}
    <div className="mt-16 rounded-[32px] bg-gradient-to-r from-[#392c7d] via-[#5142a6] to-[#ff875a] p-10 lg:p-14 shadow-2xl">

      <div className="flex flex-col lg:flex-row items-center justify-between gap-8">

        <div>
          <h3 className="text-3xl font-bold text-white">
            Ready to Protect Your Brand?
          </h3>

          <p className="mt-4 text-white/90 max-w-2xl leading-8">
            Register your trademark today and secure exclusive legal rights for
            your business name, logo, or slogan with our end-to-end expert
            assistance.
          </p>
        </div>

        <a
          href="https://wa.me/918686748383?text=I%20am%20interested%20in%20Trademark%20Registration"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-8 py-4 bg-white text-[#392c7d] rounded-2xl font-semibold hover:scale-105 transition-all duration-300 shadow-xl whitespace-nowrap"
        >
          <FaWhatsapp className="text-2xl text-green-500" />
          Chat on WhatsApp
        </a>

      </div>

    </div>

  </div>
</section>

      {/* ================= PRESENCE & POPULAR SERVICES ================= */}
      
      <PopularServicesSection eyebrow="Beyond Trade Mark" />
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
                  Brand Protection
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
                  Protected by Our Trademark Service
                </h2>
                <div className="w-24 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
                <p className="text-gray-600 mt-4 text-lg">
                  Real experiences from businesses that secured their brand identity with our help.
                </p>
              </div>

              {/* Testimonial Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                
                {/* Card 1: Startup Founder */}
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
                      "We were launching our new product and needed to protect our brand name. Zero Corporates handled the entire trademark search and application process flawlessly. I'm relieved to have the ™ symbol on our brand now!"
                    </p>
                    
                    <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                      <img 
                        src="https://i.pravatar.cc/150?img=8" 
                        alt="Client" 
                        className="w-12 h-12 rounded-full object-cover border-2 border-[#392c7d]/20 group-hover:border-[#392c7d] transition-colors duration-300" 
                      />
                      <div>
                        <h4 className="font-bold text-gray-900 text-sm">Vikram Reddy</h4>
                        <p className="text-xs text-gray-500">Founder, UrbanCart</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card 2: Small Business Owner */}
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
                      "We run a chain of bakeries, and someone was trying to copy our logo. Zero Corporates guided us through filing the objection and we won! Now our trademark is officially registered with the ® symbol."
                    </p>
                    
                    <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                      <img 
                        src="https://i.pravatar.cc/150?img=19" 
                        alt="Client" 
                        className="w-12 h-12 rounded-full object-cover border-2 border-[#392c7d]/20 group-hover:border-[#392c7d] transition-colors duration-300" 
                      />
                      <div>
                        <h4 className="font-bold text-gray-900 text-sm">Stella</h4>
                        <p className="text-xs text-gray-500">Owner, Sweet Treats Bakery</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card 3: Freelancer / Individual Creator */}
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
                      "As a freelance graphic designer, my brand name is my biggest asset. I was nervous about the legal process, but their team made it feel so simple. I'm officially protected now!"
                    </p>
                    
                    <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                      <img 
                        src="https://i.pravatar.cc/150?img=43" 
                        alt="Client" 
                        className="w-12 h-12 rounded-full object-cover border-2 border-[#392c7d]/20 group-hover:border-[#392c7d] transition-colors duration-300" 
                      />
                      <div>
                        <h4 className="font-bold text-gray-900 text-sm">Neela Jhoshi</h4>
                        <p className="text-xs text-gray-500">Freelance UI/UX Designer</p>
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