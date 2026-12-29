import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

import { Suspense, lazy, useEffect } from "react";

/* Critical Eager Layout & Homepage */
import Navbar from "./Components/Navbar/Navbar.jsx";
import Dashboard from "./Components/Dashboard/Dashboard.jsx";
import Footer from "./Components/Dashboard/Footer.jsx";
import PublicNoticeModal from "./Components/Common/PublicNoticeModal.jsx";

const ChatWidget = lazy(() => import("./Components/Common/ChatWidget.jsx"));

/* Lazy-loaded Public Routes */
const Contact = lazy(() => import("./Components/Dashboard/Contact.jsx"));
const About = lazy(() => import("./Components/Dashboard/about.jsx"));
const Blogs = lazy(() => import("./Components/Dashboard/Blogs.jsx"));
const BlogPost = lazy(() => import("./Components/Dashboard/BlogPost.jsx"));
const PublicServices = lazy(() => import("./Components/Services/OurService.jsx"));
const Products = lazy(() => import("./Components/Products/Products.jsx"));
const Careers = lazy(() => import("./Components/Dashboard/Careers.jsx"));
const JobDetails = lazy(() => import("./Components/Dashboard/JobDetails.jsx"));
const TermsOfUse = lazy(() => import("./Components/Dashboard/TermsOfUse.jsx"));
const PrivacyPolicy = lazy(() => import("./Components/Dashboard/PrivacyPolicy.jsx"));

/* Lazy-loaded Admin Routes */
const AdminLayout = lazy(() => import("./Components/Admin/AdminLayout.jsx"));
const AdminForgotPassword = lazy(() => import("./Components/Admin/AdminForgotPassword.jsx"));
const AdminLogin = lazy(() => import("./Components/Admin/AdminLogin.jsx"));
const DashboardHome = lazy(() => import("./Components/Admin/DashboardHome.jsx"));
const ContactMessages = lazy(() => import("./Components/Admin/ContactMessages.jsx"));
const DemoLeads = lazy(() => import("./Components/Admin/DemoLeads.jsx"));
const AdminJobs = lazy(() => import("./Components/Admin/AdminJobs.jsx"));
const Applications = lazy(() => import("./Components/Admin/Applications.jsx"));
const AdminUsers = lazy(() => import("./Components/Admin/AdminUsers.jsx"));
const Interviews = lazy(() => import("./Components/Admin/Interviews.jsx"));
const InterviewFeedback = lazy(() => import("./Components/Admin/InterviewFeedback.jsx"));
const AdminInfoPage = lazy(() => import("./Components/Admin/AdminInfoPage.jsx"));

/* Lazy-loaded Service Sub-Pages */
const WebPage = lazy(() => import("./Components/Services/WebPage.jsx"));
const MobilePage = lazy(() => import("./Components/Services/MobilePage.jsx"));
const Microsoft = lazy(() => import("./Components/Services/Microsoft.jsx"));
const Application = lazy(() => import("./Components/Services/Applicationdevelopment.jsx"));
const Testing = lazy(() => import("./Components/Services/Testing&Automation.jsx"));
const Maintainance = lazy(() => import("./Components/Services/Maintainancesupport.jsx"));
const SAP = lazy(() => import("./Components/Services/SAP.jsx"));
const CloudSolutions = lazy(() => import("./Components/Services/CloudSolutions.jsx"));
const UiUxDesign = lazy(() => import("./Components/Services/UiUxDesign.jsx"));
const EcommerceSolutions = lazy(() => import("./Components/Services/EcommerceSolutions.jsx"));
const DigitalMarketing = lazy(() => import("./Components/Services/DigitalMarketing.jsx"));
const HrPayrollSolutions = lazy(() => import("./Components/Services/HrPayrollSolutions.jsx"));
const ProjectManagementServices = lazy(() => import("./Components/Services/ProjectManagementServices.jsx"));
const TrainingDevelopment = lazy(() => import("./Components/Services/TrainingDevelopment.jsx"));
const Oracle = lazy(() => import("./Components/Services/Oracle.jsx"));
const ProfessionalPage = lazy(() => import("./Components/Services/ProfessionalPage.jsx"));
const Cybersecurity = lazy(() => import("./Components/Services/Cyber.jsx"));
const AiMl = lazy(() => import("./Components/Services/AIML.jsx"));
const DataScience = lazy(() => import("./Components/Services/DataScience.jsx"));



