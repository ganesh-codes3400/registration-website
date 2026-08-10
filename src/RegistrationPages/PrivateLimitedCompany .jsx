import { useEffect } from "react";
import NavbarPage from "../NavbarPage";
import Footer from "../Footer";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaWhatsapp, FaCheckCircle, FaArrowRight, FaStar, FaShieldAlt, FaUsers, FaBuilding, FaBriefcase, FaHandHoldingHeart, FaQuoteLeft } from "react-icons/fa";
import { PopularServicesSection } from "../PresenceAndServices";
// Replace with your actual image path
import companyImage from "../assets/RegiHomeSection.png"; 
import {Link} from 'react-router-dom'
import { ArrowRight } from "lucide-react";
// Helper component for the "View More" internal link


const ViewMoreLink = ({ to }) => (
  <Link 
    to={to}
    className="mt-4 inline-flex items-center gap-1 font-medium text-[#392c7d] hover:text-[#2a1f63] transition-colors no-underline group"
  >
    Learn More 
    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
  </Link>
);

export default function PrivateLimitedCompany() {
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
                  href="https://wa.me/918686748383?text=I%20am%20interested%20in%20Company%20Registration" 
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
                <img src={companyImage} alt="Company Registration" className="w-full h-auto object-cover rounded-xl" />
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
          Company Registration
        </h3>

        <p className="mt-3 text-slate-600 text-sm leading-7">
          Register your Private Limited, LLP, OPC or Partnership firm with
          complete legal assistance.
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
          tax regulations.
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
          international markets.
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
          legal support.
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
      {/* ================= COMPANY REGISTRATION & TESTIMONIALS SECTION ================= */}
<section className="relative overflow-hidden py-20 md:py-28 bg-gradient-to-br from-[#f8f5ff] via-white to-[#f0edff]">
  
  {/* Background Decorations */}
  <div className="absolute top-0 left-0 -ml-32 -mt-32 h-[500px] w-[500px] rounded-full bg-[#392c7d]/5 blur-3xl pointer-events-none"></div>
  <div className="absolute bottom-0 right-0 -mr-32 -mb-32 h-[500px] w-[500px] rounded-full bg-[#ff875a]/5 blur-3xl pointer-events-none"></div>

  <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
    
    {/* Section Header */}
    <div 
      className="text-center max-w-3xl mx-auto mb-16 !mt-[-40px]"
      data-aos="fade-up"
      data-aos-delay="100"
    >
      <span className="inline-block px-4 py-1.5 rounded-full bg-[#392c7d]/10 text-[#392c7d] text-xs font-semibold uppercase tracking-wider mb-4">
        Start Your Journey
      </span>
      <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
        Types of Company Registration
      </h2>
      <div className="w-20 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
      <p className="text-gray-600 mt-4 text-lg max-w-xl mx-auto leading-relaxed !ml-[90px]">
        Choosing the right structure is the first step to success. Here’s how we help founders, professionals, and entrepreneurs make the right choice.
      </p>
    </div>

    {/* Main Content Layout */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
      
      {/* ===== LEFT COLUMN: HIGHLIGHT CARDS ===== */}
      <div className="space-y-6" data-aos="fade-right" data-aos-delay="200">
        
        <div className="grid grid-cols-2 gap-4">
          {/* Card 1: Startup */}
          <div className="bg-white p-5 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="w-10 h-10 rounded-full bg-[#392c7d]/10 flex items-center justify-center text-[#392c7d] mb-3">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </div>
            <h4 className="font-bold text-gray-900 text-sm">Private Limited</h4>
            <p className="text-xs text-gray-500 mt-1">Startups & Fundraising</p>
            <span className="inline-block mt-2 text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Best for VC Funding</span>
          </div>

          {/* Card 2: Professional */}
          <div className="bg-white p-5 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="w-10 h-10 rounded-full bg-[#ff875a]/10 flex items-center justify-center text-[#ff875a] mb-3">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
            </div>
            <h4 className="font-bold text-gray-900 text-sm">LLP</h4>
            <p className="text-xs text-gray-500 mt-1">Professionals & Services</p>
            <span className="inline-block mt-2 text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">Low Compliance</span>
          </div>

          {/* Card 3: Solopreneur */}
          <div className="bg-white p-5 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 mb-3">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
            </div>
            <h4 className="font-bold text-gray-900 text-sm">OPC</h4>
            <p className="text-xs text-gray-500 mt-1">Solo Entrepreneurs</p>
            <span className="inline-block mt-2 text-[10px] bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">Single Owner</span>
          </div>

          {/* Card 4: Small Business */}
          <div className="bg-white p-5 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 mb-3">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
            </div>
            <h4 className="font-bold text-gray-900 text-sm">Partnership</h4>
            <p className="text-xs text-gray-500 mt-1">Small & Family Biz</p>
            <span className="inline-block mt-2 text-[10px] bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full">Lowest Cost</span>
          </div>
        </div>

        {/* Quick Comparison Note */}
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
          <div className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-full bg-[#392c7d]/10 flex items-center justify-center text-[#392c7d] flex-shrink-0">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 text-sm">Need help choosing?</h4>
              <p className="text-gray-500 text-xs">We guide you based on your capital, team size, and long-term goals.</p>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <a 
          href="https://wa.me/918686748383?text=I%20am%20interested%20in%20Company%20Registration" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="inline-flex items-center justify-center gap-2 w-full py-4 bg-[#392c7d] text-white rounded-xl hover:bg-[#2a1f63] transition-all duration-300 shadow-lg shadow-[#392c7d]/30"
        >
          <FaWhatsapp className="text-lg" /> Chat with an Expert
        </a>

      </div>

      {/* ===== RIGHT COLUMN: TESTIMONIAL CARDS ===== */}
      <div className="space-y-6" data-aos="fade-left" data-aos-delay="300">
        
        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-xl border border-gray-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-8 -mt-8 w-24 h-24 rounded-full bg-[#392c7d]/5"></div>
          
          <div className="flex items-center gap-2 mb-4 text-[#ff875a] text-sm font-medium">
            <FaQuoteLeft className="text-[#392c7d]/20 text-3xl" />
            <span>Client Testimonial</span>
          </div>

          <p className="text-gray-700 leading-relaxed italic mb-6">
            "Choosing the right business structure was confusing for us. The team at Zero Corporates sat down with us and explained the pros and cons of PLC vs LLP. We ended up registering our startup as a Private Limited Company, which was perfect for our future fundraising goals."
          </p>
          
          <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
            <img src="https://i.pravatar.cc/150?img=12" alt="Client" className="w-12 h-12 rounded-full object-cover border-2 border-[#392c7d]/20" />
            <div>
              <h4 className="font-bold text-gray-900">Sneha Patel</h4>
              <p className="text-sm text-gray-500">Co-Founder, UrbanCart</p>
            </div>
          </div>
        </div>

        {/* Second Testimonial (Smaller, secondary) */}
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 relative overflow-hidden">
          <div className="flex gap-3 items-start">
            <div className="flex-shrink-0">
              <img src="https://i.pravatar.cc/150?img=59" alt="Client" className="w-10 h-10 rounded-full object-cover border border-gray-200" />
            </div>
            <div>
              <p className="text-sm text-gray-600 italic">
                "I registered my LLP in just 5 days. They handled all the MCA filings. Super happy with the transparency."
              </p>
              <div className="mt-2 flex justify-between items-center">
                <h4 className="text-xs font-bold text-gray-800">Rohit Sharma</h4>
                <span className="text-[10px] text-gray-400">Architect Studio</span>
              </div>
            </div>
          </div>
        </div>

        {/* Third Testimonial (Smaller, secondary) */}
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 relative overflow-hidden">
          <div className="flex gap-3 items-start">
            <div className="flex-shrink-0">
              <img src="https://i.pravatar.cc/150?img=2" alt="Client" className="w-10 h-10 rounded-full object-cover border border-gray-200" />
            </div>
            <div>
              <p className="text-sm text-gray-600 italic">
                "As a solo freelancer, OPC was the best choice for me. Zero Corporates made the whole process feel effortless."
              </p>
              <div className="mt-2 flex justify-between items-center">
                <h4 className="text-xs font-bold text-gray-800">Ananya Krishnan</h4>
                <span className="text-[10px] text-gray-400">Freelance Designer</span>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  </div>
</section>
         {/* <PresenceSection
               serviceName="Company Registration"
               basePath="/registration/private-limited-company"
             /> */}
            <PopularServicesSection eyebrow="Beyond Private Limited Company"/>
      <Footer />
    </>
  );
}