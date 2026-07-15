import { MotionConfig } from "framer-motion";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useLenis } from "@/hooks/useLenis";
import { LandingPage } from "@/pages/LandingPage";
import { PrivacyPolicyPage } from "@/pages/PrivacyPolicyPage";
import { TermsAndConditionsPage } from "@/pages/TermsAndConditionsPage";

export default function App() {
  useLenis(true);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route
            path="/terms-and-conditions"
            element={<TermsAndConditionsPage />}
          />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}
