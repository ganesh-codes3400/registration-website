
import {
  ShieldCheck,
  FileCheck2,
  UploadCloud,
  Zap,
  LifeBuoy,
  Factory,
  Rocket,
  Users,


 

  // Star,

} from "lucide-react";
import SEO from '../SEO'
import NavbarPage from "../NavbarPage";
import Footer from "../Footer";
import { FaWhatsapp, FaArrowRight } from "react-icons/fa";
import gstImageRegistration from '../assets/gst-registration.png'
/* ---------------------------------------------------------------------- */
/*  Content                                                                */
/* ---------------------------------------------------------------------- */
import { PopularServicesSection } from "../PresenceAndServices";
const SERVICE_HIGHLIGHTS = [
  { icon: ShieldCheck, title: "Expert guidance", desc: "Professional support to avoid rejection or errors." },
  { icon: FileCheck2, title: "Document assistance", desc: "We arrange and validate everything you need." },
  { icon: UploadCloud, title: "Application filing", desc: "End-to-end online filing on the MSME portal." },
  { icon: Zap, title: "Quick turnaround", desc: "Your MSME certificate, without the delay." },
  { icon: LifeBuoy, title: "Post-registration support", desc: "Updates, modifications, and renewals when needed." },
];

const WHO_NEEDS = [
  { icon: Factory, title: "Manufacturing & service enterprises", desc: "Micro, small, and medium businesses of any kind." },
  { icon: Rocket, title: "Startups & incentive seekers", desc: "New and existing businesses chasing government schemes." },
  { icon: Users, title: "Any business structure", desc: "Sole proprietors, partnerships, LLPs, companies, and HUFs." },
];




console.log('hiiii, rayala')



// const TESTIMONIALS = [
//   { name: "Harish Rao", text: "Startup India and Trademark registration both done perfectly. Highly professional!" },
//   { name: "Rohit Mehta", text: "Trademark registration was simple and affordable, with updates at every stage." },
//   { name: "Amit Yadav", text: "Our food license was approved quickly — great guidance from start to finish." },
//   { name: "Harish Reddy", text: "Filing GST returns is now stress-free, thanks to their timely reminders." },
//   { name: "Nikita Jain", text: "Highly recommended for startups — they guided me through DPIIT registration smoothly." },
//   { name: "Karthik Dev", text: "Quick and reliable service for IEC registration. Very satisfied with the support." },
// ];

/* ---------------------------------------------------------------------- */
/*  Small building blocks                                                  */
/* ---------------------------------------------------------------------- */

function Eyebrow({ children }) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] uppercase text-[#B76E1B]">
      <span className="h-px w-6 bg-[#D98E2B]" />
      {children}
    </span>
  );
}









/* ---------------------------------------------------------------------- */
/*  Page                                                                   */
/* ---------------------------------------------------------------------- */

