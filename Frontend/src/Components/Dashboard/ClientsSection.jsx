import otisLogo from "../../assets/clients/otis.png";
import cbrexLogo from "../../assets/clients/cbrex.png";
import mountstringLogo from "../../assets/clients/mountstring.png";
import stepItLogo from "../../assets/clients/step-it.png";
import hbrLogo from "../../assets/clients/hbr.png";
import talnLogo from "../../assets/clients/taln.png";
import hgssLogo from "../../assets/clients/hgss.png";
import sseLogo from "../../assets/clients/sse.png";
import nineXpertsLogo from "../../assets/clients/9xperts.png";
import tekwissenLogo from "../../assets/clients/tekwissen.png";
import aiMattersLogo from "../../assets/clients/ai-matters.png";
import maioraLogo from "../../assets/clients/maiora.png";
import deloitteLogo from "../../assets/clients/deloitte.png";
import roboxaLogo from "../../assets/clients/roboxa.png";
import simpligenceLogo from "../../assets/clients/simpliigence.png";
import stlLogo from "../../assets/clients/stl.png";
import prodigyLogo from "../../assets/clients/prodigy.png";
import magellanicloudLogo from "../../assets/clients/magellan-cloud.png";
import nextgenLogo from "../../assets/clients/nextgen.png";
import persistentLogo from "../../assets/clients/persistent.png";
import bytehubbleLogo from "../../assets/clients/bytehubble.png";
import "./ClientsSection.css";

const CLIENT_LOGOS = [
  { id: "deloitte", name: "Deloitte", alt: "Deloitte logo", src: deloitteLogo },
  { id: "persistent", name: "Persistent", alt: "Persistent logo", src: persistentLogo },
  { id: "otis", name: "OTIS", alt: "OTIS logo", src: otisLogo },
  { id: "cbrex", name: "CBREX", alt: "CBREX logo", src: cbrexLogo },
  { id: "mountstring", name: "mountstring.com", alt: "mountstring.com logo", src: mountstringLogo },
  { id: "step-it", name: "STEP IT", alt: "STEP IT logo", src: stepItLogo },
  { id: "hbr", name: "HBR", alt: "HBR logo", src: hbrLogo },
  { id: "taln", name: "TALN", alt: "TALN logo", src: talnLogo },
  { id: "hgss", name: "HGSS Solutions", alt: "HGSS Solutions logo", src: hgssLogo },
  { id: "sse", name: "SSE Shiv Software Experts", alt: "SSE Shiv Software Experts logo", src: sseLogo },
  { id: "9xperts", name: "9XPERTS Corp", alt: "9XPERTS Corp logo", src: nineXpertsLogo },
  { id: "tekwissen", name: "TEKWISSEN", alt: "TEKWISSEN logo", src: tekwissenLogo },
  { id: "ai-matters", name: "AI Matters", alt: "AI Matters logo", src: aiMattersLogo },
  { id: "maiora", name: "maiora", alt: "maiora logo", src: maioraLogo },
  { id: "roboxa", name: "Roboxa", alt: "Roboxa logo", src: roboxaLogo },
  { id: "simpligence", name: "Simpligence", alt: "Simpligence logo", src: simpligenceLogo },
  { id: "stl", name: "STL", alt: "STL logo", src: stlLogo },
  { id: "prodigy", name: "Prodigy", alt: "Prodigy logo", src: prodigyLogo },
  { id: "magellanicloud", name: "Magellanic Cloud", alt: "Magellanic Cloud logo", src: magellanicloudLogo },
  { id: "nextgen", name: "NextGen Innovation Labs", alt: "NextGen Innovation Labs logo", src: nextgenLogo },
  { id: "bytehubble", name: "ByteHubble", alt: "ByteHubble logo", src: bytehubbleLogo },
];

export default function ClientsSection() {
  return (
    <section className="cd-clients-section" aria-labelledby="clients-heading">
      <div className="cd-container cd-clients-shell">
        <div className="cd-clients-intro">
          <span className="cd-kicker cd-kicker--light">OUR CLIENTS</span>
          <h2 id="clients-heading" className="cd-clients-title">
            Trusted by
            <br />
            Industry Leaders
          </h2>
        </div>

        <div className="cd-clients-marquee">
          <div className="cd-clients-track" role="list" aria-label="Client organizations">
            {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((client, index) => {
              const isDuplicate = index >= CLIENT_LOGOS.length;
              return (
                <div
                  key={`${client.id}-${index}`}
                  className="clients-logo-item"
                  role={isDuplicate ? undefined : "listitem"}
                  aria-hidden={isDuplicate ? "true" : undefined}
                >
                  <img
                    src={client.src}
                    alt={isDuplicate ? "" : client.alt}
                    className="clients-logo-img"
                    loading="eager"
                    decoding="async"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
