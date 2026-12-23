import ServiceDetailLayout from "./shared/ServiceDetailLayout.jsx";
import { ORACLE_SERVICE_CONFIG } from "./oracle-solutions/oracleSolutionsData.js";

function Oracle() {
  return <ServiceDetailLayout config={ORACLE_SERVICE_CONFIG} />;
}

export default Oracle;
