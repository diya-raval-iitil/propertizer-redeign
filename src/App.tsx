import { MotionConfig } from "framer-motion";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useLenis } from "@/hooks/useLenis";
import { LandingPage } from "@/pages/LandingPage";
import { PrivacyPolicyPage } from "@/pages/PrivacyPolicyPage";
import { TermsAndConditionsPage } from "@/pages/TermsAndConditionsPage";
import { PrototypePage } from "./pages/PrototypePage";
import { SolutionsPage } from "./pages/SolutionsPage";
import { ContactPage } from "./pages/ContactPage";
import { AboutUsPage } from "./pages/AboutUsPage";

export default function App() {
  useLenis(true);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/prototype" element={<PrototypePage />} />

          <Route path="/solutions" element={<SolutionsPage />} />
          <Route path="/about-us" element={<AboutUsPage />} />

          {/* <Route path="/how-it-works" element={<HowItWorksPage />} /> */}

          <Route path="/contact" element={<ContactPage />} />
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
