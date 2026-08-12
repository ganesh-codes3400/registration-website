import { useEffect } from "react";
import NavbarPage from "../NavbarPage";
import Footer from "../Footer";
import AOS from "aos";
import "aos/dist/aos.css";
import SEO from "../SEO";
import { 
  FaWhatsapp, 
  FaCheckCircle, 
  FaArrowRight, 

  FaShieldAlt, 

  // FaQuoteLeft,
  FaUserTie,
  FaChartLine
} from "react-icons/fa";
import { PopularServicesSection } from "../PresenceAndServices";
import OnePersonImageCompany from '../assets/onePersonCompanyRegistration.png'

// Replace with your actual image path
// import opcImage from "../assets/RegiHomeSection.png"; 

import OnePersonImage1 from '../assets/onePersonImage1.png'

export default function OnePersonCompany() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, offset: 100 });
  }, []);

  // OPC Specific Data
  const opcFeatures = [
    {
      id: 1,
      title: "Single Owner with Corporate Status",
      icon: <FaUserTie className="text-2xl text-[#392c7d]" />,
      benefits: [
        "100% ownership and control",
        "Corporate legal identity separate from owner",
        "No need for partners or shareholders"
      ]
    },
    {
      id: 2,
      title: "Limited Liability Protection",
      icon: <FaShieldAlt className="text-2xl text-[#392c7d]" />,
      benefits: [
        "Personal assets are protected",
        "Liability limited to the unpaid share amount",
        "Safeguards against business debts"
      ]
    },
    {
      id: 3,
      title: "Ease of Compliance",
      icon: <FaChartLine className="text-2xl text-[#392c7d]" />,
      benefits: [
        "Fewer compliance requirements than PLC",
        "Only one director required",
        "Simplified annual filings"
      ]
    }
  ];

  const comparisonData = [
    { type: "One Person Company (OPC)", owners: "1", liability: "Limited", compliance: "Medium", bestFor: "Solo entrepreneurs" },
    { type: "Private Limited Company (PLC)", owners: "2", liability: "Limited", compliance: "High", bestFor: "Startups, funding" },
    { type: "LLP", owners: "2", liability: "Limited", compliance: "Medium", bestFor: "Professional services" },
    { type: "Sole Proprietorship", owners: "1", liability: "Unlimited", compliance: "Very Low", bestFor: "Small traders" }
  ];

  const faqData = [
    { q: "What is a One Person Company (OPC)?", a: "An OPC is a company with only one member/shareholder. It combines the benefits of a sole proprietorship with the legal status of a private limited company." },
    { q: "Is it mandatory to have a nominee for OPC?", a: "Yes, every OPC must nominate a nominee who will become the owner in case of the member's death or incapacity." },
    { q: "What is the minimum capital requirement for OPC?", a: "There is no minimum capital requirement, but the authorized capital must be declared at the time of registration." },
    { q: "Can a foreign national incorporate an OPC in India?", a: "Only an Indian citizen and resident can incorporate an OPC. Foreign nationals are not eligible." },
    { q: "Can I convert my OPC into a Private Limited Company?", a: "Yes, if your turnover exceeds ₹2 crore or paid-up capital exceeds ₹50 lakh, you must convert into a Private Limited Company." }
  ];

  return (
    <>
    <SEO
  title="One Person Company Registration in India"
  description="Get One Person Company Registration in India with complete assistance for documentation, incorporation, MCA filing and statutory compliance."
  canonical="https://www.registration-s.com/one-person-company-registration"
  keywords="One Person Company Registration, OPC Registration, OPC Registration India, One Person Company India, Online OPC Registration"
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
                Solo Entrepreneur
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                One Person Company <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff875a]">
                  Registration in India
                </span>
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Introduced for single entrepreneurs who want limited liability without bringing in partners. 
                OPC offers the benefits of a corporate structure while maintaining complete ownership.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center" >
                <a 
                  href="https://wa.me/919948471711?text=I%20am%20interested%20in%20OPC%20Registration" 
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
                <img src={OnePersonImage1} alt="OPC Registration" className="w-full h-auto object-cover rounded-xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative bg-gradient-to-br from-[#faf9ff] via-white to-[#fff7f3] py-16 sm:py-20 lg:py-24 overflow-hidden">

  {/* Small decorative background */}
  <div className="absolute top-20 right-0 w-72 h-72 bg-[#392c7d]/5 rounded-full blur-3xl pointer-events-none"></div>
  <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#ff875a]/5 rounded-full blur-3xl pointer-events-none"></div>

  <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

      {/* ================= LEFT CONTENT ================= */}
      <div data-aos="fade-right">

        {/* Small heading */}
        <p className="text-sm font-semibold tracking-widest uppercase text-[#392c7d] mb-4">
          Business Registration
        </p>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-[1.1] mb-6">
          Start Your Business
          <br />

          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff875a]">
            With OPC Registration
          </span>
        </h1>

        {/* Description */}
        <p className="text-base sm:text-lg text-gray-600 leading-8 max-w-xl mb-8">
          Build your business as a legally recognized company while keeping
          complete ownership and control. Our experts help you complete your
          One Person Company registration with simple documentation and
          professional guidance.
        </p>

        {/* Simple benefits */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 mb-8">

          <div className="flex items-center gap-3">
            <span className="flex items-center justify-center w-7 h-7 rounded-full bg-[#392c7d]/10 text-[#392c7d] text-sm">
              ✓
            </span>
            <span className="text-gray-700 font-medium">
              Single Owner Control
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="flex items-center justify-center w-7 h-7 rounded-full bg-[#392c7d]/10 text-[#392c7d] text-sm">
              ✓
            </span>
            <span className="text-gray-700 font-medium">
              Limited Liability
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="flex items-center justify-center w-7 h-7 rounded-full bg-[#392c7d]/10 text-[#392c7d] text-sm">
              ✓
            </span>
            <span className="text-gray-700 font-medium">
              Professional Identity
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="flex items-center justify-center w-7 h-7 rounded-full bg-[#392c7d]/10 text-[#392c7d] text-sm">
              ✓
            </span>
            <span className="text-gray-700 font-medium">
              Expert Assistance
            </span>
          </div>

        </div>

       

      </div>


      {/* ================= RIGHT IMAGE ================= */}
      <div
        className="flex justify-center lg:justify-end"
        data-aos="fade-left"
        data-aos-delay="150"
      >

        <div className="relative w-full max-w-xl">

          {/* Image */}
          <img
            src={OnePersonImageCompany}
            alt="One Person Company Registration"
            className="w-full h-auto object-contain"
          />

        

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
              Why Choose OPC?
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
              Key Advantages of OPC Registration
            </h2>
            <div className="w-24 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-aos="fade-up" data-aos-delay="100">
            {opcFeatures.map((item) => (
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
              OPC vs Other Structures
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

{/* ================= OPC REGISTRATION HERO ================= */}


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
              Ready to Register Your OPC?
            </h2>
            <p className="mt-5 text-lg text-slate-600">
              We handle all documentation and filing so you can focus on building your business.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <a 
              href="https://wa.me/918686748383?text=I%20am%20interested%20in%20OPC%20Registration" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#392c7d] text-white rounded-xl hover:bg-[#2a1f63] transition-all duration-300 shadow-lg"
            >
              <FaWhatsapp /> Register Your OPC Now
            </a>
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS SECTION ================= */}
      {/* <section className="relative overflow-hidden py-20 md:py-28 bg-gradient-to-br from-[#f8f5ff] via-white to-[#f0edff]">
        <div className="absolute top-0 left-0 -ml-32 -mt-32 h-[500px] w-[500px] rounded-full bg-[#392c7d]/5 blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 -mr-32 -mb-32 h-[500px] w-[500px] rounded-full bg-[#ff875a]/5 blur-3xl pointer-events-none"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16 !mt-[-40px]" data-aos="fade-up" data-aos-delay="100">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#392c7d]/10 text-[#392c7d] text-xs font-semibold uppercase tracking-wider mb-4">
              Success Stories
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
              What Our Solo Entrepreneurs Say
            </h2>
            <div className="w-20 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
            <p className="text-gray-600 mt-4 text-lg max-w-2xl mx-auto leading-relaxed">
              Real feedback from founders who chose OPC to launch their solo ventures.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           
            <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 relative overflow-hidden" data-aos="fade-up" data-aos-delay="200">
              <div className="absolute top-0 right-0 -mr-8 -mt-8 w-24 h-24 rounded-full bg-[#392c7d]/5"></div>
              <div className="flex items-center gap-2 mb-4 text-[#ff875a] text-sm font-medium">
                <FaQuoteLeft className="text-[#392c7d]/20 text-3xl" />
                <span>Client Testimonial</span>
              </div>
              <p className="text-gray-700 leading-relaxed italic mb-6">
                "OPC was the perfect choice for my freelance design business. I wanted the credibility of a registered company without the hassle of partners. Zero Corporates made the whole process seamless and fast."
              </p>
              <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                <img src="https://i.pravatar.cc/150?img=26" alt="Client" className="w-12 h-12 rounded-full object-cover border-2 border-[#392c7d]/20" />
                <div>
                  <h4 className="font-bold text-gray-900">Angel Diana</h4>
                  <p className="text-sm text-gray-500">Founder, DesignStudio</p>
                </div>
              </div>
            </div>

         
            <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 relative overflow-hidden" data-aos="fade-up" data-aos-delay="300">
              <div className="absolute top-0 right-0 -mr-8 -mt-8 w-24 h-24 rounded-full bg-[#392c7d]/5"></div>
              <div className="flex items-center gap-2 mb-4 text-[#ff875a] text-sm font-medium">
                <FaQuoteLeft className="text-[#392c7d]/20 text-3xl" />
                <span>Client Testimonial</span>
              </div>
              <p className="text-gray-700 leading-relaxed italic mb-6">
                "As a solo entrepreneur, limited liability was important to me. OPC offered that protection without needing a partner. The team at Zero Corporates guided me through the paperwork effortlessly."
              </p>
              <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                <img src="https://i.pravatar.cc/150?img=23" alt="Client" className="w-12 h-12 rounded-full object-cover border-2 border-[#392c7d]/20" />
                <div>
                  <h4 className="font-bold text-gray-900">Priya Krishnan</h4>
                  <p className="text-sm text-gray-500">Freelance Consultant</p>
                </div>
              </div>
            </div>

          
            <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 relative overflow-hidden" data-aos="fade-up" data-aos-delay="400">
              <div className="absolute top-0 right-0 -mr-8 -mt-8 w-24 h-24 rounded-full bg-[#392c7d]/5"></div>
              <div className="flex items-center gap-2 mb-4 text-[#ff875a] text-sm font-medium">
                <FaQuoteLeft className="text-[#392c7d]/20 text-3xl" />
                <span>Client Testimonial</span>
              </div>
              <p className="text-gray-700 leading-relaxed italic mb-6">
                "I compared Sole Proprietorship vs OPC and decided OPC was better for liability reasons. Zero Corporates handled the MCA filings smoothly. I am now a proud OPC owner!"
              </p>
              <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                <img src="https://i.pravatar.cc/150?img=21" alt="Client" className="w-12 h-12 rounded-full object-cover border-2 border-[#392c7d]/20" />
                <div>
                  <h4 className="font-bold text-gray-900">Mooney</h4>
                  <p className="text-sm text-gray-500">E-commerce Founder</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      <PopularServicesSection eyebrow="Beyond OPC Registration" />
      <Footer />
    </>
  );
}