import { useEffect } from "react";
import NavbarPage from "../NavbarPage";
import Footer from "../Footer";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  FaWhatsapp, FaCheckCircle, FaArrowRight, FaStar,
  FaShieldAlt, FaUsers, FaBuilding, FaBriefcase, FaHandHoldingHeart
} from "react-icons/fa";
import { PopularServicesSection } from "../PresenceAndServices";
import companyImage from '../assets/optimized/companyRegistration.webp'

import { Link } from 'react-router-dom'
import { ArrowRight } from "lucide-react";

import SEO from '../SEO'

const ViewMoreLink = ({ to }) => (
  <Link
    to={to}
    className="mt-4 inline-flex items-center gap-1 font-medium text-[#392c7d] hover:text-[#2a1f63] transition-colors no-underline group"
  >
    Learn More
    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
  </Link>
);

export default function CompanyRegistartion() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, offset: 100 });
  }, []);

  const companyTypes = [
    {
      id: 1,
      title: "Private Limited Company (PLC)",
      icon: <FaBuilding className="text-2xl text-[#392c7d]" />,
      benefits: [
        "Separate legal entity",
        "Limited liability for shareholders",
        "Easy fundraising from investors",
        "Perpetual succession"
      ],
      bestFor: "Startups, growing businesses, companies seeking funding.",
      path: "/registration/private-limited-company"
    },
    {
      id: 2,
      title: "Limited Liability Partnership (LLP)",
      icon: <FaUsers className="text-2xl text-[#392c7d]" />,
      benefits: [
        "Low compliance compared to PLC",
        "Limited liability for partners",
        "No minimum capital requirement"
      ],
      bestFor: "Professional services, small businesses, family-owned enterprises.",
      path: "/registration/llp"
    },
    {
      id: 3,
      title: "One Person Company (OPC)",
      icon: <FaShieldAlt className="text-2xl text-[#392c7d]" />,
      benefits: [
        "Single owner with corporate status",
        "Limited liability",
        "Separate legal identity"
      ],
      bestFor: "Solo entrepreneurs, small startups.",
      path: "/registration/one-person-company"
    },
    {
      id: 4,
      title: "Partnership Firm",
      icon: <FaHandHoldingHeart className="text-2xl text-[#392c7d]" />,
      benefits: [
        "Simple to form",
        "Low cost of registration",
        "Shared decision-making"
      ],
      bestFor: "Small businesses, family-owned businesses.",
      path: "/registration/partnership-firm"
    },
    {
      id: 5,
      title: "Sole Proprietorship",
      icon: <FaStar className="text-2xl text-[#392c7d]" />,
      benefits: [
        "Complete control by owner",
        "Minimal registration requirements",
        "Easy to close"
      ],
      bestFor: "Small traders, freelancers, local businesses.",
      path: "/registration/sole-proprietorship"
    },
    {
      id: 6,
      title: "Section 8 Company (Non-Profit)",
      icon: <FaBriefcase className="text-2xl text-[#392c7d]" />,
      benefits: [
        "Tax exemptions",
        "Separate legal entity",
        "Credibility for donations and grants"
      ],
      bestFor: "NGOs, charitable trusts, non-profit organizations.",
      path: "/registration/section-8-company"
    }
  ];

  const comparisonData = [
    { type: "Private Limited Company", owners: "2", liability: "Limited", compliance: "High", bestFor: "Startups, growth businesses" },
    { type: "LLP", owners: "2", liability: "Limited", compliance: "Medium", bestFor: "Professional services" },
    { type: "OPC", owners: "1", liability: "Limited", compliance: "Medium", bestFor: "Solo entrepreneurs" },
    { type: "Partnership Firm", owners: "2", liability: "Unlimited", compliance: "Low", bestFor: "Small businesses" },
    { type: "Sole Proprietorship", owners: "1", liability: "Unlimited", compliance: "Very Low", bestFor: "Small traders" },
    { type: "Section 8 Company", owners: "2", liability: "Limited", compliance: "Medium", bestFor: "Non-profits" }
  ];

  const faqData = [
    { q: "Which is the best type of company registration in India?", a: "It depends on your business size, goals, and funding needs. Private Limited Company is ideal for startups; LLP for professionals; OPC for solo entrepreneurs; and Section 8 for non-profits." },
    { q: "Can I change my business type after registration?", a: "Yes, but it involves legal procedures like conversion under the Companies Act or LLP Act, depending on your existing structure." },
    { q: "What is the minimum capital requirement?", a: "There is no fixed minimum capital for most types, but authorised capital must be declared for companies." },
    { q: "Can a foreign national start a business in India?", a: "Yes, subject to FDI rules. At least one Indian resident director is required for a Private Limited Company or OPC." },
    { q: "How long does it take to register a company?", a: "It usually takes 5–10 working days if all documents are in order." },
    { q: "Is GST registration mandatory for all companies?", a: "No, only if your turnover exceeds the threshold or if you deal in interstate or e-commerce supply." },
    { q: "Can I run my business from home?", a: "Yes, as long as you provide a valid address proof for your registered office." },
    { q: "What is DIN and DSC?", a: "DIN is Director Identification Number; DSC is Digital Signature Certificate required for online filings." },
    { q: "Do all business types have annual compliance?", a: "Yes, but compliance levels vary — Private Limited has high compliance; Proprietorship is minimal." },
    { q: "Can I register multiple businesses under one company?", a: "Yes, if your Memorandum of Association covers those business activities." },
    { q: "Which business type has lowest compliance cost?", a: "Sole Proprietorship and Partnership Firms have the lowest compliance costs." },
    { q: "Can I add more partners or directors later?", a: "Yes, most structures allow addition of partners or directors by following the prescribed procedure." },
    { q: "Is company registration possible without visiting the MCA office?", a: "Yes, the entire process is online using DSC and eForms." },
    { q: "Which structure is best for funding from investors?", a: "Private Limited Company is preferred by investors and VCs due to shareholding flexibility." },
    { q: "Can a minor be a shareholder?", a: "Yes, but a guardian will need to sign on behalf of the minor." },
    { q: "What happens if annual filings are missed?", a: "Penalties apply, and in extreme cases, the company can be struck off from the MCA records." },
    { q: "Can I close a company if it is inactive?", a: "Yes, through the MCA strike-off process or voluntary liquidation depending on the entity type." },
    { q: "Is trademark registration included in company registration?", a: "No, it’s a separate process to protect your brand name/logo." },
    { q: "Which is best for NGOs — Trust, Society, or Section 8?", a: "Section 8 Company offers better credibility and governance for NGOs." },
    { q: "Can I have both GST and Import Export Code (IEC) with my company?", a: "Yes, both can be obtained after incorporation based on your business needs." }
  ];

  return (
    <>

      <SEO
        title="Company Registration in India"
        description="Register your company in India with complete assistance for documentation, incorporation, MCA filing and compliance. Start your company registration process today."
        canonical="https://www.registration-s.com/company-registration"
        keywords="Company Registration, Company Registration India, Online Company Registration, Company Incorporation, MCA Company Registration"
      />
      <NavbarPage />

      {/* ================= HERO / BANNER SECTION ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#f8f5ff] via-white to-[#fff5f0] py-16 md:py-18">
        <div className="absolute top-0 right-0 -mr-10 -mt-20 h-96 w-96 rounded-full bg-[#392c7d]/5 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-72 w-72 rounded-full bg-[#ff875a]/5 blur-3xl"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Text Content */}
            <div data-aos="fade-right">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#392c7d]/10 text-[#392c7d] text-xs font-semibold uppercase tracking-wider mb-4">
                Business Setup
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Types of <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff875a]">
                  Company Registration in India
                </span>
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                In India, there are several ways to register a business entity, each with its own legal structure,
                compliance requirements, and benefits. Choosing the right type of registration depends on your
                business goals, number of owners, capital, and taxation preferences.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center" >
                <a
                  href="https://wa.me/919948471711?text=I%20am%20interested%20in%20Company%20Registration"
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
                <img src={companyImage} loading="lazy"
                  decoding="async" alt="Company Registration" className="w-full h-auto object-cover rounded-xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= COMPANY TYPES CARDS SECTION ================= */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-14" data-aos="fade-up">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
              Choose Your Business Structure
            </h2>
            <div className="w-24 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-aos="fade-up" data-aos-delay="100">
            {companyTypes.map((item) => (
              <div key={item.id} className="bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
                <div className="w-14 h-14 rounded-xl bg-[#392c7d]/10 flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-sm text-gray-600 mb-4 flex-grow">
                  {item.bestFor}
                </p>
                <div className="border-t border-gray-100 pt-4 mt-2">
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
                <ViewMoreLink to={item.path} />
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
              Comparison Table
            </h2>
            <div className="w-20 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white" data-aos="fade-up">
            <table className="w-full text-sm text-left">
              <thead className="bg-gradient-to-r from-[#392c7d] to-[#2a1f63] text-white">
                <tr>
                  <th className="px-6 py-4 rounded-tl-2xl">Type</th>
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
        {/* Background Blur */}
        <div className="absolute -top-24 -left-24 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-orange-100 rounded-full blur-3xl opacity-50"></div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          {/* Heading */}
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-semibold text-sm">
              Our Services
            </span>

            <h2 className="mt-5 text-4xl md:text-5xl font-bold text-slate-900">
              Business Registration Services
            </h2>

            <p className="mt-5 text-lg text-slate-600">
              Register your business with confidence. We provide fast, reliable,
              and affordable registration services across India.
            </p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">

            {/* Card 1 */}
            <div className="group rounded-3xl bg-gradient-to-br from-blue-50 to-white border border-blue-100 p-7 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center justify-center text-white text-3xl shadow-lg group-hover:scale-110 transition duration-500">
                🏢
              </div>

              <h3 className="mt-6 text-xl font-semibold text-slate-900">
                Private Limited Company Registration
              </h3>

              <p className="mt-3 text-slate-600 text-sm leading-7">
                Start your business with a Private Limited Company registration,
                supported by expert documentation, MCA filing, and complete
                incorporation assistance.
              </p>

              <Link
                to="/registration/private-limited-company"
                className="mt-6 font-semibold text-orange-600 group-hover:translate-x-2 transition-all inline-block cursor-pointer no-underline"
              >
                Learn More →
              </Link>
            </div>

            {/* Card 2 */}
            <div className="group rounded-3xl bg-gradient-to-br from-orange-50 to-white border border-orange-100 p-7 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 flex items-center justify-center text-white text-3xl shadow-lg group-hover:scale-110 transition duration-500">
                🧾
              </div>

              <h3 className="mt-6 text-xl font-semibold text-slate-900">
                GST Registration
              </h3>

              <p className="mt-3 text-slate-600 text-sm leading-7">
                Get your GST registration completed quickly and stay compliant with
                tax regulations. Simplify your business operations with proper GST
                documentation and expert registration support.
              </p>

              <Link
                to="/registration/gst"
                className="mt-6 font-semibold text-orange-600 group-hover:translate-x-2 transition-all inline-block cursor-pointer no-underline"
              >
                Learn More →
              </Link>
            </div>

            {/* Card 3 */}
            <div className="group rounded-3xl bg-gradient-to-br from-green-50 to-white border border-green-100 p-7 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-green-600 to-emerald-500 flex items-center justify-center text-white text-3xl shadow-lg group-hover:scale-110 transition duration-500">
                🌍
              </div>

              <h3 className="mt-6 text-xl font-semibold text-slate-900">
                IEC Registration
              </h3>

              <p className="mt-3 text-slate-600 text-sm leading-7">
                Obtain your Import Export Code and expand your business to
                international markets. Get expert assistance with documentation,
                application filing, and a smooth IEC registration process.
              </p>

              <Link
                to="/registration/iec"
                className="mt-6 font-semibold text-orange-600 group-hover:translate-x-2 transition-all inline-block cursor-pointer no-underline"
              >
                Learn More →
              </Link>
            </div>

            {/* Card 4 */}
            <div className="group rounded-3xl bg-gradient-to-br from-purple-50 to-white border border-purple-100 p-7 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-500 flex items-center justify-center text-white text-3xl shadow-lg group-hover:scale-110 transition duration-500">
                🛡️
              </div>

              <h3 className="mt-6 text-xl font-semibold text-slate-900">
                Trademark Registration
              </h3>

              <p className="mt-3 text-slate-600 text-sm leading-7">
                Secure your brand identity by registering your trademark with expert
                legal support. Get assistance with trademark search, application filing,
                documentation, and the registration process.
              </p>

              <Link
                to="/registration/trademark"
                className="mt-6 font-semibold text-orange-600 group-hover:translate-x-2 transition-all inline-block cursor-pointer no-underline"
              >
                Learn More →
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* ================= COMPANY REGISTRATION TYPES ================= */}
      <section className="relative overflow-hidden py-16 md:py-24 bg-gradient-to-br from-[#faf9ff] via-white to-[#fff7f3]">

        {/* Soft background decoration */}
        <div className="absolute -top-32 -left-32 w-72 h-72 rounded-full bg-[#392c7d]/5 blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-32 -right-32 w-72 h-72 rounded-full bg-[#ff875a]/5 blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* ================= HEADER ================= */}
          <div
            className="text-center max-w-3xl mx-auto mb-12 md:mb-16"
            data-aos="fade-up"
          >
            <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#392c7d] mb-4">
              <span className="w-8 h-px bg-[#ff875a]"></span>
              Company Registration
              <span className="w-8 h-px bg-[#ff875a]"></span>
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              Choose the Right
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff875a]">
                Business Structure
              </span>
            </h2>

            <p className="mt-5 text-gray-600 text-base sm:text-lg leading-relaxed max-w-4xl mx-auto">
              Every business has different goals. We help you select and register
              the right business structure based on your ownership, investment,
              compliance needs, and future growth plans.
            </p>
          </div>


          {/* ================= SERVICE LIST ================= */}
          <div
            className="max-w-4xl mx-auto"
            data-aos="fade-up"
            data-aos-delay="150"
          >

            {/* Service Item */}
            <div className="group border-b border-gray-200 py-6 sm:py-7 transition-all duration-300 hover:px-3">
              <div className="flex items-center justify-between gap-4">

                <div className="flex items-center gap-4">
                  <span className="flex-shrink-0 w-10 h-10 rounded-full bg-[#392c7d]/10 text-[#392c7d] flex items-center justify-center font-bold text-sm group-hover:bg-[#392c7d] group-hover:text-white transition-all duration-300">
                    01
                  </span>

                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-gray-900 group-hover:text-[#392c7d] transition-colors duration-300">
                      Private Limited Company
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                      Ideal for startups, growing businesses and companies planning to raise investment.
                    </p>
                  </div>
                </div>

                <span className="hidden sm:block text-[#392c7d] text-xl transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>

              </div>
            </div>


            {/* Service Item */}
            <div className="group border-b border-gray-200 py-6 sm:py-7 transition-all duration-300 hover:px-3">
              <div className="flex items-center justify-between gap-4">

                <div className="flex items-center gap-4">
                  <span className="flex-shrink-0 w-10 h-10 rounded-full bg-[#ff875a]/10 text-[#ff875a] flex items-center justify-center font-bold text-sm group-hover:bg-[#ff875a] group-hover:text-white transition-all duration-300">
                    02
                  </span>

                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-gray-900 group-hover:text-[#ff875a] transition-colors duration-300">
                      LLP Registration
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                      A flexible structure for professionals, partners and service-based businesses.
                    </p>
                  </div>
                </div>

                <span className="hidden sm:block text-[#ff875a] text-xl transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>

              </div>
            </div>


            {/* Service Item */}
            <div className="group border-b border-gray-200 py-6 sm:py-7 transition-all duration-300 hover:px-3">
              <div className="flex items-center justify-between gap-4">

                <div className="flex items-center gap-4">
                  <span className="flex-shrink-0 w-10 h-10 rounded-full bg-[#392c7d]/10 text-[#392c7d] flex items-center justify-center font-bold text-sm group-hover:bg-[#392c7d] group-hover:text-white transition-all duration-300">
                    03
                  </span>

                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-gray-900 group-hover:text-[#392c7d] transition-colors duration-300">
                      One Person Company
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                      Designed for solo entrepreneurs who want complete ownership with a corporate identity.
                    </p>
                  </div>
                </div>

                <span className="hidden sm:block text-[#392c7d] text-xl transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>

              </div>
            </div>


            {/* Service Item */}
            <div className="group border-b border-gray-200 py-6 sm:py-7 transition-all duration-300 hover:px-3">
              <div className="flex items-center justify-between gap-4">

                <div className="flex items-center gap-4">
                  <span className="flex-shrink-0 w-10 h-10 rounded-full bg-[#ff875a]/10 text-[#ff875a] flex items-center justify-center font-bold text-sm group-hover:bg-[#ff875a] group-hover:text-white transition-all duration-300">
                    04
                  </span>

                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-gray-900 group-hover:text-[#ff875a] transition-colors duration-300">
                      Partnership Firm
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                      Suitable for businesses operated by two or more partners sharing responsibilities.
                    </p>
                  </div>
                </div>

                <span className="hidden sm:block text-[#ff875a] text-xl transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>

              </div>
            </div>


            {/* Service Item */}
            <div className="group border-b border-gray-200 py-6 sm:py-7 transition-all duration-300 hover:px-3">
              <div className="flex items-center justify-between gap-4">

                <div className="flex items-center gap-4">
                  <span className="flex-shrink-0 w-10 h-10 rounded-full bg-[#392c7d]/10 text-[#392c7d] flex items-center justify-center font-bold text-sm group-hover:bg-[#392c7d] group-hover:text-white transition-all duration-300">
                    05
                  </span>

                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-gray-900 group-hover:text-[#392c7d] transition-colors duration-300">
                      Sole Proprietorship
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                      A simple business structure for individuals starting small businesses and local ventures.
                    </p>
                  </div>
                </div>

                <span className="hidden sm:block text-[#392c7d] text-xl transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>

              </div>
            </div>

          </div>


          {/* ================= BOTTOM MESSAGE ================= */}
          <div
            className="text-center mt-6 md:mt-14"
            data-aos="fade-up"
            data-aos-delay="250"
          >
            <p className="text-gray-600 mb-2 text-sm sm:text-base">
              Not sure which structure is right for your business?
              <span className="font-semibold text-gray-900">
                {" "}Talk to our registration experts.
              </span>
            </p>

            <a
              href="https://wa.me/919948471711?text=I%20need%20help%20choosing%20a%20business%20structure"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 !mt-4
        py-3.5 rounded-full bg-[#392c7d] text-white font-semibold shadow-lg 
        shadow-[#392c7d]/20 hover:bg-[#2d2265] hover:-translate-y-1 transition-all duration-300"
            >
              <FaWhatsapp className="text-lg" />
              Talk to an Expert
            </a>
          </div>

        </div>
      </section>
      {/* <PresenceSection
               serviceName="Company Registration"
               basePath="/registration/private-limited-company"
             /> */}
      <PopularServicesSection eyebrow="Beyond Private Limited Company" />
      <Footer />
    </>
  );
}