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
import simpligenceLogo from "../../assets/clients/simpligence.png";
import stlLogo from "../../assets/clients/stl.png";
import prodigyLogo from "../../assets/clients/prodigy.png";
import magellanicloudLogo from "../../assets/clients/magellanicloud.png";
import nextgenLogo from "../../assets/clients/nextgen.png";
import persistentLogo from "../../assets/clients/persistent.png";
import bytehubbleLogo from "../../assets/clients/bytehubble.png";
import "./ClientsSection.css";

export const CLIENT_LOGOS = [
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
  { id: "deloitte", name: "Deloitte", alt: "Deloitte logo", src: deloitteLogo },
  { id: "roboxa", name: "Roboxa", alt: "Roboxa logo", src: roboxaLogo, darkTile: true },
  { id: "simpligence", name: "Simpligence", alt: "Simpligence logo", src: simpligenceLogo },
  { id: "stl", name: "STL", alt: "STL logo", src: stlLogo },
  { id: "prodigy", name: "Prodigy", alt: "Prodigy logo", src: prodigyLogo },
  { id: "magellanicloud", name: "Magellanic Cloud", alt: "Magellanic Cloud logo", src: magellanicloudLogo, darkTile: true },
  { id: "nextgen", name: "NextGen Innovation Labs", alt: "NextGen Innovation Labs logo", src: nextgenLogo },
  { id: "persistent", name: "Persistent", alt: "Persistent logo", src: persistentLogo },
  { id: "bytehubble", name: "ByteHubble", alt: "ByteHubble logo", src: bytehubbleLogo },
];

export default function ClientsSection() {
  return (
    <section
      className="tech-strip-section clients-section fade-up"
      aria-labelledby="clients-section-heading"
    >
      <div className="clients-header">
        <span className="clients-kicker">
          <span className="clients-kicker__line" aria-hidden="true" />
          <span>OUR CLIENTS</span>
        </span>
        <h2 id="clients-section-heading">Trusted by Growing Businesses</h2>
        <p>Technology, staffing and business services organisations.</p>
      </div>

      <div className="tech-strip-shell">
        <div
          className="tech-strip-scroll"
          role="region"
          aria-label="Client logos"
        >
          <div className="tech-strip-track" role="list" aria-label="Our clients">
            {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((client, index) => {
              const isDuplicate = index >= CLIENT_LOGOS.length;
              return (
                <div
                  key={`${client.id}-${index}`}
                  className={`tech-strip-card clients-card ${
                    client.darkTile ? "clients-card--dark" : ""
                  }`}
                  role={isDuplicate ? undefined : "listitem"}
                  aria-hidden={isDuplicate ? "true" : undefined}
                  tabIndex={isDuplicate ? -1 : 0}
                >
                  <img
                    src={client.src}
                    alt={isDuplicate ? "" : client.alt}
                    className="clients-logo-img"
                    loading="lazy"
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
