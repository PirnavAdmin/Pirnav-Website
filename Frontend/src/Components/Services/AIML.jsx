import ServiceDetailLayout from "./shared/ServiceDetailLayout.jsx";
import { AIML_SERVICE_CONFIG } from "./ai-ml/aiMlData.js";

function AiMl() {
  return <ServiceDetailLayout config={AIML_SERVICE_CONFIG} />;
}

export default AiMl;
