import { useEffect } from "react";
import NavbarPage from "../NavbarPage";
import Footer from "../Footer";
import AOS from "aos";
import "aos/dist/aos.css";
import SEO from "../SEO";
import { FaWhatsapp, FaCheckCircle, FaArrowRight } from "react-icons/fa";

// Replace with your actual image path
import partnerImage from "../assets/optimized/partnership.webp"; // or use a public URL
import partnerImage1 from '../assets/optimized/partnershipfirm1.webp'
import { PopularServicesSection } from "../PresenceAndServices";
export default function PartnershipFirm() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, offset: 100 });
  }, []);

  return (
    <>
    <SEO
  title="Partnership Firm Registration in India"
  description="Register your Partnership Firm in India with professional assistance for documentation, registration, agreement preparation and compliance."
  canonical="https://www.registration-s.com/partnership-firm-registration"
  keywords="Partnership Firm Registration, Partnership Registration India, Online Partnership Registration, Partnership Firm India, Partnership Deed"
/>
      <NavbarPage />
      
      {/* ================= HERO / BANNER SECTION ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#f8f5ff] via-white to-[#fff5f0] py-12 md:py-18">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 h-96 w-96 rounded-full bg-[#392c7d]/5 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-72 w-72 rounded-full bg-[#ff875a]/5 blur-3xl"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Text Content */}
            <div data-aos="fade-right">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#392c7d]/10 text-[#392c7d] text-xs font-semibold uppercase tracking-wider mb-4">
                Services
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Partnership Firm <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff875a]">
                  Registration in India
                </span>
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                <strong>We Provide Complete Partnership Firm Registration Services.</strong> 
                At Registrations, we provide end-to-end Partnership Firm registration services in India. 
                Our team assists you right from drafting the partnership deed to completing registration 
                with the Registrar of Firms.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center">
                <a 
                  href="https://wa.me/919948471711?text=I%20am%20interested%20in%20Partnership%20Firm%20Registration" 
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
                <img src={partnerImage} loading="lazy" decoding="async" alt="Partnership Firm Registration" className="w-full h-auto object-cover rounded-xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= INTRO & SERVICES SECTION ================= */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10" data-aos="fade-up">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
                Our Services
              </h2>
              <div className="w-20 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-aos="fade-up" data-aos-delay="100">
              {[
                "Consultation on choosing the right type of partnership firm",
                "Drafting and finalizing the Partnership Deed",
                "Filing the registration application with the Registrar of Firms",
                "Assistance in obtaining PAN, TAN, and GST (if applicable)",
                "Guidance on compliance and taxation for partnership firms",
                "Quick turnaround and transparent pricing"
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3 p-4 bg-[#f8f5ff] rounded-xl border border-[#392c7d]/10 hover:shadow-md transition duration-300">
                  <FaCheckCircle className="text-[#392c7d] mt-1 shrink-0" />
                  <p className="text-gray-700 text-sm">{item}</p>
                </div>
              ))}
            </div>
            
            <p className=" pt-10 text-center text-gray-600 leading-relaxed">
              With Registrations, you don’t just register your partnership firm — you set up your 
              business with a reliable partner who ensures compliance and legal security.
            </p>
          </div>
        </div>
      </section>

      {/* ================= DETAILS SECTION ================= */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-[#f8fafc] to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12" data-aos="fade-up">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
                Understanding Partnership Firms
              </h2>
              <div className="w-20 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
            </div>

            <div className="space-y-8">
              <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-gray-100" data-aos="fade-up">
                <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35] mb-3">
                  What is a Partnership Firm?
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  A partnership firm is a business entity formed by two or more individuals (partners) who agree to share the profits and responsibilities of the business. The relationship is governed by a partnership deed which outlines duties, capital contribution, and profit-sharing ratio.
                </p>
              </div>

              <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-gray-100" data-aos="fade-up" data-aos-delay="100">
                <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35] mb-3">
                  Types of Partnership in India
                </h3>
                <ul className="space-y-2">
                  {[
                    <span><strong>Registered Partnership Firm</strong> – Registered with the Registrar of Firms under the Indian Partnership Act.</span>,
                    <span><strong>Unregistered Partnership Firm</strong> – Formed without registration, but has limited legal recognition.</span>
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-gray-600">
                      <span className="text-[#392c7d] mt-1">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-gray-100" data-aos="fade-up" data-aos-delay="200">
                <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35] mb-3">
                  Key Features of a Partnership Firm
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    "Minimum 2 and maximum 20 partners",
                    "Shared responsibilities, liabilities, and profits",
                    "No minimum capital requirement",
                    "Registration not mandatory but recommended",
                    "Taxed as a separate entity under Income Tax Act"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-gray-600 text-sm">
                      <span className="text-[#392c7d] mt-1">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-gray-100" data-aos="fade-up" data-aos-delay="300">
                <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35] mb-3">
                  Advantages of a Partnership Firm
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    <span><strong>Easy to Start:</strong> Simple formation and low setup cost</span>,
                    <span><strong>Flexibility:</strong> Easy decision-making and role distribution</span>,
                    <span><strong>More Capital:</strong> Combined financial resources of partners</span>,
                    <span><strong>Minimal Compliance:</strong> Less regulatory burden than companies</span>
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-gray-600 text-sm">
                      <span className="text-[#392c7d] mt-1">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= DOCUMENTS TABLE ================= */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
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
                  {[
                    { doc: "PAN Card", desc: "For all partners" },
                    { doc: "Aadhaar Card", desc: "Identity proof for all partners" },
                    { doc: "Passport Size Photos", desc: "Photographs of each partner" },
                    { doc: "Partnership Deed", desc: "Signed by all partners" },
                    { doc: "Office Address Proof", desc: "Rent Agreement/NOC or property papers" },
                    { doc: "Utility Bill", desc: "Recent electricity/water bill for address proof" },
                    { doc: "GST Certificate", desc: "If turnover exceeds GST threshold" }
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
            {[
              { q: "Is registration of a partnership firm mandatory?", a: "No. Registration is optional, but a registered firm has more legal rights like the ability to sue or enforce contracts." },
              { q: "Can a partnership firm have more than 20 partners?", a: "No. As per the Companies Act, a partnership firm can have a maximum of 20 partners." },
              { q: "What is a partnership deed?", a: "A written agreement between partners outlining roles, capital contribution, profit-sharing, duties, and dispute resolution." },
              { q: "Is a partnership firm a separate legal entity?", a: "No. Unlike LLPs and companies, a partnership firm is not a separate legal entity distinct from its partners." },
              { q: "Can a partnership firm be converted into LLP or company?", a: "Yes, a partnership firm can be converted into a Limited Liability Partnership (LLP) or Private Limited Company by following proper procedures." },
              { q: "How is a partnership firm taxed?", a: "It is taxed as a separate entity under Income Tax with a flat rate of 30% plus surcharge and cess as applicable." },
              { q: "Can a minor be a partner?", a: "A minor cannot be a full partner but can be admitted to the benefits of partnership with consent of all partners." }
            ].map((faq, index) => (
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

      {/* ================= CTA SECTION ================= */}
      <section className="py-16 md:py-20 bg-white" id="contact-cta">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto bg-gradient-to-br from-[#f8f5ff] via-white to-[#fff5f0] rounded-3xl shadow-2xl border border-gray-100 overflow-hidden" data-aos="fade-up" data-aos-delay="100">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0 items-stretch">
              
              {/* Left: Text */}
              <div className="p-8 md:p-12 flex flex-col justify-center space-y-6 bg-white/80 backdrop-blur-sm">
                <div className="inline-flex items-center gap-2 bg-[#392c7d]/10 text-[#392c7d] px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wide w-fit">
                  <span className="w-2 h-2 rounded-full bg-[#392c7d] animate-pulse"></span>
                  Get Started Today
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
                  Looking for <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff875a]">
                    Partnership Firm Registration?
                  </span>
                </h2>
                <p className="text-gray-600 leading-relaxed text-base">
                  Register your business as a Partnership Firm and operate with shared responsibilities and profits. 
                  We provide end-to-end support for drafting partnership deeds, documentation, and registration 
                  under the Partnership Act to give your business legal recognition.
                </p>
                <div className="pt-2">
                  <a 
                    href="https://wa.me/918686748383?text=I%20am%20interested%20in%20Partnership%20Firm%20Registration" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] text-white font-semibold rounded-xl hover:bg-[#128C7E] hover:scale-105 transition-all duration-300 shadow-lg shadow-green-500/20"
                  >
                    <FaWhatsapp className="text-xl" />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>

              {/* Right: Image */}
              <div className="relative h-64 md:h-auto min-h-[300px] bg-white flex items-center justify-center">
                <img 
                  src={partnerImage1} 
                  loading="lazy" decoding="async"
                  alt="Partnership Firm Support" 
                  className="w-full h-full object-contain p-4"
                />
              </div>

            </div>
          </div>
        </div>
      </section>
       {/* <PresenceSection
        serviceName="Partnership Firm registration"
        basePath="/partnership-firm"
      /> */}
     <PopularServicesSection eyebrow="Beyond Partnership Firm " />
      <Footer />
    </>
  );
}