// import reactLogo from "./assets/react.svg";
// import viteLogo from '/vite.svg'
// import './App.css'

import { Route, Routes } from "react-router-dom";
import MarketingLanding from "./pages/Marketinglanding";
import AuditPage from "./pages/Audit";
import BookingPage from "./pages/BookingPage";
import CaseStudy from "./pages/CaseStudies";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";

function App() {
  return (
    <>
      <Routes>
        <Route path="marketing">
          <Route index element={<MarketingLanding />} />
          <Route path="audit" element={<AuditPage />} />
          <Route path="schedule" element={<BookingPage />} />
          <Route path="case-studies/:slug" element={<CaseStudy />} />
        </Route>

        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsOfService />} />
      </Routes>
    </>
  );
}

export default App;

        // <Routes>
        //   <Route path="/marketing" element={<MarketingLanding />} />
        //   <Route path="/marketing/audit" element={<AuditPage />} />
        //   {/* 
        // <Route path="/marketing/schedule" element={<BookingSuccess />} />
        // <Route path="/case-studies/:slug" element={<CaseStudy />} /> */}
        // </Routes>