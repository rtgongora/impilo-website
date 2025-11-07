import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ErrorBoundary from "./components/ErrorBoundary";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import Features from "./pages/Features";
import Community from "./pages/Community";
import Technical from "./pages/Technical";
import About from "./pages/About";
import ELearning from "./pages/ELearning";
import Documentation from "./pages/Documentation";
import Solutions from "./pages/Solutions";
import Contact from "./pages/Contact";
import Ecosystem from "./pages/Ecosystem";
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
                <Route path="/features" element={<Features />} />
                <Route path="/community" element={<Community />} />
                <Route path="/technical" element={<Technical />} />
                <Route path="/about" element={<About />} />
                <Route path="/docs" element={<Documentation />} />
                <Route path="/learning" element={<ELearning />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/solutions" element={<Solutions />} />
                <Route path="/ecosystem" element={<Ecosystem />} />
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
