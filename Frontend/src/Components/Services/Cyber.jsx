import ServiceDetailLayout from "./shared/ServiceDetailLayout.jsx";
import { CYBER_SERVICE_CONFIG } from "./cyber-security/cyberSecurityData.js";

function Cybersecurity() {
  return <ServiceDetailLayout config={CYBER_SERVICE_CONFIG} />;
}

export default Cybersecurity;
