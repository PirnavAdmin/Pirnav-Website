import { useEffect, useRef, useState } from "react";
import { MapPin } from "lucide-react";

const DEG2RAD = Math.PI / 180;

// Verified PIRNAV office locations from Contact.jsx
const PIRNAV_OFFICES = [
  {
    id: "india",
    country: "India",
    badge: "Corporate Office",
    city: "Madhapur, Hyderabad",
    lat: 17.4486,
    lon: 78.3908,
  },
  {
    id: "usa",
    country: "USA",
    badge: "Sales Office",
    city: "West Hartford, Connecticut",
    lat: 41.762,
    lon: -72.742,
  },
];

// Secondary regional connectivity waypoints (no fabricated office claims)
const NETWORK_ARCS = [
  { from: { lat: 17.4486, lon: 78.3908 }, to: { lat: 41.762, lon: -72.742 }, primary: true },
  { from: { lat: 17.4486, lon: 78.3908 }, to: { lat: 51.5074, lon: -0.1278 }, primary: false },
  { from: { lat: 17.4486, lon: 78.3908 }, to: { lat: 1.3521, lon: 103.8198 }, primary: false },
  { from: { lat: 41.762, lon: -72.742 }, to: { lat: 37.7749, lon: -122.4194 }, primary: false },
  { from: { lat: 51.5074, lon: -0.1278 }, to: { lat: 41.762, lon: -72.742 }, primary: false },
];

// Compact land-mass bounding polygons/ellipses in [lat, lon] to give realistic continental dot density
const CONTINENT_BLOBS = [
  // North America
  [48, -104, 18, 24],
  [38, -96, 12, 22],
  [58, -118, 12, 22],
  [22, -100, 9, 10],
  // South America
  [-8, -60, 14, 14],
  [-24, -62, 14, 10],
  [-40, -68, 10, 6],
  // Europe
  [50, 12, 10, 18],
  [60, 18, 8, 14],
  // Africa
  [18, 16, 15, 22],
  [0, 24, 14, 15],
  [-20, 24, 12, 11],
  // Asia & India
  [54, 72, 15, 34],
  [56, 114, 14, 24],
  [34, 104, 14, 22],
  [21, 78, 11, 10],
  [14, 102, 10, 10],
  [24, 46, 10, 12],
  // Australia
  [-25, 134, 10, 16],
];

function isLandApprox(lat, lon) {
  for (let i = 0; i < CONTINENT_BLOBS.length; i += 1) {
    const [cLat, cLon, rLat, rLon] = CONTINENT_BLOBS[i];
    const dLat = (lat - cLat) / rLat;
    const dLon = (lon - cLon) / rLon;
    if (dLat * dLat + dLon * dLon <= 1) return true;
  }
  return false;
}

function latLonToVec3(lat, lon) {
  const phi = (90 - lat) * DEG2RAD;
  const theta = (lon + 180) * DEG2RAD;
  return {
    x: -Math.sin(phi) * Math.cos(theta),
    y: Math.cos(phi),
    z: Math.sin(phi) * Math.sin(theta),
  };
}

function buildGlobeDots() {
  const dots = [];
  const samples = 950;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < samples; i += 1) {
    const y = 1 - (i / (samples - 1)) * 2;
    const radius = Math.sqrt(1 - y * y);
    const theta = goldenAngle * i;
    const x = Math.cos(theta) * radius;
    const z = Math.sin(theta) * radius;
    const lat = Math.asin(y) / DEG2RAD;
    const lon = Math.atan2(z, -x) / DEG2RAD - 180;
    const normLon = ((lon + 540) % 360) - 180;
    const land = isLandApprox(lat, normLon);
    if (land || i % 3 === 0) {
      dots.push({ x, y, z, land });
    }
  }
  return dots;
}

const GLOBE_DOTS = buildGlobeDots();

function rotatePoint(p, yaw, pitch) {
  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);
  const x1 = p.x * cosY - p.z * sinY;
  const z1 = p.x * sinY + p.z * cosY;

  const cosP = Math.cos(pitch);
  const sinP = Math.sin(pitch);
  const y2 = p.y * cosP - z1 * sinP;
  const z2 = p.y * sinP + z1 * cosP;

  return { x: x1, y: y2, z: z2 };
}

