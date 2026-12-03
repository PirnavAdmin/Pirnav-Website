import ServiceDetailLayout from "./shared/ServiceDetailLayout.jsx";
import { WEB_SERVICE_CONFIG } from "./web-development/webDevelopmentData.js";

function WebPage() {
  return <ServiceDetailLayout config={WEB_SERVICE_CONFIG} />;
}

export default WebPage;
