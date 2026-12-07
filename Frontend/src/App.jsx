import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

import { useEffect } from "react";

/* Components */
import Navbar from "./Components/Navbar/Navbar.jsx";
import Dashboard from "./Components/Dashboard/Dashboard.jsx";
import Contact from "./Components/Dashboard/Contact.jsx";
import About from "./Components/Dashboard/about.jsx";
import Blogs from "./Components/Dashboard/Blogs.jsx";
import BlogPost from "./Components/Dashboard/BlogPost.jsx";
import Footer from "./Components/Dashboard/Footer.jsx";
import PublicServices from "./Components/Services/OurService.jsx";
import Products from "./Components/Products/Products.jsx";
import Careers from "./Components/Dashboard/Careers.jsx";
import JobDetails from "./Components/Dashboard/JobDetails.jsx";
import TermsOfUse from "./Components/Dashboard/TermsOfUse.jsx";
import PrivacyPolicy from "./Components/Dashboard/PrivacyPolicy.jsx";
import ChatWidget from "./Components/Common/ChatWidget.jsx";
import PublicNoticeModal from "./Components/Common/PublicNoticeModal.jsx";

/* Admin */
import AdminLayout from "./Components/Admin/AdminLayout.jsx";
import AdminForgotPassword from "./Components/Admin/AdminForgotPassword.jsx";
import AdminLogin from "./Components/Admin/AdminLogin.jsx";
import DashboardHome from "./Components/Admin/DashboardHome.jsx";
import ContactMessages from "./Components/Admin/ContactMessages.jsx";
import DemoLeads from "./Components/Admin/DemoLeads.jsx";
import AdminJobs from "./Components/Admin/AdminJobs.jsx";
import Applications from "./Components/Admin/Applications.jsx";
import AdminUsers from "./Components/Admin/AdminUsers.jsx";
import Interviews from "./Components/Admin/Interviews.jsx";
import InterviewFeedback from "./Components/Admin/InterviewFeedback.jsx";
import AdminInfoPage from "./Components/Admin/AdminInfoPage.jsx";

/* Sub pages */
import WebPage from "./Components/Services/WebPage.jsx";
import MobilePage from "./Components/Services/MobilePage.jsx";
import Microsoft from "./Components/Services/Microsoft.jsx";
import Application from "./Components/Services/Applicationdevelopment.jsx";
import Testing from "./Components/Services/Testing&Automation.jsx";
import Maintainance from "./Components/Services/Maintainancesupport.jsx";
import SAP from "./Components/Services/SAP.jsx";
import CloudSolutions from "./Components/Services/CloudSolutions.jsx";
import UiUxDesign from "./Components/Services/UiUxDesign.jsx";
import EcommerceSolutions from "./Components/Services/EcommerceSolutions.jsx";
import DigitalMarketing from "./Components/Services/DigitalMarketing.jsx";
import HrPayrollSolutions from "./Components/Services/HrPayrollSolutions.jsx";
import ProjectManagementServices from "./Components/Services/ProjectManagementServices.jsx";
import TrainingDevelopment from "./Components/Services/TrainingDevelopment.jsx";
import Oracle from "./Components/Services/Oracle.jsx";
import ProfessionalPage from "./Components/Services/ProfessionalPage.jsx";
import Cybersecurity from "./Components/Services/Cyber.jsx";
import AiMl from "./Components/Services/AIML.jsx";
import DataScience from "./Components/Services/DataScience.jsx";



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
      </main>

      {!hideLayout && <ChatWidget />}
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
