import { Routes, Route, Navigate } from "react-router-dom";

import MainLayout from "./Layouts/MainLayout";
import { AuthProvider } from "./context/AuthContext";

import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Services from "./pages/Services/Services";
import ServiceDetailPage from "./pages/Services/ServiceDetailPage";
import Works from "./pages/Works/Works";
import Products from "./pages/Products/Products";
import ProductDetailPage from "./pages/Works/ProductDetailPage";
import Portfolio from "./pages/Portfolio/Portfolio";
import Blog from "./pages/Blog/Blog";
import CaseStudies from "./pages/CaseStudies/CaseStudies";
import CaseStudyDetailPage from "./pages/CaseStudies/CaseStudyDetailPage";
import Careers from "./pages/Careers/Careers";
import Academy from "./pages/Academy/Academy";
import Events from "./pages/Events/Events";
import EventDetailPage from "./pages/Events/EventDetailPage";
import Contact from "./pages/Contact/Contact";
import BookConsultation from "./pages/BookConsultation/BookConsultation";
import Login from "./pages/Auth/Login";
import StudentPortal from "./pages/Portal/StudentPortal";
import AdminPortal from "./pages/Admin/AdminPortal";

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          {/* Software Navigation Destinations */}
          <Route path="/software" element={<Navigate to="/services" replace />} />

          {/* Services & Service Details */}
          <Route path="/services" element={<Services />} />
          <Route path="/services/:serviceId" element={<ServiceDetailPage />} />

          {/* Works & Products */}
          <Route path="/works" element={<Works />} />
          <Route path="/works/:productId" element={<ProductDetailPage />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:productId" element={<ProductDetailPage />} />

          <Route path="/portfolio" element={<Portfolio />} />

          {/* Resources Navigation Destinations */}
          <Route path="/resources" element={<Navigate to="/blog" replace />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/case-studies/:studyId" element={<CaseStudyDetailPage />} />

          <Route path="/careers" element={<Careers />} />

          <Route path="/academy" element={<Academy />} />

          {/* Events Platform */}
          <Route path="/events" element={<Events />} />
          <Route path="/events/:eventId" element={<EventDetailPage />} />
          <Route path="/innovathon-2026" element={<Navigate to="/events/innovathon-2026" replace />} />

          <Route path="/contact" element={<Contact />} />

          <Route path="/book-consultation" element={<BookConsultation />} />

          {/* Auth & Portals */}
          <Route path="/login" element={<Login />} />
          <Route path="/portal" element={<StudentPortal />} />
          <Route path="/admin" element={<AdminPortal />} />
        </Route>
      </Routes>
    </AuthProvider>
  );
}

export default App;