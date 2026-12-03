import ServiceDetailLayout from "./shared/ServiceDetailLayout.jsx";
import { SAP_SERVICE_CONFIG } from "./sap-solutions/sapSolutionsData.js";

function SAP() {
  return <ServiceDetailLayout config={SAP_SERVICE_CONFIG} />;
}

export default SAP;
