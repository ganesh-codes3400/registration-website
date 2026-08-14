import { useEffect } from "react";
import NavbarPage from "../NavbarPage";
import Footer from "../Footer";
import AOS from "aos";
import "aos/dist/aos.css";
import { 
  FaWhatsapp, 
  FaCheckCircle, 
  FaArrowRight, 
  FaRocket, 
  FaLightbulb, 
  FaChartLine, 
  FaFileAlt, 
  FaHandHoldingHeart,
  FaGift,
  FaUsers,
  FaShieldAlt,
  
} from "react-icons/fa";
import {  PopularServicesSection } from "../PresenceAndServices";
import SEO from '../SEO'
// Replace with your actual image path
import startupImage from "../assets/optimized/DPIITStartup.webp"; 

export default function DPIITStartup() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, offset: 100 });
  }, []);

  // Data for "What We Cover" (Expertise) Cards
  const services = [
    { icon: <FaRocket />, title: "Startup Eligibility Check", desc: "We first confirm if your business meets DPIIT's eligibility requirements before you apply." },
    { icon: <FaFileAlt />, title: "Document Preparation", desc: "We assist you in gathering and formatting all essential documents for a flawless application." },
    { icon: <FaLightbulb />, title: "Application Filing", desc: "Our experts handle the complete online application submission on the Startup India portal." },
    { icon: <FaChartLine />, title: "Post-Approval Support", desc: "Guidance on how to use your DPIIT recognition for tax benefits and funding access." }
  ];

  // Eligibility Data
  const eligibility = [
    "Must be a Private Limited Company, LLP, or Registered Partnership Firm",
    "Business must be less than 10 years old from the date of incorporation",
    "Annual turnover should not exceed ₹100 crore in any financial year",
    "Should be working towards innovation, development, or improvement of products/services",
    "Entity should not have been formed by splitting up or reconstructing an existing business"
  ];

  // Benefits Data
  const benefits = [
    { icon: <FaGift />, title: "Tax Benefits", desc: "3 years income tax exemption under Section 80-IAC" },
    { icon: <FaShieldAlt />, title: "Self-Certification", desc: "Compliance under 6 labor laws and 3 environmental laws" },
    { icon: <FaHandHoldingHeart />, title: "Funding Support", desc: "Eligibility for Fund of Funds & Startup India Seed Fund Scheme" },
    { icon: <FaChartLine />, title: "Fast-Track IPR Filing", desc: "Up to 80% rebate in patent filing fees" },
    { icon: <FaUsers />, title: "Government Tender Access", desc: "Exemption from prior experience or turnover criteria" },
    { icon: <FaRocket />, title: "Networking Opportunities", desc: "Participation in Startup India events, bootcamps, and investor meets" }
  ];

  // Documents Data
  const documents = [
    { doc: "Certificate of Incorporation", desc: "Issued by MCA or Registration Certificate for Partnership" },
    { doc: "Details of Directors/Partners", desc: "Name, contact details, and ID proof (PAN, Aadhaar)" },
    { doc: "Business Plan", desc: "Outlining product/service, target market, and revenue model" },
    { doc: "Proof of Concept", desc: "Pitch deck, website link, product demo, or patents filed" },
    { doc: "Company PAN Card", desc: "Mandatory for registration" },
    { doc: "Website or Social Media Links", desc: "For verification of business activity" },
    { doc: "Trademark or Patent Details", desc: "If applicable" }
  ];

  // FAQs Data
  const faqs = [
    { q: "Is DPIIT registration mandatory for startups?", a: "No, it is optional, but highly recommended for availing government benefits and exemptions. Our service helps you obtain it quickly and hassle-free." },
    { q: "How long does the recognition process take?", a: "Generally, it takes 7–10 working days after submission of complete documents. We ensure faster and smoother processing." },
    { q: "Can an existing company apply for DPIIT recognition?", a: "Yes, if it meets the eligibility criteria (less than 10 years old, turnover under ₹100 crore). We handle the full process on your behalf." },
    { q: "Is there any registration fee?", a: "No, DPIIT Startup India registration is completely free of cost. You only pay our professional service fee." },
    { q: "Can foreign companies register under DPIIT?", a: "Only entities incorporated in India are eligible for DPIIT recognition. We assist only Indian registered entities." }
  ];

  return (
    <>
      <SEO
  title="DPIIT Startup Registration in India"
  description="Get DPIIT Startup Registration in India with assistance for startup recognition, documentation, application filing and government benefits."
  canonical="https://www.registration-s.com/dpiit-startup-registration"
  keywords="DPIIT Startup Registration, DPIIT Recognition, Startup India Registration, Startup Recognition, DPIIT Certificate"
/>
      <NavbarPage />
      
      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#f0f4ff] via-white to-[#fff5f0] py-12 md:py-18">
        <div className="absolute top-0 right-0 -mr-10 -mt-20 h-96 w-96 rounded-full bg-[#392c7d]/5 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-72 w-72 rounded-full bg-[#ff875a]/5 blur-3xl"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Text Content */}
            <div data-aos="fade-right">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#392c7d]/10 text-[#392c7d] text-xs font-semibold uppercase tracking-wider mb-4">
                Startup India Initiative
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                DPIIT Startup India <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff875a]">
                  Registration Services
                </span>
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                We provide DPIIT Startup India Registration Services to help startups get official recognition 
                from the Department for Promotion of Industry and Internal Trade (DPIIT). Our experts guide 
                you through the complete process, ensuring you unlock multiple benefits such as tax exemptions, 
                funding opportunities, and easier compliance.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center" >
                <a 
                  href="https://wa.me/919948471711?text=I%20am%20interested%20in%20DPIIT%20Startup%20Registration" 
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
                <img src={startupImage} loading="lazy" decoding="async" alt="DPIIT Startup Registration" className="w-full h-auto object-cover rounded-xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= WHAT WE COVER SECTION ================= */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="text-center mb-14" data-aos="fade-up">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
              What We Cover
            </h2>
            <div className="w-24 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" data-aos="fade-up" data-aos-delay="100">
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

      {/* ================= ELIGIBILITY CRITERIA ================= */}
      <section className="py-16 md:py-20 bg-[#f8fafc]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="text-center mb-10" data-aos="fade-up">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
              Eligibility Criteria
            </h2>
            <div className="w-20 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
          </div>

          <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-gray-100" data-aos="fade-up">
            <ul className="space-y-3">
              {eligibility.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <FaCheckCircle className="text-[#392c7d] mt-1 shrink-0 text-lg" />
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ================= BENEFITS SECTION ================= */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="text-center mb-10" data-aos="fade-up">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
              Benefits of DPIIT Recognition
            </h2>
            <div className="w-20 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-aos="fade-up" data-aos-delay="100">
            {benefits.map((item, index) => (
              <div key={index} className="bg-[#f8fafc] p-6 rounded-2xl border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#392c7d]/10 flex items-center justify-center text-xl text-[#392c7d] shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{item.title}</h4>
                    <p className="text-gray-600 text-sm mt-1">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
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

      {/* ================= WHY CHOOSE OUR DPIIT REGISTRATION ================= */}
<section className="py-20 bg-gradient-to-b from-white via-slate-50 to-white">
  <div className="container mx-auto px-4 lg:px-8">

    {/* Heading */}
    <div className="max-w-3xl mx-auto text-center mb-14">
      <span className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-[#392c7d] font-semibold text-sm">
        🚀 Startup India Registration
      </span>

      <h2 className="mt-5 text-4xl font-bold text-gray-900">
        Why Choose Our DPIIT Registration Service?
      </h2>

      <p className="mt-5 text-gray-600 text-lg leading-8">
        We simplify the complete DPIIT Startup India Registration process so
        you can focus on building your business while our experts handle the
        documentation, filing, and compliance.
      </p>
    </div>

    {/* Cards */}
    <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">

      {/* Card 1 */}
      <div className="group rounded-3xl bg-white border border-slate-200 p-8 shadow-sm transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 flex items-center justify-center text-white text-3xl group-hover:scale-110 transition-all duration-500">
          📄
        </div>

        <h3 className="mt-6 text-xl font-semibold text-gray-900">
          Documentation
        </h3>

        <p className="mt-3 text-gray-600 leading-7">
          Complete assistance with preparing business plans, proof of concept,
          and registration documents.
        </p>
      </div>

      {/* Card 2 */}
      <div className="group rounded-3xl bg-white border border-slate-200 p-8 shadow-sm transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 flex items-center justify-center text-white text-3xl group-hover:scale-110 transition-all duration-500">
          ⚡
        </div>

        <h3 className="mt-6 text-xl font-semibold text-gray-900">
          Fast Processing
        </h3>

        <p className="mt-3 text-gray-600 leading-7">
          Quick online application filing with regular updates until your
          startup receives DPIIT recognition.
        </p>
      </div>

      {/* Card 3 */}
      <div className="group rounded-3xl bg-white border border-slate-200 p-8 shadow-sm transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-green-500 to-emerald-600 flex items-center justify-center text-white text-3xl group-hover:scale-110 transition-all duration-500">
          💰
        </div>

        <h3 className="mt-6 text-xl font-semibold text-gray-900">
          Startup Benefits
        </h3>

        <p className="mt-3 text-gray-600 leading-7">
          Access tax exemptions, funding support, government schemes, and
          Startup India incentives.
        </p>
      </div>

      {/* Card 4 */}
      <div className="group rounded-3xl bg-white border border-slate-200 p-8 shadow-sm transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 flex items-center justify-center text-white text-3xl group-hover:scale-110 transition-all duration-500">
          🤝
        </div>

        <h3 className="mt-6 text-xl font-semibold text-gray-900">
          Expert Guidance
        </h3>

        <p className="mt-3 text-gray-600 leading-7">
          Dedicated professionals guide you through eligibility, filing, and
          every step of the registration process.
        </p>
      </div>

    </div>

    {/* Bottom CTA */}
    <div className="mt-16 rounded-3xl bg-gradient-to-r from-[#392c7d] via-[#5142a6] to-[#ff875a] p-10 text-center text-white shadow-xl">

      <h3 className="text-3xl font-bold">
        Ready to Register Your Startup?
      </h3>

      <p className="mt-4 max-w-4xl mx-auto text-white/90 leading-8">
        Unlock Startup India benefits including tax exemptions, easier
        compliance, government funding opportunities, and investor
        recognition with our hassle-free DPIIT Registration service.
      </p>

      <a
        href="https://wa.me/918686748383?text=I%20am%20interested%20in%20DPIIT%20Startup%20Registration"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-3 mt-8 px-8 py-4 bg-white text-[#392c7d] font-semibold rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
      >
        <FaWhatsapp className="text-2xl text-green-500" />
        Chat on WhatsApp
      </a>

    </div>

  </div>
</section>


    
      <PopularServicesSection eyebrow="Beyond FSSAI" />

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
        Startup Stories
      </span>
      <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
        Recognized by DPIIT
      </h2>
      <div className="w-24 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
      <p className="text-gray-600 mt-4 text-lg">
        Hear from founders who got their startups officially recognized under the Startup India initiative with our help.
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
            "Getting our DPIIT recognition was crucial for us to claim tax benefits under Section 80-IAC. Zero Corporates handled the entire application process flawlessly. Within 8 working days, we were officially a recognized startup!"
          </p>
          
          <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
            <img 
              src="https://i.pravatar.cc/150?img=12" 
              alt="Client" 
              className="w-12 h-12 rounded-full object-cover border-2 border-[#392c7d]/20 group-hover:border-[#392c7d] transition-colors duration-300" 
            />
            <div>
              <h4 className="font-bold text-gray-900 text-sm">Rahul Mehta</h4>
              <p className="text-xs text-gray-500">Founder, TechFlow Solutions</p>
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
            "We applied for the Startup India Seed Fund Scheme, but we needed DPIIT recognition first. Their team was incredibly knowledgeable about the documentation and fast-tracked our application. Highly recommended!"
          </p>
          
          <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
            <img 
              src="https://i.pravatar.cc/150?img=17" 
              alt="Client" 
              className="w-12 h-12 rounded-full object-cover border-2 border-[#392c7d]/20 group-hover:border-[#392c7d] transition-colors duration-300" 
            />
            <div>
              <h4 className="font-bold text-gray-900 text-sm">Regie Belsolla</h4>
              <p className="text-xs text-gray-500">Co-founder, GreenCart</p>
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
            "As a SaaS startup, the 80% rebate on patent filing fees was a huge motivator for us. Zero Corporates not only got us DPIIT recognized but also helped us understand the IPR benefits. Truly a game-changer!"
          </p>
          
          <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
            <img 
              src="https://i.pravatar.cc/150?img=21" 
              alt="Client" 
              className="w-12 h-12 rounded-full object-cover border-2 border-[#392c7d]/20 group-hover:border-[#392c7d] transition-colors duration-300" 
            />
            <div>
              <h4 className="font-bold text-gray-900 text-sm">Nancy</h4>
              <p className="text-xs text-gray-500">Founder, Cloudlytics</p>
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