import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Tour from "./pages/Tour";
import Album from "./pages/Album";
import CustomCursor from "./components/CustomCursor";
import { useEffect } from "react";
import "./index.css";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <CustomCursor />
      {/* Global SVG Definitions */}
      <svg className="svg-defs">
        <defs>
          <clipPath id="blob-hero" clipPathUnits="objectBoundingBox">
            <path d="M0.1,0.1 C0.3,0 0.7,0.05 0.9,0.2 C1.1,0.4 1,0.8 0.8,0.95 C0.6,1.1 0.2,1 0.05,0.8 C-0.1,0.6 0,0.2 0.1,0.1 Z"></path>
          </clipPath>
          <clipPath id="blob-editorial" clipPathUnits="objectBoundingBox">
            <path d="M0.1,0.2 C0.3,0 0.7,0.05 0.9,0.2 C1.1,0.4 0.95,0.8 0.75,0.9 C0.55,1 0.2,0.95 0.1,0.7 C0,0.45 0,0.3 0.1,0.2 Z"></path>
          </clipPath>
          <clipPath id="blob-album" clipPathUnits="objectBoundingBox">
            <path d="M0.1,0.2 C0.3,0 0.7,-0.1 0.9,0.1 C1.1,0.3 1,0.7 0.8,0.9 C0.6,1.1 0.2,1 0.05,0.8 C-0.1,0.6 0,0.3 0.1,0.2 Z"></path>
          </clipPath>
        </defs>
      </svg>
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tour" element={<Tour />} />
        <Route path="/album" element={<Album />} />
      </Routes>
    </Router>
  );
}

export default App;
