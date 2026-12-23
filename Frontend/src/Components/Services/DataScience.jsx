import ServiceDetailLayout from "./shared/ServiceDetailLayout.jsx";
import { DATA_SCIENCE_SERVICE_CONFIG } from "./data-science/dataScienceData.js";

function DataScience() {
  return <ServiceDetailLayout config={DATA_SCIENCE_SERVICE_CONFIG} />;
}

export default DataScience;