function slerpVec(a, b, t) {
  const dot = Math.max(-1, Math.min(1, a.x * b.x + a.y * b.y + a.z * b.z));
  const omega = Math.acos(dot);
  if (omega < 0.001) return a;
  const sinOmega = Math.sin(omega);
  const s0 = Math.sin((1 - t) * omega) / sinOmega;
  const s1 = Math.sin(t * omega) / sinOmega;
  const lift = 1 + Math.sin(t * Math.PI) * 0.18;
  return {
    x: (a.x * s0 + b.x * s1) * lift,
    y: (a.y * s0 + b.y * s1) * lift,
    z: (a.z * s0 + b.z * s1) * lift,
  };
}

export default function AboutGlobe({ prefersReducedMotion = false }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const isVisibleRef = useRef(true);
  const isDraggingRef = useRef(false);
  const dragStartRef = useRef({ x: 0, y: 0, yaw: 0, pitch: 0 });
  const pointerDownRef = useRef(false);
  const yawRef = useRef(-1.05); // Start oriented toward India / Atlantic / USA corridor
  const pitchRef = useRef(0.32);
  const velRef = useRef({ yaw: 0, pitch: 0 });
  const lastInteractRef = useRef(0);
  const targetOfficeRef = useRef(null);

  const [activeOfficeId, setActiveOfficeId] = useState("india");
  const [canvasFailed] = useState(() => {
    if (typeof document === "undefined") return false;
    try {
      return !document.createElement("canvas").getContext("2d");
    } catch {
      return true;
    }
  });

  const activeOffice =
    PIRNAV_OFFICES.find((o) => o.id === activeOfficeId) || PIRNAV_OFFICES[0];

  const focusOffice = (office) => {
    setActiveOfficeId(office.id);
    const targetYaw = -(office.lon + 90) * DEG2RAD;
    const targetPitch = Math.max(-0.65, Math.min(0.65, office.lat * DEG2RAD * 0.65));
    targetOfficeRef.current = { yaw: targetYaw, pitch: targetPitch };
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.1 }
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    let ctx = null;
    try {
      ctx = canvas.getContext("2d");
    } catch {
      return undefined;
    }
    if (!ctx) return undefined;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      if (!containerRef.current || !canvas) return;
      const rect = containerRef.current.getBoundingClientRect();
      const size = Math.max(260, Math.min(rect.width, 480));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = size;
      height = size;
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
      canvas.style.width = `${size}px`;
      canvas.style.height = `${size}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const renderFrame = (now) => {
      if (isVisibleRef.current && width > 0) {
        if (!prefersReducedMotion) {
          if (targetOfficeRef.current) {
            const dy = targetOfficeRef.current.yaw - yawRef.current;
            const dp = targetOfficeRef.current.pitch - pitchRef.current;
            yawRef.current += dy * 0.08;
            pitchRef.current += dp * 0.08;
            if (Math.abs(dy) < 0.01 && Math.abs(dp) < 0.01) {
              targetOfficeRef.current = null;
              lastInteractRef.current = Date.now();
            }
          } else if (!isDraggingRef.current) {
            yawRef.current += velRef.current.yaw;
            pitchRef.current = Math.max(
              -0.75,
              Math.min(0.75, pitchRef.current + velRef.current.pitch)
            );
            velRef.current.yaw *= 0.94;
            velRef.current.pitch *= 0.94;

            if (Date.now() - lastInteractRef.current > 1200) {
              yawRef.current += 0.0024;
            }
          }
        }

        const cx = width / 2;
        const cy = height / 2;
        const r = width * 0.39;

        ctx.clearRect(0, 0, width, height);

        // Soft ambient globe aura
        const aura = ctx.createRadialGradient(cx, cy, r * 0.25, cx, cy, r * 1.18);
        aura.addColorStop(0, "rgba(11, 114, 134, 0.14)");
        aura.addColorStop(0.65, "rgba(109, 199, 211, 0.07)");
        aura.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 1.18, 0, Math.PI * 2);
        ctx.fill();

        // Sphere base fill with subtle shading
        const sphereGrad = ctx.createRadialGradient(
          cx - r * 0.28,
          cy - r * 0.28,
          r * 0.12,
          cx,
          cy,
          r
        );
        sphereGrad.addColorStop(0, "#ffffff");
        sphereGrad.addColorStop(0.65, "#eef7f9");
        sphereGrad.addColorStop(1, "#dcecf0");
        ctx.fillStyle = sphereGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = "rgba(11, 114, 134, 0.22)";
        ctx.lineWidth = 1.25;
        ctx.stroke();

        // Dotted 3D Earth points
        const yaw = yawRef.current;
        const pitch = pitchRef.current;

        for (let i = 0; i < GLOBE_DOTS.length; i += 1) {
          const d = GLOBE_DOTS[i];
          const p = rotatePoint(d, yaw, pitch);
          if (p.z < -0.12) continue;

          const depth = (p.z + 1) / 2;
          const sx = cx + p.x * r;
          const sy = cy - p.y * r;
          const radius = d.land ? 1.35 + depth * 1.1 : 0.75 + depth * 0.45;
          const alpha = d.land ? 0.28 + depth * 0.62 : 0.08 + depth * 0.16;

          ctx.fillStyle = d.land
            ? `rgba(11, 114, 134, ${alpha.toFixed(2)})`
            : `rgba(82, 104, 121, ${alpha.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(sx, sy, radius, 0, Math.PI * 2);
          ctx.fill();
        }

        // Animated curved great-circle connection arcs
        const pulseT = prefersReducedMotion ? 0.5 : (now * 0.00035) % 1;
        NETWORK_ARCS.forEach((arc, idx) => {
          const va = latLonToVec3(arc.from.lat, arc.from.lon);
          const vb = latLonToVec3(arc.to.lat, arc.to.lon);
          const steps = 28;
          ctx.beginPath();
          let started = false;

          for (let s = 0; s <= steps; s += 1) {
            const pt = slerpVec(va, vb, s / steps);
            const rp = rotatePoint(pt, yaw, pitch);
            if (rp.z < -0.05) {
              started = false;
              continue;
            }
            const sx = cx + rp.x * r;
            const sy = cy - rp.y * r;
            if (!started) {
              ctx.moveTo(sx, sy);
              started = true;
            } else {
              ctx.lineTo(sx, sy);
            }
          }

          ctx.strokeStyle = arc.primary
            ? "rgba(11, 114, 134, 0.72)"
            : "rgba(11, 114, 134, 0.28)";
          ctx.lineWidth = arc.primary ? 1.8 : 1.1;
          ctx.stroke();

          // Traveling pulse node along the arc
          if (!prefersReducedMotion) {
            const localT = (pulseT + idx * 0.22) % 1;
            const pPos = rotatePoint(slerpVec(va, vb, localT), yaw, pitch);
            if (pPos.z >= 0) {
              const px = cx + pPos.x * r;
              const py = cy - pPos.y * r;
              ctx.fillStyle = arc.primary ? "#0fa3b1" : "rgba(15, 163, 177, 0.75)";
              ctx.beginPath();
              ctx.arc(px, py, arc.primary ? 3.4 : 2.3, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        });

        // Verified India & USA office markers
        PIRNAV_OFFICES.forEach((office) => {
          const vec = latLonToVec3(office.lat, office.lon);
          const rp = rotatePoint(vec, yaw, pitch);
          if (rp.z < -0.05) return;

          const sx = cx + rp.x * r;
          const sy = cy - rp.y * r;
          const isSelected = office.id === activeOfficeId;
          const pulse = prefersReducedMotion
            ? 0.5
            : (Math.sin(now * 0.004 + (office.id === "usa" ? 1.5 : 0)) + 1) / 2;

          // Outer glow ring
          ctx.strokeStyle = `rgba(11, 114, 134, ${(0.25 + pulse * 0.45).toFixed(2)})`;
          ctx.lineWidth = isSelected ? 2 : 1.4;
          ctx.beginPath();
          ctx.arc(sx, sy, (isSelected ? 9 : 7) + pulse * 4, 0, Math.PI * 2);
          ctx.stroke();

          // Core marker dot
          ctx.fillStyle = isSelected ? "#0b7286" : "#0b1f2b";
          ctx.beginPath();
          ctx.arc(sx, sy, isSelected ? 5 : 4, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#ffffff";
          ctx.beginPath();
          ctx.arc(sx, sy, 1.8, 0, Math.PI * 2);
          ctx.fill();

          // Crisp marker label
          ctx.font = "700 12px 'Segoe UI', Arial, sans-serif";
          const label = office.country;
          const tw = ctx.measureText(label).width;
          const lx = Math.max(8, Math.min(width - tw - 20, sx + 10));
          const ly = Math.max(20, Math.min(height - 12, sy - 6));

          ctx.fillStyle = isSelected ? "#0b1f2b" : "rgba(255, 255, 255, 0.94)";
          ctx.strokeStyle = "rgba(11, 114, 134, 0.35)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(lx - 6, ly - 13, tw + 12, 20, 6);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = isSelected ? "#ffffff" : "#0b1f2b";
          ctx.fillText(label, lx, ly + 1);
        });
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [activeOfficeId, prefersReducedMotion]);

  const handlePointerDown = (e) => {
    pointerDownRef.current = true;
    targetOfficeRef.current = null;
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      yaw: yawRef.current,
      pitch: pitchRef.current,
    };
    velRef.current = { yaw: 0, pitch: 0 };
    lastInteractRef.current = Date.now();
  };

  const handlePointerMove = (e) => {
    if (!pointerDownRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    if (!isDraggingRef.current && Math.abs(dx) > 4) {
      isDraggingRef.current = true;
    }
    if (!isDraggingRef.current) return;

    const nextYaw = dragStartRef.current.yaw + dx * 0.0075;
    const nextPitch = Math.max(
      -0.75,
      Math.min(0.75, dragStartRef.current.pitch + dy * 0.005)
    );
    velRef.current = {
      yaw: (nextYaw - yawRef.current) * 0.5,
      pitch: (nextPitch - pitchRef.current) * 0.5,
    };
    yawRef.current = nextYaw;
    pitchRef.current = nextPitch;
    lastInteractRef.current = Date.now();
  };

  const handlePointerEnd = () => {
    pointerDownRef.current = false;
    isDraggingRef.current = false;
    lastInteractRef.current = Date.now();
  };

  return (
    <div className="cd-globe-wrap" ref={containerRef}>
      <div className="cd-globe-stage">
        {canvasFailed ? (
          <div className="cd-globe-fallback" role="img" aria-label="PIRNAV Global Network connecting India and USA">
            <div className="cd-globe-fallback-ring" />
            <span>India &harr; USA Global Network</span>
          </div>
        ) : (
          <canvas
            ref={canvasRef}
            className="cd-globe-canvas"
            aria-label="Interactive 3D global delivery network connecting PIRNAV offices in India and USA"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            onPointerLeave={handlePointerEnd}
          />
        )}
      </div>

      {/* Interactive India & USA Office Selector / Location Card */}
      <div className="cd-globe-offices" role="tablist" aria-label="PIRNAV Global Offices">
        {PIRNAV_OFFICES.map((office) => {
          const isActive = office.id === activeOfficeId;
          return (
            <button
              key={office.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`cd-globe-office-pill${isActive ? " is-active" : ""}`}
              onClick={() => focusOffice(office)}
              onMouseEnter={() => setActiveOfficeId(office.id)}
            >
              <MapPin size={14} aria-hidden="true" />
              <span>{office.country}</span>
            </button>
          );
        })}
      </div>

      <div className="cd-globe-info-card" role="tabpanel" aria-label={`${activeOffice.country} office details`}>
        <span className="cd-globe-info-badge">{activeOffice.badge}</span>
        <strong>{activeOffice.city}</strong>
        <span>{activeOffice.country}</span>
      </div>
    </div>
  );
}
