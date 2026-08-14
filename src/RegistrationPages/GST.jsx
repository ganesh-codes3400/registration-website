import  { useEffect } from "react";
import NavbarPage from "../NavbarPage";
import Footer from "../Footer";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaWhatsapp, FaCheckCircle, FaArrowRight } from "react-icons/fa";
import {
  ArrowRight,
  // Star,
 
} from "lucide-react";

// Replace with your actual image path
import gstImage from "../assets/optimized/gst.webp"
import gstImageRegistration from "../assets/optimized/gst-registration.webp"
import SEO from "../SEO";

function Eyebrow({ children }) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] uppercase text-[#B76E1B]">
      <span className="h-px w-6 bg-[#D98E2B]" />
      {children}
    </span>
  );
}

function Chip({ label, href }) {
  return (
    <a
      href={href}
      className="group inline-flex items-center gap-1.5 rounded-full border border-[#DADFE8] bg-white px-4 py-2 text-sm text-[#2C3346] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D98E2B] hover:bg-[#FFF7EA] hover:shadow-[0_6px_16px_-8px_rgba(217,142,43,0.55)]"
    >
      {label}
      <ArrowRight className="h-3.5 w-3.5 -translate-x-1 text-[#D98E2B] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
    </a>
  );
}

const SERVICES = [
  { label: "Private Limited Company Registration", path: "/registration/private-limited-company" },
  { label: "LLP Registration", path: "/registration/llp" },
  { label: "One Person Company Registration", path: "/registration/one-person-company" },
  { label: "Partnership Firm Registration", path: "/registration/partnership-firm" },
  { label: "Sole Proprietorship Registration", path: "/registration/sole-proprietorship" },
  { label: "GST Registration", path: "/registration/gst" },
  { label: "MSME Registration", path: "/registration/msme" },
  { label: "FSSAI Registration", path: "/registration/fssai" },
  { label: "Trademark Registration", path: "/registration/trademark" },
  { label: "IEC Registration", path: "/registration/iec" },
  { label: "DPIIT Startup India Registration", path: "/registration/dpiit-startup" },
  { label: "Shop Establishment Registration", path: "/registration/shop-establishment" },
  { label: "Trade License Registration", path: "/registration/trade-license" },
];


export default function GST() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, offset: 100 });
  }, []);