export default function MSME() {





  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap');
        .msme-page { font-family: 'IBM Plex Sans', ui-sans-serif, system-ui, sans-serif; }
        .msme-page h1, .msme-page h2, .msme-page h3, .msme-page .font-display { font-family: 'Fraunces', serif; }
        .msme-page .font-mono, .msme-page code { font-family: 'IBM Plex Mono', ui-monospace, monospace; }
        @keyframes gstFadeUp { from { opacity: 0; transform: scaleY(0); } to { opacity: 1; transform: scaleY(1); } }
        .msme-fade-up { animation: msmeFadeUp 0.7s ease-out both; }
        @keyframes msmeFadeUp { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes msmeShimmer { 0% { background-position: -400px 0; } 100% { background-position: 400px 0; } }
        .msme-shimmer { background: linear-gradient(90deg, #EFF2F8 25%, #E3E8F2 37%, #EFF2F8 63%); background-size: 800px 100%; animation: msmeShimmer 1.4s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .msme-fade-up, .msme-shimmer, .motion-safe\\:animate-\\[gstFadeUp_0\\.8s_ease-out_both\\] { animation: none !important; }
        }
      `}</style>

      <div className="msme-page bg-[#FAFAF7] text-[#101B33]">
        <SEO
  title="MSME Registration in India"
  description="Get MSME Registration in India with complete assistance for Udyam Registration, documentation and application filing for your business."
  canonical="https://www.registration-s.com/msme-registration"
  keywords="MSME Registration, MSME Registration India, Udyam Registration, Online MSME Registration, MSME Certificate"
/>
        <NavbarPage />

        {/* ---------------------------------------------------------- HERO */}

        {/* ================= UDYAM (MSME) REGISTRATION CONTENT ================= */}
            <section className="relative overflow-hidden py-16 md:py-24 bg-white">
          {/* Decorative Background Blobs */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 h-96 w-96 rounded-full bg-[#392c7d]/5 blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-72 w-72 rounded-full bg-[#ff875a]/5 blur-3xl pointer-events-none"></div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-6xl mx-auto">

              {/* ================= HEADER ================= */}
              <div className="text-center mb-16" data-aos="fade-up">
                {/* <span className="inline-block px-4 py-1.5 rounded-full bg-[#392c7d]/10 text-[#392c7d] text-xs font-semibold uppercase tracking-wider mb-4">
                   Registration
                </span> */}
                <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
                  MSME Registration
                </h2>
                <div className="w-24 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
                <p className="text-gray-600 mt-6 max-w-5xl mx-auto px-4 text-lg leading-relaxed">
                  We provide complete assistance for MSME Registration. From preparing documents to submitting the application and generating your MSME Certificate, our team ensures a smooth and error-free process.
                </p>
              </div>

              {/* ================= INTRO & FEATURES GRID ================= */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-20 items-start" data-aos="fade-up">
                
                {/* Left: Description */}
                <div className="space-y-6">
                  <p className="text-gray-700 leading-relaxed text-lg">
                    <span className="font-bold text-[#392c7d]">We Provide End-to-End MSME Registration Service.</span> At <strong>Zero Corporates</strong>, we offer complete assistance for MSME Registration.
                  </p>
                  <div className="bg-[#f8f5ff] p-6 rounded-2xl border border-[#392c7d]/10">
                    <p className="text-gray-700 leading-relaxed">
                      <strong>MSME Registration</strong> (earlier known as Udyam Registration) is a government certification that recognizes small and medium businesses. It is a completely online process introduced by the Ministry of MSME, Government of India.
                    </p>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    With us, you can focus on growing your business while we handle the compliance and registration part seamlessly.
                  </p>
                </div>

                {/* Right: Features Box */}
                <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
                  <h4 className="text-xl font-bold text-[#392c7d] mb-6 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#ff875a]"></span>
                    Our Key Services:
                  </h4>
                  <ul className="space-y-4">
                    {[
                      "Expert Guidance: Professional support to avoid rejection or errors",
                      "Document Assistance: Help in arranging and validating documents",
                      "Application Filing: End-to-end online filing on the MSME portal",
                      "Quick Turnaround: Get your MSME certificate without delay",
                      "Post-Registration Support: Updates, modifications, and renewals"
                    ].map((item, index) => (
                      <li key={index} className="flex items-start gap-3 text-gray-600 text-sm">
                        <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#392c7d]/10 flex items-center justify-center text-[#392c7d] mt-1">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* ================= WHO NEEDS / BENEFITS 2-COLUMN ================= */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20" data-aos="fade-up" data-aos-delay="100">
                <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                  <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35] mb-4">
                    Who Needs MSME Registration?
                  </h3>
                  <ul className="space-y-3">
                    {[
                      "Micro, Small, and Medium Enterprises engaged in manufacturing or services",
                      "Startups and existing businesses seeking government incentives",
                      "Sole proprietors, partnerships, LLPs, companies, and HUFs"
                    ].map((item, index) => (
                      <li key={index} className="flex items-start gap-3 text-gray-600">
                        <span className="text-[#392c7d] mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                  <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35] mb-4">
                    Benefits of MSME Registration
                  </h3>
                  <ul className="space-y-3">
                    {[
                      "Collateral-free loans from banks",
                      "Subsidies on patent, trademark, and ISO registrations",
                      "Protection against delayed payments",
                      "Concession in electricity bills and government tenders",
                      "Easy access to credit under government schemes",
                      "Preference in government procurement processes"
                    ].map((item, index) => (
                      <li key={index} className="flex items-start gap-3 text-gray-600">
                        <span className="text-[#392c7d] mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* ================= COMPLICATIONS SECTION ================= */}
              <div className="bg-gradient-to-r from-red-50 to-orange-50 p-8 rounded-2xl border border-red-100 mb-20" data-aos="fade-up">
                <h3 className="text-xl font-bold text-red-600 mb-4 flex items-center gap-2">
                  <span className="text-2xl">⚠️</span> Complications Without MSME Registration
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    "No eligibility for MSME subsidies and incentives",
                    "Harder to access institutional credit",
                    "No protection under MSMED Act in case of delayed payments",
                    "Missed opportunity in government tenders and schemes"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-gray-700 text-sm">
                      <span className="text-red-500 mt-1">✗</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* ================= DOCUMENTS TABLE ================= */}
              <div className="bg-[#f8fafc] p-8 rounded-2xl border border-gray-200 mb-20" data-aos="fade-up">
                <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35] mb-6 text-center">
                  Documents Required
                </h3>
                <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-gradient-to-r from-[#392c7d] to-[#2a1f63] text-white">
                      <tr>
                        <th className="px-6 py-4 rounded-tl-xl">Document</th>
                        <th className="px-6 py-4 rounded-tr-xl">Details</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {[
                        { doc: "Aadhaar Number", desc: "Of proprietor/partner/director" },
                        { doc: "PAN Card", desc: "Business or individual PAN" },
                        { doc: "Business Address Proof", desc: "Electricity bill, property tax, lease deed, etc." },
                        { doc: "Bank Details", desc: "Bank passbook or cancelled cheque" },
                        { doc: "NIC Code", desc: "Business activity classification" },
                        { doc: "Investment Details", desc: "Plant & machinery/equipment investment" },
                        { doc: "Turnover Details", desc: "Previous financial year turnover (self-declared)" },
                        { doc: "Email & Mobile Number", desc: "Linked to Aadhaar for OTP verification" }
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

              {/* ================= CLASSIFICATION TABLE ================= */}
              <div className="bg-[#f8fafc] p-8 rounded-2xl border border-gray-200 mb-20" data-aos="fade-up">
                <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35] mb-6 text-center">
                  Classification of MSMEs
                </h3>
                <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-gradient-to-r from-[#392c7d] to-[#2a1f63] text-white">
                      <tr>
                        <th className="px-6 py-4 rounded-tl-xl">Type</th>
                        <th className="px-6 py-4">Investment</th>
                        <th className="px-6 py-4 rounded-tr-xl">Annual Turnover</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {[
                        { type: "Micro", investment: "Up to ₹1 crore", turnover: "Up to ₹5 crore" },
                        { type: "Small", investment: "Up to ₹10 crore", turnover: "Up to ₹50 crore" },
                        { type: "Medium", investment: "Up to ₹50 crore", turnover: "Up to ₹250 crore" }
                      ].map((row, index) => (
                        <tr key={index} className="hover:bg-[#f8f5ff] transition duration-200">
                          <td className="px-6 py-4 font-semibold text-[#392c7d]">{row.type}</td>
                          <td className="px-6 py-4 text-gray-600">{row.investment}</td>
                          <td className="px-6 py-4 text-gray-600">{row.turnover}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* ================= FAQ SECTION ================= */}
              <div className="max-w-3xl mx-auto mb-20" data-aos="fade-up" id="faq">
                <div className="text-center mb-10">
                  <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
                    Frequently Asked Questions
                  </h3>
                  <div className="w-20 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
                </div>
                <div className="space-y-4">
                  {[
                    { q: "Is MSME registration mandatory?", a: "It is not mandatory but highly recommended to avail MSME benefits." },
                    { q: "Is there any fee for MSME registration?", a: "No, the registration on the government portal is completely free." },
                    { q: "Can I update my MSME certificate?", a: "Yes, you can update business details anytime using your MSME portal login." },
                    { q: "Do I need a GST number for MSME registration?", a: "Yes, GST is mandatory for businesses required to be registered under GST law." },
                    { q: "Is Aadhaar verification required?", a: "Yes, OTP-based Aadhaar verification is mandatory for registration." },
                    { q: "What is the validity of MSME Registration?", a: "It is valid for lifetime unless your business exceeds MSME classification limits." }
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

              {/* ================= CTA SECTION ================= */}
              <div
                className="max-w-4xl mx-auto bg-gradient-to-br from-[#f8f5ff] via-white to-[#fff5f0] rounded-3xl shadow-2xl border border-gray-100 overflow-hidden"
                data-aos="fade-up"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-0 items-stretch">
                  <div className="p-8 md:p-12 flex flex-col justify-center space-y-6 bg-white/80 backdrop-blur-sm">
                    <div className="inline-flex items-center gap-2 bg-[#392c7d]/10 text-[#392c7d] px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wide w-fit">
                      <span className="w-2 h-2 rounded-full bg-[#392c7d] animate-pulse"></span>
                      Get Started Today
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
                      Looking for <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff875a]">
                        MSME Registration?
                      </span>
                    </h2>
                    <p className="text-gray-600 leading-relaxed text-base">
                      Get your business registered under the MSME scheme and avail benefits like government subsidies,
                      easier loan approvals, tax advantages, and priority in tenders. We provide complete support in documentation,
                      online application, and hassle-free registration.
                    </p>
                    <div className="pt-2">
                      <a
                        href="https://wa.me/918686748383?text=I%20am%20interested%20in%20Udyam%20MSME%20Registration"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] text-white font-semibold rounded-xl hover:bg-[#128C7E] hover:scale-105 transition-all duration-300 shadow-lg shadow-green-500/20"
                      >
                        <FaWhatsapp className="text-xl" />
                        Chat on WhatsApp
                      </a>
                    </div>
                  </div>
                  <div className="relative h-64 md:h-auto min-h-[300px] bg-white flex items-center justify-center">
                    <img
                      src={gstImageRegistration || "https://img.freepik.com/free-vector/team-goals-concept-illustration_114360-5175.jpg"}
                      alt="MSME Registration Support"
                      className="w-full h-full object-contain p-4"
                    />
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ------------------------------------------------------ HOW WE HELP */}
        <section className="mx-auto max-w-6xl px-6 py-20">
          <Eyebrow>End-to-end service</Eyebrow>
          <h2 className="mt-3 font-display text-3xl text-[#101B33] sm:text-4xl">We handle it, start to finish</h2>
          <p className="mt-3 max-w-6xl text-[#4B5265] mx-auto">
            From preparing your details to generating the certificate — while you focus on
            running the business.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {SERVICE_HIGHLIGHTS.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="group rounded-2xl border border-[#DADFE8] bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#D98E2B]/60 hover:shadow-[0_16px_32px_-20px_rgba(16,27,51,0.25)]"
              >
                <Icon className="h-6 w-6 text-[#D98E2B] transition-transform duration-200 group-hover:scale-110" strokeWidth={1.75} />
                <h3 className="mt-4 font-display text-lg text-[#101B33]">{title}</h3>
                <p className="mt-1.5 text-sm text-[#6B7284]">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ----------------------------------------------------- WHO NEEDS IT */}
        <section className="bg-[#EFF2F8] py-20">
          <div className="mx-auto max-w-6xl px-6">
            <Eyebrow>Eligibility</Eyebrow>
            <h2 className="mt-3 font-display text-3xl text-[#101B33] sm:text-4xl">Who needs MSME registration?</h2>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
              {WHO_NEEDS.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="rounded-2xl border-l-4 border-[#D98E2B] bg-white p-6 shadow-sm transition-all duration-200 hover:shadow-[0_16px_32px_-20px_rgba(16,27,51,0.25)]"
                >
                  <Icon className="h-6 w-6 text-[#146356]" strokeWidth={1.75} />
                  <h3 className="mt-3 font-display text-lg text-[#101B33]">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#6B7284]">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>


<PopularServicesSection eyebrow="Beyond MSME Registration Company" />


    

        {/* ---------------------------------------------------------- TESTIMONIALS */}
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
      </div>
    </>
  );
}
