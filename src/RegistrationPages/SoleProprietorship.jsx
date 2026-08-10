import  { useEffect } from "react";
import NavbarPage from "../NavbarPage";
import Footer from "../Footer";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaWhatsapp, FaStar, FaBriefcase, FaHandHoldingHeart,  FaQuoteLeft,FaRocket } from "react-icons/fa";

import {  PopularServicesSection } from "../PresenceAndServices";


import heroImage from "../assets/soloregestration.png"; 


export default function SoleProprietorship() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, offset: 100 });
  }, []);

  // Testimonials Data
  const testimonialsData = [
    {
      id: 1,
      name: "Ramesh Kumar",
      role: "Local Grocery Owner",
      text: "Zero Corporates made registering my sole proprietorship incredibly easy. I had my certificate within days, and now I can legally operate my shop with confidence.",
      rating: 5,
      image: "https://i.pravatar.cc/150?img=1",
    },
    {
      id: 2,
      name: "Sneha Sharma",
      role: "Freelance Graphic Designer",
      text: "As a freelancer, I needed a quick and affordable way to formalize my business. The team at Zero Corporates guided me through the entire process hassle-free.",
      rating: 5,
      image: "https://i.pravatar.cc/150?img=2",
    },
    {
      id: 3,
      name: "Suresh Patel",
      role: "Local Trader",
      text: "I was confused about the documents required. Their expert team took care of everything, and I got my sole proprietorship registration done without any stress.",
      rating: 5,
      image: "https://i.pravatar.cc/150?img=3",
    },
  ];

  // Step Process Data
  const steps = [
    { step: "01", title: "Consultation & Document Collection", desc: "Our experts sit with you to understand your business and gather all necessary documents like PAN, Aadhaar, and address proof." },
    { step: "02", title: "Application & Filing", desc: "We prepare and file the sole proprietorship registration application with the relevant authorities accurately and efficiently." },
    { step: "03", title: "Certificate Issuance", desc: "Receive your official Sole Proprietorship registration certificate. You are now legally ready to operate your business." },
  ];

  return (
    <>
      <NavbarPage />
      
      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#f8f5ff] via-white to-[#fff5f0] py-16 md:py-24">
        <div className="absolute top-0 right-0 -mr-10 -mt-20 h-96 w-96 rounded-full bg-[#392c7d]/5 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-72 w-72 rounded-full bg-[#ff875a]/5 blur-3xl"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Text Content */}
            <div data-aos="fade-right">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#392c7d]/10 text-[#392c7d] text-xs font-semibold uppercase tracking-wider mb-4">
                Single Owner Business
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Sole Proprietorship <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff875a]">
                  Registration in India
                </span>
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                A business owned and managed by a single person. It is the easiest structure to start 
                with minimal compliance. Perfect for freelancers, small traders, and local businesses.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center" >
                <a 
                  href="https://wa.me/918686748383?text=I%20am%20interested%20in%20Sole%20Proprietorship%20Registration" 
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
                <img src={heroImage} alt="Sole Proprietorship Registration" className="w-full h-auto object-cover rounded-xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US SECTION ================= */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="text-center mb-14" data-aos="fade-up">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
              Why Choose Sole Proprietorship?
            </h2>
            <div className="w-24 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" data-aos="fade-up" data-aos-delay="100">
            {[
              { icon: <FaStar />, title: "Complete Control", desc: "You own 100% of the business and make all decisions." },
              { icon: <FaBriefcase />, title: "Minimal Compliance", desc: "Very low regulatory burden compared to other entities." },
              { icon: <FaHandHoldingHeart />, title: "Easy to Start & Close", desc: "Simple paperwork and minimal costs to register or dissolve." },
              { icon: <FaRocket />, title: "Rapid Setup", desc: "Get your business legally recognized in a matter of days." }
            ].map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 text-center group">
                <div className="w-16 h-16 mx-auto rounded-full bg-[#392c7d]/10 flex items-center justify-center text-2xl text-[#392c7d] mb-4 group-hover:bg-[#392c7d] group-hover:text-white transition-colors duration-300">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= STEP-BY-STEP PROCESS ================= */}
      <section className="py-16 md:py-24 bg-[#f8fafc]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <div className="text-center mb-14" data-aos="fade-up">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
              How We Help You Register
            </h2>
            <div className="w-24 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
          </div>

          <div className="relative border-l-2 border-[#392c7d]/30 ml-4 md:ml-8 space-y-12" data-aos="fade-up">
            {steps.map((item, index) => (
              <div key={index} className="relative pl-8 md:pl-12">
                <div className="absolute -left-[21px] md:-left-[37px] top-0 w-10 h-10 md:w-14 md:h-14 rounded-full bg-[#392c7d] text-white flex items-center justify-center font-bold text-sm md:text-lg">
                  {item.step}
                </div>
                <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS SECTION ================= */}
           {/* ================= TESTIMONIALS SECTION ================= */}
      <section className="py-16 md:py-24 bg-white relative overflow-hidden">
        
        {/* Premium Background Decor */}
        <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#392c7d]/5 blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#ff875a]/5 blur-3xl pointer-events-none"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Section Header */}
          <div 
            className="text-center max-w-3xl mx-auto mb-14"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#392c7d]/10 text-[#392c7d] text-xs font-semibold uppercase tracking-wider mb-4">
              Real Stories
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
              What Our Sole Proprietors Say
            </h2>
            <div className="w-24 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
            <p className="text-gray-600 mt-4 text-lg max-w-xl mx-auto !ml-[120px]">
              Real feedback from freelancers, traders, and small business owners who trusted us.
            </p>
          </div>

          {/* Testimonial Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {testimonialsData.map((item, index) => (
              <div 
                key={item.id}
                className="group bg-white p-8 rounded-2xl border border-gray-100 shadow-lg hover:shadow-2xl hover:shadow-[#392c7d]/10 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden"
                data-aos="fade-up"
                data-aos-delay={200 + (index * 100)}
              >
                {/* Hover Background Effect */}
                <div className="absolute top-0 right-0 -mr-12 -mt-12 w-32 h-32 rounded-full bg-[#392c7d]/5 transition-all duration-300 group-hover:scale-150"></div>
                
                {/* Top Section: Rating */}
                <div className="relative z-10 flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className="text-[#ff875a] text-sm" />
                  ))}
                </div>

                {/* Quote Icon */}
                <div className="relative z-10 mb-4">
                  <FaQuoteLeft className="text-3xl text-[#392c7d]/10 group-hover:text-[#392c7d]/20 transition-colors duration-300" />
                </div>

                {/* Feedback Text */}
                <div className="relative z-10">
                  <p className="text-gray-600 leading-relaxed text-sm italic mb-6">
                    "{item.text}"
                  </p>
                  
                  {/* User Info */}
                  <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-12 h-12 rounded-full object-cover border-2 border-[#392c7d]/20 group-hover:border-[#392c7d] transition-colors duration-300" 
                    />
                    <div className="flex flex-col">
                      <h4 className="font-bold text-gray-900 text-sm">
                        {item.name}
                      </h4>
                      <p className="text-xs text-gray-500">
                        {item.role}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* ================= PRESENCE & POPULAR SERVICES ================= */}
      {/* <PresenceSection
        serviceName="Sole Proprietorship Registration"
        basePath="/registration/sole-proprietorship"
      /> */}
      <PopularServicesSection eyebrow="Beyond Sole Proprietorship" />

      <Footer />
    </>
  );
}