/* 🔥 GLOBAL SCROLL FIX */
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      window.setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 0);
      return;
    }

    window.scrollTo(0, 0); // always go to top
  }, [pathname, hash]);

  return null;
}



/* MAIN CONTENT */
function AppContent() {
  const location = useLocation();
  const hideLayout = location.pathname.startsWith("/admin");

  return (
    <div className="app-shell">
      {!hideLayout && <Navbar />}

      <main className="app-main">
        <Suspense fallback={<div className="route-loading-shell" aria-hidden="true" />}>
          <Routes>

          {/* Public */}
          <Route path="/" element={<Dashboard />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/blogs/:slug" element={<BlogPost />} />
          <Route path="/services" element={<PublicServices />} />
          <Route path="/products" element={<Products />} />
          <Route path="/terms-of-use" element={<TermsOfUse />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />

          {/* Careers */}
          <Route path="/careers" element={<Careers />} />
          <Route path="/careers/:id" element={<JobDetails />} />

          {/* Service Pages */}
          <Route path="/services/application-development" element={<Application />} />
          <Route path="/services/testing-automation" element={<Testing />} />
          <Route path="/services/maintainance-support" element={<Maintainance />} />
          <Route path="/services/web-development" element={<WebPage />} />
          <Route path="/services/mobile-app-development" element={<MobilePage />} />
          <Route path="/services/sap-solutions" element={<SAP />} />
          <Route path="/services/cloud-solutions" element={<CloudSolutions />} />
          <Route path="/services/ui-ux-design" element={<UiUxDesign />} />
          <Route path="/services/ecommerce-solutions" element={<EcommerceSolutions />} />
          <Route path="/services/digital-marketing" element={<DigitalMarketing />} />
          <Route path="/services/hr-payroll-solutions" element={<HrPayrollSolutions />} />
          <Route path="/services/project-management" element={<ProjectManagementServices />} />
          <Route path="/services/training-development" element={<TrainingDevelopment />} />
          <Route path="/services/oracle-solutions" element={<Oracle />} />
          <Route path="/services/microsoft-solutions" element={<Microsoft />} />
          <Route path="/services/cyber-security" element={<Cybersecurity />} />
          <Route path="/services/ai-ml" element={<AiMl />} />
          <Route path="/services/data-science" element={<DataScience />} />
          <Route path="/services/professional-services" element={<ProfessionalPage />} />

          {/* Admin Login */}
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/admin-forgot-password" element={<AdminForgotPassword />} />

          {/* Admin Panel */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<DashboardHome />} />
            <Route path="services" element={<Navigate to="/admin" replace />} />
            <Route path="demo-leads" element={<DemoLeads />} />
            <Route path="messages" element={<ContactMessages />} />
            <Route path="jobs" element={<AdminJobs />} />
            <Route path="applications" element={<Applications />} />
            <Route path="interviews" element={<Interviews />} />
            <Route path="interview-feedback" element={<InterviewFeedback />} />
            <Route path="reports" element={<Navigate to="/admin" replace />} />
            <Route path="settings" element={<Navigate to="/admin/users" replace />} />
            <Route path="/admin/users" element={<AdminUsers />} />
            <Route path="profile" element={<AdminInfoPage type="profile" />} />
            <Route path="change-password" element={<AdminInfoPage type="password" />} />
          </Route>

        </Routes>
        </Suspense>
      </main>

      {!hideLayout && (
        <Suspense fallback={null}>
          <ChatWidget />
        </Suspense>
      )}
      {!hideLayout && <Footer />}
    </div>
  );
}



/* APP ROOT */
const App = () => {
  return (
    <Router>
      <ScrollToTop /> {/* 🔥 GLOBAL FIX */}
      <AppContent />
      <PublicNoticeModal />
    </Router>
  );
};

export default App;
