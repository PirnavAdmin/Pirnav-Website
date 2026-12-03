import ServiceDetailLayout from "./shared/ServiceDetailLayout.jsx";
import { MOBILE_SERVICE_CONFIG } from "./mobile-development/mobileDevelopmentData.js";

function MobilePage() {
  return <ServiceDetailLayout config={MOBILE_SERVICE_CONFIG} />;
}

export default MobilePage;