//   const TESTIMONIALS = [
//   { name: "Rajeshwari Nair", text: "Quick turnaround time and clear communication throughout the LLP registration process." },
//   { name: "Meera Joshi", text: "Great experience with GST filing — everything managed on time with reminders and updates." },
//   { name: "Arjun Patel", text: "Trademark registration went smoothly. The team kept us updated at every step." },
//   { name: "Deepika Arora", text: "Registration was easy with their guidance. I appreciated the regular updates." },
//   { name: "Tina Paul", text: "Food license renewal was completed quickly by an always responsive, polite team." },
//   { name: "Aishwarya Pillai", text: "They made our FSSAI and trade license process completely stress-free." },
// ]



  

  return (
    <>

    <SEO
        title="GST Registration in India"
        description="Get GST Registration in India with complete assistance for documentation, application filing and compliance. Start your GST registration process today."
        canonical="https://www.registration-s.com/gst-registration"
        keywords="GST Registration, GST Registration India, Online GST Registration, GST Registration Services"
      />
      <NavbarPage />
      
      {/* ================= HERO / BANNER SECTION ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#f8f5ff] via-white to-[#fff5f0] py-16 md:py-18">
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
                GST Registration <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff875a]">
                  Services in India
                </span>
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                <strong>GST (Goods and Services Tax)</strong> is a unified indirect tax system 
                introduced in India on 1st July 2017. We help businesses of all sizes register 
                seamlessly and stay compliant.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-6 justify-center" >
                <a href="https://wa.me/919948471711?text=I%20am%20interested%20in%20GST%20Registration" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#392c7d] text-white rounded-xl hover:bg-[#2a1f63] transition-all duration-300 shadow-lg">
                  <FaWhatsapp /> Get Started on WhatsApp
                </a>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative flex justify-center lg:justify-end" data-aos="fade-left">
              <div className="w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl shadow-[#392c7d]/10 border border-gray-100 bg-white p-2">
                <img src={gstImage} loading="lazy" decoding="async" alt="GST Registration" className="w-full h-auto object-cover rounded-xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= WHO SHOULD REGISTER SECTION ================= */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10" data-aos="fade-up">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
                Who Should Register?
              </h2>
              <div className="w-20 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" data-aos="fade-up" data-aos-delay="100">
              {[
                "Businesses with turnover above ₹40 lakh (₹20 lakh for NE and hill states)",
                "E-commerce sellers and aggregators",
                "Inter-state suppliers of goods and services",
                "Casual taxable persons",
                "Non-resident taxable persons",
                "Input service distributors (ISD)",
                "Businesses with reverse charge applicability",
                "Any business wanting to claim input tax credit (ITC)"
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3 p-4 bg-[#f8f5ff] rounded-xl border border-[#392c7d]/10 hover:shadow-md transition duration-300">
                  <FaCheckCircle className="text-[#392c7d] mt-1 shrink-0" />
                  <p className="text-gray-700 text-sm">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= TYPES OF GST SECTION ================= */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-[#f8fafc] to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10" data-aos="fade-up">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
              Types of GST
            </h2>
            <div className="w-20 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" data-aos="fade-up" data-aos-delay="100">
            {[
              { code: "CGST", desc: "Central Goods and Services Tax" },
              { code: "SGST", desc: "State Goods and Services Tax" },
              { code: "IGST", desc: "Integrated GST (Interstate)" },
              { code: "UTGST", desc: "Union Territory GST" }
            ].map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 text-center hover:scale-105 transition duration-300">
                <div className="text-3xl font-bold text-[#392c7d] mb-2">{item.code}</div>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= REGISTRATION TYPES TABLE ================= */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10" data-aos="fade-up">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
              Types of Registration
            </h2>
            <div className="w-20 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200" data-aos="fade-up">
            <table className="w-full text-sm text-left">
              <thead className="bg-gradient-to-r from-[#392c7d] to-[#2a1f63] text-white">
                <tr>
                  <th className="px-6 py-4 rounded-tl-2xl">Type</th>
                  <th className="px-6 py-4 rounded-tr-2xl">Applicability</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  { type: "Regular Taxpayer", desc: "For businesses exceeding threshold turnover or mandatorily required." },
                  { type: "Composition Scheme", desc: "Small taxpayers with turnover up to ₹1.5 crore (₹75 lakh in special states)." },
                  { type: "Casual Taxable Person", desc: "For individuals occasionally supplying goods/services in different states." },
                  { type: "Non-Resident Taxable Person", desc: "Foreign businesses supplying goods/services without a fixed place in India." },
                  { type: "E-commerce Operator", desc: "Mandatory registration for online platforms facilitating supply." },
                  { type: "Input Service Distributor", desc: "For distributing ITC of common services across different units." },
                  { type: "Service Providers", desc: "Mandatory for service providers crossing turnover thresholds." }
                ].map((row, index) => (
                  <tr key={index} className="hover:bg-[#f8f5ff] transition duration-200">
                    <td className="px-6 py-4 font-semibold text-[#392c7d]">{row.type}</td>
                    <td className="px-6 py-4 text-gray-600">{row.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ================= DOCUMENTS TABLE ================= */}
      <section className="py-16 md:py-20 bg-[#f8fafc]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10" data-aos="fade-up">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
              Documents Required
            </h2>
            <div className="w-20 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white" data-aos="fade-up">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-100 text-gray-700">
                <tr>
                  <th className="px-6 py-4">Document</th>
                  <th className="px-6 py-4">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  { doc: "PAN Card", desc: "Mandatory for business entity and authorized signatory" },
                  { doc: "Aadhaar Card", desc: "Identity and address proof of proprietor/partners/directors" },
                  { doc: "Photographs", desc: "Passport-size photo of authorized person" },
                  { doc: "Business Address Proof", desc: "Electricity bill/rent agreement with NOC" },
                  { doc: "Bank Account Details", desc: "Cancelled cheque or first page of bank passbook" },
                  { doc: "Business Constitution Proof", desc: "Partnership deed, registration certificate, or incorporation certificate" },
                  { doc: "Authorization Letter", desc: "Board resolution for company/LLP authorizing signatory" }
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
      </section>

      {/* ================= FAQ SECTION (Accordion) ================= */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="text-center mb-10" data-aos="fade-up">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
              Frequently Asked Questions
            </h2>
            <div className="w-20 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
          </div>

          <div className="space-y-4" data-aos="fade-up">
            {[
              { q: "What is the threshold limit for GST registration?", a: "For goods, it's ₹40 lakh (₹20 lakh for NE/hill states). For services, it's ₹20 lakh (₹10 lakh for NE/hill states)." },
              { q: "Is GST registration free of cost?", a: "There is no government fee for GST registration, but professional services may have a cost." },
              { q: "How long does GST registration take?", a: "It typically takes 3–7 working days after submission of all correct documents." },
              { q: "What is a GSTIN?", a: "GSTIN is a 15-digit Goods and Services Tax Identification Number allotted upon successful registration." },
              { q: "Is DSC mandatory for all applicants?", a: "DSC is mandatory for companies and LLPs, but not required for proprietorships." }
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
      </section>

      

     {/* ================= CTA / CONTACT SECTION ================= */}
            <section className="py-16 md:py-24 bg-white" id="contact-cta">
              <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                
                <div 
                  className="max-w-5xl mx-auto bg-gradient-to-br from-[#f8f5ff] via-white to-[#fff5f0] rounded-3xl shadow-2xl border border-gray-100 overflow-hidden"
                  data-aos="fade-up"
                  data-aos-delay="100"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-0 items-stretch">
                    
                    {/* ========= LEFT: TEXT CONTENT ========= */}
                    <div className="p-8 md:p-12 flex flex-col justify-center space-y-6 bg-white/80 backdrop-blur-sm">
                      
                      <div className="inline-flex items-center gap-2 bg-[#392c7d]/10 text-[#392c7d] px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wide w-fit">
                        <span className="w-2 h-2 rounded-full bg-[#392c7d] animate-pulse"></span>
                        Get Started Today
                      </div>

                      <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
                        Looking for <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff875a]">
                          GST Registration?
                        </span>
                      </h2>

                      <p className="text-gray-600 leading-relaxed text-base">
                        Get your GST Registration done quickly and hassle-free to make your business GST compliant. 
                        Whether you are a trader, manufacturer, service provider, or e-commerce seller, we provide 
                        complete support in documentation, application filing, and securing your GSTIN smoothly.
                      </p>

                      <p className="text-gray-800 font-medium">
                        Contact us today for expert assistance and start your business legally without delays.
                      </p>

                      <div className="pt-2">
                        <a 
                          href="https://wa.me/918686748383?text=I%20am%20interested%20in%20GST%20Registration" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] text-white font-semibold rounded-xl hover:bg-[#128C7E] hover:scale-105 transition-all duration-300 shadow-lg shadow-green-500/20"
                        >
                          <FaWhatsapp className="text-xl" />
                          Chat on WhatsApp
                        </a>
                      </div>

                    </div>

                    {/* ========= RIGHT: IMAGE ========= */}
                <div className="relative h-64 md:h-auto min-h-[300px] bg-white flex items-center justify-center">
              <img 
                src={gstImageRegistration}
                loading="lazy" decoding="async"
                alt="GST Registration Support" 
                className="w-full h-full object-contain p-4"
              />
            </div>

                  </div>
                </div>

              </div>
            </section>

           <section className="bg-[#EFF2F8] py-20">
                <div className="mx-auto max-w-6xl px-6">
                  <Eyebrow>Beyond GST</Eyebrow>
                  <h2 className="mt-3 font-display text-3xl text-[#101B33] sm:text-4xl">Our popular services</h2>

                  <div className="mt-8 flex flex-wrap justify-center gap-3">
                     {SERVICES.map((s) => (
                      <Chip key={s.path} label={s.label} href={s.path} />
                    ))}
                  </div>
                </div>
              </section>



        {/* <section className="mx-auto max-w-6xl px-6 py-20">
          <Eyebrow>Client voices</Eyebrow>
          <h2 className="mt-3 font-display text-3xl text-[#101B33] sm:text-4xl">What clients say about us</h2>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map(({ name, text }) => (
              <figure
                key={name}
                className="rounded-2xl border border-[#DADFE8] bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_32px_-20px_rgba(16,27,51,0.25)]"
              >
                <div className="flex gap-0.5 text-[#D98E2B]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-[#4B5265]">“{text}”</blockquote>
                <figcaption className="mt-4 font-display text-sm text-[#101B33]">{name}</figcaption>
              </figure>
            ))}
          </div>
        </section> */}

      <Footer />
    </>
  );
}