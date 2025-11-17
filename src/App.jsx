import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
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
import AppDetails from "./pages/AppDetails";
import AdminDashboard from "./pages/AdminDashboard";
import NewsUpdates from "./pages/NewsUpdates";
import Publications from "./pages/Publications";
import FeaturesTechnology from "./pages/FeaturesTechnology";
import { HelmetProvider } from "react-helmet-async";
import { AuthProvider } from "./context/AuthContext";

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function AppContent() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen flex flex-col">
      {!isAdminRoute && <Navbar />}
      <main className={`flex-grow ${!isAdminRoute ? 'pt-20' : ''}`}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/news" element={<NewsUpdates />} />
          <Route path="/publications" element={<Publications />} />
          <Route path="/features-technology" element={<FeaturesTechnology />} />
          <Route path="/features" element={<Features />} />
          <Route path="/community" element={<Community />} />
          <Route path="/technical" element={<Technical />} />
          <Route path="/about" element={<About />} />
          <Route path="/docs" element={<Documentation />} />
          <Route path="/learning" element={<ELearning />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/ecosystem" element={<Ecosystem />} />
          <Route path="/ecosystem/:slug" element={<AppDetails />} />
          <Route path="/admin/*" element={<AdminDashboard />} />
        </Routes>
      </main>
      {!isAdminRoute && <Footer />}
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <HelmetProvider>
        <ErrorBoundary>
          <AuthProvider>
            <Router>
              <AppContent />
            </Router>
          </AuthProvider>
        </ErrorBoundary>
      </HelmetProvider>
    </QueryClientProvider>
  );
}

export default App;
