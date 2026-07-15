import { MotionConfig } from "framer-motion";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useLenis } from "@/hooks/useLenis";
import { LandingPage } from "@/pages/LandingPage";

export default function App() {
  useLenis(true);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}
