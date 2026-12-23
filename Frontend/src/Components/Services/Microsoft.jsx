import ServiceDetailLayout from "./shared/ServiceDetailLayout.jsx";
import { MICROSOFT_SERVICE_CONFIG } from "./microsoft-solutions/microsoftSolutionsData.js";

function Microsoft() {
  return <ServiceDetailLayout config={MICROSOFT_SERVICE_CONFIG} />;
}

export default Microsoft;
