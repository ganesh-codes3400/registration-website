import { useEffect } from "react";
import NavbarPage from "../NavbarPage";
import Footer from "../Footer";
import AOS from "aos";
import "aos/dist/aos.css";
import { 
  FaWhatsapp, 
  FaCheckCircle, 
  FaArrowRight, 

  FaBuilding, 
  
  FaQuoteLeft,
  FaHandsHelping,
 
} from "react-icons/fa";
import { PopularServicesSection } from "../PresenceAndServices";


// Replace with your actual image path
 import section8Image from "../assets/section8reg.png"; 


export default function Section8Company() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, offset: 100 });
  }, []);

  // Section 8 Specific Data
  const section8Features = [
    {
      id: 1,
      title: "Tax Exemptions",
      icon: <FaCheckCircle className="text-2xl text-[#392c7d]" />,
      benefits: [
        "Eligible for income tax exemptions under Section 80G",
        "Exempt from Dividend Distribution Tax (DDT)",
        "Reduced tax liability for donations received"
      ]
    },
    {
      id: 2,
      title: "Separate Legal Entity",
      icon: <FaBuilding className="text-2xl text-[#392c7d]" />,
      benefits: [
        "Independent legal identity separate from founders",
        "Perpetual succession (continues regardless of members)",
        "Can own property and assets in the company's name"
      ]
    },
    {
      id: 3,
      title: "Credibility & Trust",
      icon: <FaHandsHelping className="text-2xl text-[#392c7d]" />,
      benefits: [
        "Higher trust among donors and grant providers",
        "Easier to secure government and corporate grants",
        "Professional governance structure"
      ]
    }
  ];

  const comparisonData = [
    { type: "Section 8 Company", owners: "2", liability: "Limited", compliance: "Medium", bestFor: "NGOs & Non-profits" },
    { type: "Trust", owners: "2", liability: "Unlimited", compliance: "Low", bestFor: "Religious & charitable trusts" },
    { type: "Society", owners: "7", liability: "Unlimited", compliance: "Low", bestFor: "Community & social groups" },
    { type: "Private Limited Company (PLC)", owners: "2", liability: "Limited", compliance: "High", bestFor: "For-profit businesses" }
  ];

  const faqData = [
    { q: "What is a Section 8 Company?", a: "A Section 8 Company is a non-profit organization formed for charitable purposes. All profits earned must be reinvested into the objectives of the company." },
    { q: "Who can incorporate a Section 8 Company?", a: "Anyone can incorporate it, including individuals, trusts, societies, and NGOs looking to establish a formal non-profit entity." },
    { q: "Is a Section 8 Company tax exempt?", a: "Yes, it is eligible for significant tax exemptions under Section 80G of the Income Tax Act, making it highly attractive for donors." },
    { q: "Can a Section 8 Company receive foreign donations?", a: "Yes, but it must be registered under the Foreign Contribution Regulation Act (FCRA) to receive foreign contributions." },
    { q: "What is the minimum capital required for Section 8?", a: "There is no minimum capital requirement. However, the authorized capital must be declared during incorporation." }
  ];

  return (
    <>
      <NavbarPage />
      
      {/* ================= HERO / BANNER SECTION ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#f8f5ff] via-white to-[#fff5f0] py-14 md:py-18">
        <div className="absolute top-0 right-0 -mr-10 -mt-20 h-96 w-96 rounded-full bg-[#392c7d]/5 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-72 w-72 rounded-full bg-[#ff875a]/5 blur-3xl"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Text Content */}
            <div data-aos="fade-right">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#392c7d]/10 text-[#392c7d] text-xs font-semibold uppercase tracking-wider mb-4">
                Non-Profit Registration
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Section 8 Company <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff875a]">
                  Registration in India
                </span>
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                A Section 8 Company is formed for charitable or non-profit purposes, 
                with profits reinvested into the objectives of the company. 
                It offers tax exemptions, a separate legal entity, and enhanced 
                credibility for donations and grants.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center" >
                <a 
                  href="https://wa.me/918686748383?text=I%20am%20interested%20in%20Section%208%20Company%20Registration" 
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
                <img src={section8Image} alt="Section 8 Company Registration" className="w-full h-auto object-cover rounded-xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FEATURES CARDS SECTION ================= */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-14" data-aos="fade-up">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#392c7d]/10 text-[#392c7d] text-xs font-semibold uppercase tracking-wider mb-4">
              Why Choose Section 8?
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
              Advantages of Section 8 Registration
            </h2>
            <div className="w-24 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-aos="fade-up" data-aos-delay="100">
            {section8Features.map((item) => (
              <div key={item.id} className="bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
                <div className="w-14 h-14 rounded-xl bg-[#392c7d]/10 flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <div className="border-t border-gray-100 pt-4 mt-2 flex-grow">
                  <h4 className="text-sm font-semibold text-[#392c7d] mb-2">Benefits:</h4>
                  <ul className="space-y-1">
                    {item.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                        <FaCheckCircle className="text-green-500 mt-0.5 shrink-0 text-xs" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= COMPARISON TABLE SECTION ================= */}
      <section className="py-16 md:py-20 bg-[#f8fafc]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <div className="text-center mb-10" data-aos="fade-up">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
              Section 8 vs Other Structures
            </h2>
            <div className="w-20 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white" data-aos="fade-up">
            <table className="w-full text-sm text-left">
              <thead className="bg-gradient-to-r from-[#392c7d] to-[#2a1f63] text-white">
                <tr>
                  <th className="px-6 py-4 rounded-tl-2xl">Business Type</th>
                  <th className="px-6 py-4 text-center">Min. Owners</th>
                  <th className="px-6 py-4 text-center">Liability</th>
                  <th className="px-6 py-4 text-center">Compliance Level</th>
                  <th className="px-6 py-4 rounded-tr-2xl">Best For</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {comparisonData.map((row, index) => (
                  <tr key={index} className="hover:bg-[#f8f5ff] transition duration-200">
                    <td className="px-6 py-4 font-semibold text-[#392c7d]">{row.type}</td>
                    <td className="px-6 py-4 text-center text-gray-600">{row.owners}</td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${row.liability === 'Limited' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {row.liability}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center text-gray-600">{row.compliance}</td>
                    <td className="px-6 py-4 text-gray-600">{row.bestFor}</td>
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
            {faqData.map((faq, index) => (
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
      <section className="relative py-20 bg-gradient-to-b from-slate-50 via-white to-slate-100 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-orange-100 rounded-full blur-3xl opacity-50"></div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-semibold text-sm">
              Get Started
            </span>
            <h2 className="mt-5 text-4xl md:text-5xl font-bold text-slate-900">
              Ready to Register Your Section 8 Company?
            </h2>
            <p className="mt-5 text-lg text-slate-600">
              We handle all documentation and filing so you can focus on your charitable mission.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <a 
              href="https://wa.me/918686748383?text=I%20am%20interested%20in%20Section%208%20Company%20Registration" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#392c7d] text-white rounded-xl hover:bg-[#2a1f63] transition-all duration-300 shadow-lg"
            >
              <FaWhatsapp /> Register Your Section 8 Now
            </a>
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS SECTION ================= */}
      <section className="relative overflow-hidden py-20 md:py-28 bg-gradient-to-br from-[#f8f5ff] via-white to-[#f0edff]">
        <div className="absolute top-0 left-0 -ml-32 -mt-32 h-[500px] w-[500px] rounded-full bg-[#392c7d]/5 blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 -mr-32 -mb-32 h-[500px] w-[500px] rounded-full bg-[#ff875a]/5 blur-3xl pointer-events-none"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16 !mt-[-40px]" data-aos="fade-up" data-aos-delay="100">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#392c7d]/10 text-[#392c7d] text-xs font-semibold uppercase tracking-wider mb-4">
              Impact Stories
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
              What Our Non-Profits Say
            </h2>
            <div className="w-20 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
            <p className="text-gray-600 mt-4 text-lg max-w-2xl mx-auto leading-relaxed">
              Real feedback from NGOs, trusts, and foundations who chose Section 8.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 relative overflow-hidden" data-aos="fade-up" data-aos-delay="200">
              <div className="absolute top-0 right-0 -mr-8 -mt-8 w-24 h-24 rounded-full bg-[#392c7d]/5"></div>
              <div className="flex items-center gap-2 mb-4 text-[#ff875a] text-sm font-medium">
                <FaQuoteLeft className="text-[#392c7d]/20 text-3xl" />
                <span>Client Testimonial</span>
              </div>
              <p className="text-gray-700 leading-relaxed italic mb-6">
                "We were operating as a Trust for years, but we needed more credibility to apply for government grants. Zero Corporates helped us register as a Section 8 Company seamlessly. Our donors trust us more than ever."
              </p>
              <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                <img src="https://i.pravatar.cc/150?img=43" alt="Client" className="w-12 h-12 rounded-full object-cover border-2 border-[#392c7d]/20" />
                <div>
                  <h4 className="font-bold text-gray-900">Anna bell</h4>
                  <p className="text-sm text-gray-500">Founder, GreenFuture Foundation</p>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 relative overflow-hidden" data-aos="fade-up" data-aos-delay="300">
              <div className="absolute top-0 right-0 -mr-8 -mt-8 w-24 h-24 rounded-full bg-[#392c7d]/5"></div>
              <div className="flex items-center gap-2 mb-4 text-[#ff875a] text-sm font-medium">
                <FaQuoteLeft className="text-[#392c7d]/20 text-3xl" />
                <span>Client Testimonial</span>
              </div>
              <p className="text-gray-700 leading-relaxed italic mb-6">
                "Section 8 gave us the tax exemptions we desperately needed to maximize our fundraising. The team at Zero Corporates guided us through the entire FCRA and Section 80G compliance. Highly recommended!"
              </p>
              <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                <img src="https://i.pravatar.cc/150?img=44" alt="Client" className="w-12 h-12 rounded-full object-cover border-2 border-[#392c7d]/20" />
                <div>
                  <h4 className="font-bold text-gray-900">Thaslima</h4>
                  <p className="text-sm text-gray-500">Director, EducationForAll NGO</p>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 relative overflow-hidden" data-aos="fade-up" data-aos-delay="400">
              <div className="absolute top-0 right-0 -mr-8 -mt-8 w-24 h-24 rounded-full bg-[#392c7d]/5"></div>
              <div className="flex items-center gap-2 mb-4 text-[#ff875a] text-sm font-medium">
                <FaQuoteLeft className="text-[#392c7d]/20 text-3xl" />
                <span>Client Testimonial</span>
              </div>
              <p className="text-gray-700 leading-relaxed italic mb-6">
                "Starting a charitable organization was a dream, and the team at Zero Corporates made the legal process incredibly easy. Our Section 8 Company was approved in no time!"
              </p>
              <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                <img src="https://i.pravatar.cc/150?img=47" alt="Client" className="w-12 h-12 rounded-full object-cover border-2 border-[#392c7d]/20" />
                <div>
                  <h4 className="font-bold text-gray-900">Angel Alina</h4>
                  <p className="text-sm text-gray-500">Founder, Rural Health Mission</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PopularServicesSection eyebrow="Beyond Section 8 Company" />
      <Footer />
    </>
  );
}