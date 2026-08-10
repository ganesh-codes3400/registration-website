import { BrowserRouter , Routes, Route} from "react-router-dom";
import RegistrationHomePage from "./RegistrationHomePage";
import PrivateLimitedCompany from "./RegistrationPages/PrivateLimitedCompany "
import LLP from "./RegistrationPages/LLP";
import GST from "./RegistrationPages/GST";
 import OnePersonCompany from './RegistrationPages/OnePersonCompany';
import PartnershipFirm from './RegistrationPages/PartnershipFirm';
import SoleProprietorship from  './RegistrationPages/SoleProprietorship';
import MSME from './RegistrationPages/MSME';
import FSSAI from './RegistrationPages/FSSAI';
import Trademark from './RegistrationPages/Trademark'
import IEC from './RegistrationPages/IEC';
import DPIITStartup from './RegistrationPages/DPIITStartup';
import ShopEstablishment from './RegistrationPages/ShopEstablishment';
import TradeLicense from './RegistrationPages/TradeLicense';
import ISOCertification from './CertificationPage/ISOCertification';
import ScrollToTop from "./ScrollToTop";
import TermsAndConditionsPage from "./RegistrationPages/TermesAndConditionsPage";
import PrivacyPolicyPage from './RegistrationPages/PrivacyPolicyPage'
import Section8Company from "./RegistrationPages/Section8companypage";
export default function App() {
  return (
     <BrowserRouter>
       <ScrollToTop />
        {/* <ScrollRestoration getKey={(location) => location.pathname} /> */}
      <Routes>
        {/* Home Page */}
        <Route path="/" element={<RegistrationHomePage />} />

        {/* ================= REGISTRATION ROUTES ================= */}
        <Route path="/registration/private-limited-company" element={<PrivateLimitedCompany />} />
        <Route path="/registration/llp" element={<LLP />} />
        <Route path="/registration/one-person-company" element={<OnePersonCompany />} />
        <Route path="/registration/partnership-firm" element={<PartnershipFirm />} />
        <Route path="/registration/sole-proprietorship" element={<SoleProprietorship />} />
        <Route path="/registration/gst" element={<GST />} />
        <Route path="/registration/msme" element={<MSME />} />
        <Route path="/registration/fssai" element={<FSSAI />} />
        <Route path="/registration/trademark" element={<Trademark />} />
        <Route path="/registration/iec" element={<IEC />} />
        <Route path="/registration/dpiit-startup" element={<DPIITStartup />} />
        <Route path="/registration/shop-establishment" element={<ShopEstablishment />} />
        <Route path="/registration/trade-license" element={<TradeLicense />} />
        <Route path='/terms-conditions' element={<TermsAndConditionsPage/>}/>
        <Route path="/privacy-policy" element={<PrivacyPolicyPage/>} />
        <Route path='/registration/section-8-company' element={<Section8Company/>}/>
        {/* ================= CERTIFICATION ROUTES ================= */}
        <Route path="/certification/iso" element={<ISOCertification />} />
      </Routes>
    </BrowserRouter>

  );
}