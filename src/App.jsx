import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ErrorBoundary from "./components/ErrorBoundary";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import Features from "./pages/Features";
import Community from "./pages/Community";
import GetInvolved from "./pages/GetInvolved";
import Technical from "./pages/Technical";
import About from "./pages/About";
import ELearning from "./pages/ELearning";
import Documentation from "./pages/Documentation";
import Solutions from "./pages/Solutions";
import Contact from "./pages/Contact";
import { HelmetProvider } from "react-helmet-async";

function App() {
  return (
    <HelmetProvider>
      <ErrorBoundary>
        <Router>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<About />} />

                {/* Public services overview (Solutions component). */}
                <Route path="/services" element={<Solutions />} />
                <Route path="/solutions" element={<Solutions />} />
                <Route path="/features" element={<Features />} />

                {/* Resources / documentation. */}
                <Route path="/resources" element={<Documentation />} />
                <Route path="/docs" element={<Documentation />} />
                <Route path="/technical" element={<Technical />} />

                {/* Training & Support (public orientation; enrolment is in vNext). */}
                <Route path="/training" element={<ELearning />} />
                <Route path="/learning" element={<ELearning />} />

                {/* Participation. Get Involved is the public label; /community kept for compat. */}
                <Route path="/get-involved" element={<GetInvolved />} />
                <Route path="/community" element={<Community />} />

                <Route path="/contact" element={<Contact />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </ErrorBoundary>
    </HelmetProvider>
  );
}

export default App;
