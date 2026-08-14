import { useEffect } from "react";
import NavbarPage from "../NavbarPage";
import Footer from "../Footer";
import AOS from "aos";
import SEO from '../SEO'
import "aos/dist/aos.css";
import { 
  FaWhatsapp, 
  
  FaArrowRight, 
  FaBriefcase,
  FaLock,
  FaRocket,
  FaMoneyBillWave
} from "react-icons/fa";
import { PopularServicesSection } from "../PresenceAndServices";

// Replace with your actual image path
import pvtLtdComReg from "../assets/optimized/pvtltdcomreg.webp";

export default function PrivateLimitedCompany() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, offset: 100 });
  }, []);

  // Core advantages of a Private Limited Company
  const coreAdvantages = [
    {
      id: 1,
      title: "Limited Liability Protection",
      icon: <FaLock className="text-2xl text-[#392c7d]" />,
      description: "Shareholders' personal assets are completely protected from business debts and legal liabilities."
    },
    {
      id: 2,
      title: "Raise Capital Easily",
      icon: <FaMoneyBillWave className="text-2xl text-[#392c7d]" />,
      description: "Attract investors, venture capitalists, and angel funding through equity shares and convertible instruments."
    },
    {
      id: 3,
      title: "Credibility & Trust",
      icon: <FaBriefcase className="text-2xl text-[#392c7d]" />,
      description: "A registered PLC instantly builds trust with clients, suppliers, banks, and potential partners."
    },
    {
      id: 4,
      title: "Perpetual Existence",
      icon: <FaRocket className="text-2xl text-[#392c7d]" />,
      description: "The company continues to exist regardless of changes in ownership, ensuring long-term business stability."
    }
  ];

  const comparisonData = [
    { type: "Private Limited (PLC)", owners: "2", liability: "Limited", registration: "Moderate", funding: "Excellent" },
    { type: "LLP", owners: "2", liability: "Limited", registration: "Easy", funding: "Moderate" },
    { type: "OPC", owners: "1", liability: "Limited", registration: "Easy", funding: "Low" },
    { type: "Sole Proprietorship", owners: "1", liability: "Unlimited", registration: "Very Easy", funding: "None" }
  ];

  const faqData = [
    { q: "What is the minimum number of directors required for a PLC?", a: "A minimum of 2 directors and 2 shareholders are required. At least one director must be an Indian resident." },
    { q: "Is GST registration mandatory for a Private Limited Company?", a: "GST is mandatory only if your annual turnover exceeds ₹20 lakhs (₹10 lakhs for special category states)." },
    { q: "Can I convert my PLC into a different business structure?", a: "Yes, you can convert your PLC into an LLP or OPC if you meet the eligibility criteria, though it involves legal procedures." },
    { q: "How long does the incorporation process take?", a: "Typically 5–10 working days if all documents are submitted correctly and no objections are raised by the Registrar." },
    { q: "Can a Private Limited Company have one shareholder?", a: "Yes, but it must have at least 2 shareholders. A single shareholder is only applicable for an OPC, not a PLC." }
  ];

  return (
    <>
    <SEO
  title="Private Limited Company Registration in India"
  description="Get Private Limited Company Registration in India with complete assistance for incorporation, documentation, MCA filing and compliance requirements."
  canonical="https://www.registration-s.com/private-limited-company-registration"
  keywords="Private Limited Company Registration, Pvt Ltd Company Registration, Private Limited Company India, Pvt Ltd Registration, Company Incorporation"
/>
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
                Top Choice for Startups
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Private Limited <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff875a]">
                  Company Registration in India
                </span>
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                A Private Limited Company offers the perfect blend of legal protection, credibility, and flexibility. 
                It is the most preferred structure for entrepreneurs who want to scale their business and attract external investment.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center" >
                <a 
                  href="https://wa.me/919948471711?text=I%20am%20interested%20in%20Private%20Limited%20Company%20Registration" 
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
                <img src={pvtLtdComReg} loading="lazy" decoding="async" alt="Private Limited Company Registration" className="w-full h-auto object-cover rounded-xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= ADVANTAGES CARDS SECTION ================= */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-14" data-aos="fade-up">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#392c7d]/10 text-[#392c7d] text-xs font-semibold uppercase tracking-wider mb-4">
              Why Founders Prefer PLCs
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
              Core Advantages of a Private Limited Company
            </h2>
            <div className="w-24 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" data-aos="fade-up" data-aos-delay="100">
            {coreAdvantages.map((item) => (
              <div key={item.id} className="bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
                <div className="w-14 h-14 rounded-xl bg-[#392c7d]/10 flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mt-2">
                  {item.description}
                </p>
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
              PLC vs Other Business Structures
            </h2>
            <div className="w-20 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white" data-aos="fade-up">
            <table className="w-full text-sm text-left">
              <thead className="bg-gradient-to-r from-[#392c7d] to-[#2a1f63] text-white">
                <tr>
                  <th className="px-6 py-4 rounded-tl-2xl">Structure</th>
                  <th className="px-6 py-4 text-center">Min. Owners</th>
                  <th className="px-6 py-4 text-center">Liability</th>
                  <th className="px-6 py-4 text-center">Registration Ease</th>
                  <th className="px-6 py-4 rounded-tr-2xl">Funding Access</th>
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
                    <td className="px-6 py-4 text-center text-gray-600">{row.registration}</td>
                    <td className="px-6 py-4 text-center text-gray-600">{row.funding}</td>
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
              Start Your Journey
            </span>
            <h2 className="mt-5 text-4xl md:text-5xl font-bold text-slate-900">
              Ready to Register Your PLC?
            </h2>
            <p className="mt-5 text-lg text-slate-600">
              Get your Private Limited Company registered quickly and securely. We handle all the paperwork so you can launch with confidence.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <a 
              href="https://wa.me/919948471711?text=I%20am%20interested%20in%20Private%20Limited%20Company%20Registration" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#392c7d] text-white rounded-xl hover:bg-[#2a1f63] transition-all duration-300 shadow-lg"
            >
              <FaWhatsapp /> Register Your PLC Now
            </a>
          </div>
        </div>
      </section>

      <PopularServicesSection eyebrow="Beyond Private Limited Company" />
      <Footer />
    </>
  );
}