import ServiceDetailLayout from "./shared/ServiceDetailLayout.jsx";
import { MAINTENANCE_SERVICE_CONFIG } from "./maintenance-support/maintenanceSupportData.js";

function Maintainance() {
  return <ServiceDetailLayout config={MAINTENANCE_SERVICE_CONFIG} />;
}

export default Maintainance;
