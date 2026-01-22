// import reactLogo from "./assets/react.svg";
// import viteLogo from '/vite.svg'
// import './App.css'

import { Route, Routes } from "react-router-dom";
import MarketingLanding from "./pages/Marketinglanding";
import AuditPage from "./pages/Audit";

function App() {
  return (
    <>
      <Routes>
        <Route path="/marketing" element={<MarketingLanding />} />
        <Route path="/marketing/audit" element={<AuditPage />} />
        {/* 
        <Route path="/schedule" element={<BookingSuccess />} />
        <Route path="/case-studies/:slug" element={<CaseStudy />} /> */}
      </Routes>
    </>
  );
}

export default App;
