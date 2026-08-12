import { useEffect } from "react";
import NavbarPage from "./NavbarPage";
import AOS from "aos";
import "aos/dist/aos.css"; 
import businessImage from "./assets/businessAvatar.png"
import businessImage2 from './assets/businessGrowth.png'
import businessImage3 from './assets/businessStrategy.png'
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import Footer from "./Footer";
import SEO from './SEO'
export default function RegistrationHomePage() {

  useEffect(() => {
    AOS.init({
      duration: 1000, // Animation duration
      once: false,    // Whether animation should happen only once
      offset: 100,    // Offset (in px) from the original trigger point
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <SEO
  title="Business Registration & Compliance Services in India"
  description="Registrations provides professional business registration, certification and compliance services across India, including Company Registration, GST, MSME, IEC, FSSAI, Trademark and ISO Certification."
  canonical="https://www.registration-s.com/"
  keywords="Business Registration India, Company Registration, GST Registration, MSME Registration, IEC Registration, FSSAI Registration, Trademark Registration, ISO Certification"
/>
      <NavbarPage />
      
      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden pt-10 pb-16 md:pt-10 md:pb-24 lg:pt-16 lg:pb-16">
        
        {/* Background Decorative Elements (Optional for premium feel) */}
        <div className="absolute top-0 right-0 -mr-10 -mt-20 h-96 w-96 rounded-full bg-[#392c7d]/5 blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-72 w-72 rounded-full bg-[#ff875a]/5 blur-3xl pointer-events-none"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            
            {/* ===== LEFT COLUMN: TEXT CONTENT ===== */}
            <div 
              className="space-y-6 text-center lg:text-left"
              data-aos="fade-right"
              data-aos-delay="200"
            >
              {/* Badge / Tagline */}
              <div className="inline-flex items-center gap-2 bg-[#392c7d]/10 text-[#392c7d] px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase">
                <span className="w-2 h-2 rounded-full bg-[#392c7d] animate-pulse"></span>
                Trusted Legal Partner
              </div>

              {/* Main Heading */}
              <h1 className="text-2xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                A trusted provider of <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff875a]">
                  Legal & Compliance Services
                </span>
              </h1>

              {/* Subheading */}
              <p className="text-lg max-w-lg mx-auto lg:mx-0 leading-relaxed text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff875a]">
                  We are dedicated to simplifying the complex world of legal registrations 
                  and corporate compliance. With a focus on transparency and efficiency, 
                  we empower businesses of all sizes to navigate regulatory requirements 
                  seamlessly and get started with confidence.
                </p>

              {/* CTA Buttons */}
              {/* <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
                <a 
                  href="#" 
                  className="inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold text-white bg-[#392c7d] rounded-xl hover:bg-[#2a1f63] transition-all duration-300 shadow-lg hover:shadow-[#392c7d]/30"
                >
                  Get Started
                </a>
                <a 
                  href="#" 
                  className="inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold text-[#392c7d] bg-white border-2 border-[#392c7d] rounded-xl hover:bg-[#f8f5ff] transition-all duration-300"
                >
                  Learn More
                </a>
              </div> */}

              {/* Trust Indicators (Optional) */}
              <div className="pt-6 flex items-center gap-6 justify-center lg:justify-start text-sm text-gray-600">
                <span className="flex items-center gap-1.5">✓ 500+ Companies</span>
                <span className="flex items-center gap-1.5">✓ 24/7 Support</span>
                <span className="flex items-center gap-1.5">✓ 100% Secure</span>
              </div>
            </div>

            {/* ===== RIGHT COLUMN: IMAGE ===== */}
            <div 
              className="relative flex justify-center lg:justify-end"
              data-aos="fade-left"
              data-aos-delay="300"
            >
              {/* Image Container with subtle styling */}
              {/* Image Container with subtle styling */}
            <div className="relative w-full max-w-lg lg:max-w-xl h-[600px] rounded-2xl overflow-hidden shadow-2xl shadow-[#392c7d]/10 border border-gray-100 bg-white p-2">
              <img 
                src={businessImage} 
                alt="Legal and Compliance Services Illustration" 
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
            </div>

          </div>
        </div>
      </section>
      
{/* ================= FEATURES HEADER SECTION ================= */}
<section className="py-16 md:py-24 bg-white">
  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
    
    {/* Header Text with Scroll Animation */}
    <div 
      className="text-center max-w-3xl mx-auto"
      data-aos="fade-up"
      data-aos-delay="100"
    >
      {/* Gradient Heading */}
      <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
        Our Services
      </h2>
      
      {/* Gradient Paragraph */}
      <p className="text-lg leading-relaxed text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff875a]">
        We provide comprehensive legal, compliance, and business registration solutions 
        tailored to your needs. From company incorporation to trademark protection, 
        our expert team ensures a smooth and hassle-free experience every step of the way.
      </p>
    </div>

    {/* 
      You can add your feature grid, cards, or images 
      right below this div. They will appear below the text.
    */}
    
  </div>
</section>

{/* ================= WHY CHOOSE US SECTION ================= */}

<section className="py-20 bg-gradient-to-b from-white to-[#f8fafc] overflow-hidden">
  <div className="container mx-auto px-4 sm:px-6 lg:px-8">

    {/* ================= FIRST ROW ================= */}

    <div className="grid lg:grid-cols-2 gap-14 items-center mb-28">

      {/* IMAGE */}

      <div
        data-aos="fade-right"
        data-aos-duration="1200"
      >
        <div className="relative rounded-3xl overflow-hidden shadow-2xl">
          <img
            src={businessImage2}
            alt="Business Registration"
            className="w-full h-[520px] object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent"></div>
        </div>
      </div>

      {/* CONTENT */}

      <div
        data-aos="fade-left"
        data-aos-duration="1200"
        className="space-y-6"
      >
        <span className="inline-block px-5 py-2 rounded-full bg-[#392c7d]/10 text-[#392c7d] font-semibold">
          Business Registration
        </span>

        <h2 className="text-4xl font-bold text-gray-900 leading-tight">
          Build Your Business With Complete
          <span className="text-[#392c7d]">
            {" "}
            Legal Protection
          </span>
        </h2>

        <p className="text-gray-600 leading-8 text-lg">
          Starting a business is exciting, but managing registrations,
          licenses, tax compliance, and legal documentation can become
          overwhelming. Our experienced professionals simplify the
          complete process so you can focus on growing your company.
        </p>

        <div className="grid grid-cols-2 gap-5">

          <div className="bg-white rounded-2xl shadow-lg p-5 border">
            <h4 className="font-bold text-[#392c7d] mb-2">
              Company Registration
            </h4>
            <p className="text-gray-600 text-sm">
              Private Limited, LLP, OPC,
              Partnership & Proprietorship.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-5 border">
            <h4 className="font-bold text-[#392c7d] mb-2">
              Government Licenses
            </h4>

            <p className="text-gray-600 text-sm">
              GST, MSME, FSSAI, IEC,
              Trade License & more.
            </p>

          </div>

        </div>

        {/* <button className="mt-3 px-8 py-3 rounded-xl bg-[#392c7d] text-white font-semibold hover:bg-[#2f2365] duration-300 shadow-lg">
          Explore Services
        </button> */}

      </div>

    </div>



    {/* ================= SECOND ROW ================= */}

    <div className="grid lg:grid-cols-2 gap-14 items-center">

      {/* CONTENT */}

      <div
        className="order-2 lg:order-1 space-y-6"
        data-aos="fade-right"
        data-aos-duration="1200"
      >

        <span className="inline-block px-5 py-2 rounded-full bg-orange-100 text-orange-600 font-semibold">
          Business Growth
        </span>

        <h2 className="text-4xl font-bold leading-tight text-gray-900">
          Smart Strategies That Help Your
          <span className="text-orange-500">
            {" "}
            Business Grow Faster
          </span>
        </h2>

        <p className="text-gray-600 text-lg leading-8">
          We don't stop at registrations.
          Our experts help businesses maintain legal compliance,
          protect intellectual property, improve credibility,
          and unlock growth opportunities through strategic planning.
        </p>

        <div className="space-y-4">

          <div className="flex gap-4">

            <div className="h-12 w-12 rounded-full bg-[#392c7d] text-white flex items-center justify-center font-bold">
              01
            </div>

            <div>
              <h4 className="font-bold text-lg">
                Compliance Management
              </h4>

              <p className="text-gray-600">
                Stay compliant with annual filings,
                tax returns and legal updates.
              </p>
            </div>

          </div>

          <div className="flex gap-4">

            <div className="h-12 w-12 rounded-full bg-orange-500 text-white flex items-center justify-center font-bold">
              02
            </div>

            <div>
              <h4 className="font-bold text-lg">
                Brand Protection
              </h4>

              <p className="text-gray-600">
                Secure trademarks and protect your
                business identity from competitors.
              </p>
            </div>

          </div>

          <div className="flex gap-4">

            <div className="h-12 w-12 rounded-full bg-green-600 text-white flex items-center justify-center font-bold">
              03
            </div>

            <div>
              <h4 className="font-bold text-lg">
                Business Advisory
              </h4>

              <p className="text-gray-600">
                Professional consultation to help
                your company scale efficiently.
              </p>
            </div>

          </div>

        </div>

        {/* <button className="px-8 py-3 rounded-xl bg-orange-500 text-white font-semibold hover:bg-orange-600 duration-300 shadow-lg">
          Get Consultation
        </button> */}

      </div>



      {/* IMAGE */}

      <div
        className="order-1 lg:order-2"
        data-aos="fade-left"
        data-aos-duration="1200"
      >

        <div className="relative rounded-3xl overflow-hidden shadow-2xl">

          <img
            src={businessImage3}
            alt="Business Growth"
            className="w-full h-[520px] object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent"></div>

        </div>

      </div>

    </div>

  </div>
</section>


{/* ================= ABOUT US SECTION ================= */}
<section className="relative overflow-hidden py-20 md:py-28 bg-gradient-to-br from-[#f8f5ff] via-white to-[#fff5f0]">
  
  {/* Decorative Background Blob */}
  <div className="absolute top-0 left-0 -ml-20 -mt-20 h-96 w-96 rounded-full bg-[#392c7d]/5 blur-3xl pointer-events-none"></div>
  <div className="absolute bottom-0 right-0 -mr-20 -mb-20 h-96 w-96 rounded-full bg-[#ff875a]/5 blur-3xl pointer-events-none"></div>

  <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
    
    {/* Section Header */}
    <div 
      className="text-center max-w-2xl mx-auto mb-16"
      data-aos="fade-up"
      data-aos-delay="100"
    >
      <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
        About Us
      </h2>
      <div className="w-20 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
    </div>

    {/* Main Content Row */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
      
      {/* Left Column: Image */}
      <div 
        className="relative flex justify-center"
        data-aos="fade-right"
        data-aos-delay="200"
      >
        {/* Modern Image Card Container */}
        <div className="relative w-full max-w-md rounded-2xl overflow-hidden shadow-2xl shadow-[#392c7d]/15 border border-gray-100 bg-white p-3">
          <img 
            src="https://img.freepik.com/free-vector/team-goals-concept-illustration_114360-5175.jpg" 
            alt="About Us Illustration" 
            className="w-full h-auto rounded-xl object-cover"
          />
        </div>
      </div>

      {/* Right Column: Content */}
      <div 
        className="space-y-6"
        data-aos="fade-left"
        data-aos-delay="300"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
          Our Mission
        </h2>
        
        <p className="text-lg text-gray-700 leading-relaxed">
          Our mission is to empower entrepreneurs and business owners by 
          simplifying the complex landscape of legal registrations and compliance. 
          We believe that every great business deserves a solid foundation, 
          and we are here to provide just that — with transparency, speed, and unwavering support.
        </p>

        {/* Feature List */}
        <ul className="space-y-3 mt-4">
          {[
            "Over 500+ successful business registrations completed",
            "Trusted by startups, SMEs, and corporates across India",
            "End-to-end support from documentation to final approval"
          ].map((item, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#392c7d]/10 flex items-center justify-center text-[#392c7d] mt-0.5">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <span className="text-gray-700">{item}</span>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        {/* <div className="pt-4">
          <a 
            href="#" 
            className="inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold text-white bg-[#392c7d] rounded-xl hover:bg-[#2a1f63] transition-all duration-300 shadow-lg hover:shadow-[#392c7d]/30"
          >
            Know More About Us
          </a>
        </div> */}
      </div>

    </div>
  </div>
</section>

{/* ================= CONTACT US SECTION ================= */}
<section className="py-20 md:py-28 bg-white" id="contact-section">
  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
    
    {/* Section Header */}
    <div 
      className="text-center max-w-2xl mx-auto mb-16"
      data-aos="fade-up"
      data-aos-delay="100"
    >
      <span className="inline-block px-4 py-1.5 rounded-full bg-[#392c7d]/10 text-[#392c7d] text-xs font-semibold uppercase tracking-wider mb-4">
        Get In Touch
      </span>
      <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#392c7d] to-[#ff6b35]">
        Contact Us
      </h2>
      <div className="w-20 h-1 mx-auto rounded-full bg-gradient-to-r from-[#392c7d] to-[#ff875a]"></div>
      <p className="text-gray-600 mt-4 text-lg max-w-3xl mx-auto">
        Have a question about registrations or compliance? Our experts are just a message away.
      </p>
    </div>

    {/* Split Layout Container */}
    <div 
      className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-5xl mx-auto bg-white shadow-2xl rounded-3xl overflow-hidden border border-gray-100"
      data-aos="fade-up"
      data-aos-delay="200"
    >
      
      {/* LEFT COLUMN: INFO & IMAGE */}
      <div className="relative p-8 md:p-12 bg-gradient-to-br from-[#392c7d] to-[#2a1f63] text-white overflow-hidden">
        
        {/* Decorative background shapes */}
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/10"></div>
        <div className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-white/5"></div>

        <div className="relative z-10 space-y-8">
          <h3 className="text-3xl font-bold">Let's talk</h3>
          <p className="text-gray-300 leading-relaxed">
            Whether you are starting a new business or need help with compliance, 
            our team is ready to guide you step-by-step.
          </p>

          <div className="space-y-5 pt-4">
            {/* Phone */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                <FaPhoneAlt className="text-lg" />
              </div>
              <div>
                <p className="text-sm text-gray-300 uppercase tracking-wider">Call us</p>
                <p className="font-medium text-white">+91 99484 71711</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                <FaEnvelope className="text-lg" />
              </div>
              <div>
                <p className="text-sm text-gray-300 uppercase tracking-wider">Email us</p>
                <p className="font-medium text-white">info@registration-s.com</p>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                <FaMapMarkerAlt className="text-lg" />
              </div>
              <div>
                <p className="text-sm text-gray-300 uppercase tracking-wider">Visit us</p>
                <p className="font-medium text-white">Hyderabad, India</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: FORM */}
      <div className="p-8 md:p-12 bg-white">
        <h4 className="text-2xl font-bold text-[#392c7d] mb-2">
          Send a Message
        </h4>
        <p className="text-gray-500 mb-6 text-sm">
          Fill out the form and we'll respond within 24 hours.
        </p>

        <form className="space-y-5">
          
          {/* Name Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                First Name
              </label>
              <input 
                type="text" 
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#392c7d] focus:border-transparent transition placeholder:text-gray-400"
                placeholder="Enter First Name"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                Last Name
              </label>
              <input 
                type="text" 
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#392c7d] focus:border-transparent transition placeholder:text-gray-400"
                placeholder="Enter Last Name"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
              Email Address
            </label>
            <input 
              type="email" 
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#392c7d] focus:border-transparent transition placeholder:text-gray-400"
              placeholder="Enter Your Email"
            />
          </div>

          {/* Subject */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
              Subject
            </label>
            <input 
              type="text" 
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#392c7d] focus:border-transparent transition placeholder:text-gray-400"
              placeholder="How can we help you?"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
              Message
            </label>
            <textarea 
              rows="4" 
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#392c7d] focus:border-transparent transition placeholder:text-gray-400 resize-none"
              placeholder="Write your message here..."
            ></textarea>
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            className="w-full py-3.5 bg-[#392c7d] text-white font-semibold rounded-xl hover:bg-[#2a1f63] transition-all duration-300 shadow-lg hover:shadow-[#392c7d]/30"
          >
            Send Message
          </button>

        </form>
      </div>

    </div>
  </div>
</section>
<Footer/>
    </div>
  );
}