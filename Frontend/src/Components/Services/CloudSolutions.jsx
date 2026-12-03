import ServiceDetailLayout from "./shared/ServiceDetailLayout.jsx";
import { CLOUD_SERVICE_CONFIG } from "./cloud-solutions/cloudSolutionsData.js";

function CloudSolutions() {
  return <ServiceDetailLayout config={CLOUD_SERVICE_CONFIG} />;
}

export default CloudSolutions;
