import ServiceDetailLayout from "./shared/ServiceDetailLayout.jsx";
import { PROFESSIONAL_SERVICE_CONFIG } from "./professional-services/professionalServicesData.js";

function ProfessionalPage() {
  return <ServiceDetailLayout config={PROFESSIONAL_SERVICE_CONFIG} />;
}

export default ProfessionalPage;
