import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Award, ChevronLeft, ChevronRight, Handshake, Layers, Users } from "lucide-react";
import { blogPosts } from "./blogData";

gsap.registerPlugin(ScrollTrigger);

const MotionDiv = motion.div;
const BLOG_AUTOPLAY_MS = 5000;

const COUNTER_ITEMS = [
  {
    value: "10+",
    numeric: 10,
    suffix: "+",
    label: "Projects Delivered",
    detail: "Projects completed across web, cloud and business systems.",
    icon: Layers,
  },
  {
    value: "10+",
    numeric: 10,
    suffix: "+",
    label: "Happy Clients",
    detail: "Clients supported with clear communication and steady work.",
    icon: Handshake,
  },
  {
    value: "100+",
    numeric: 100,
    suffix: "+",
    label: "Team Members",
    detail: "Team members working across development, testing and support.",
    icon: Users,
  },
  {
    value: "10+",
    numeric: 10,
    suffix: "+",
    label: "Years of Experience",
    detail: "Years of experience in business technology services.",
    icon: Award,
  },
];

const blogSlideVariants = {
  enter: (dir) => ({
    opacity: 0,
    x: dir >= 0 ? 28 : -28,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (dir) => ({
    opacity: 0,
    x: dir >= 0 ? -24 : 24,
  }),
};

export default function SnapshotBlogsSection({ prefersReducedMotion = false }) {
  const sectionRef = useRef(null);
  const snapshotRef = useRef(null);

  const [activeBlogIndex, setActiveBlogIndex] = useState(0);
  const [slideDir, setSlideDir] = useState(1);
  const [timerEpoch, setTimerEpoch] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const [isKeyboardPaused, setIsKeyboardPaused] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(
    typeof document === "undefined" ? true : document.visibilityState === "visible"
  );

  const currentBlog = blogPosts[activeBlogIndex] || blogPosts[0];
  const isAutoplayActive =
    !isKeyboardPaused &&
    isInView &&
    isTabVisible &&
    !prefersReducedMotion &&
    blogPosts.length > 1;

  useEffect(() => {
    const handleVisibility = () => {
      setIsTabVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isAutoplayActive) return undefined;

    const intervalId = window.setInterval(() => {
      setSlideDir(1);
      setActiveBlogIndex((prev) => (prev + 1) % blogPosts.length);
    }, BLOG_AUTOPLAY_MS);

    return () => window.clearInterval(intervalId);
  }, [isAutoplayActive, timerEpoch]);

  useEffect(() => {
    const section = sectionRef.current;
    const snap = snapshotRef.current;
    if (!section || !snap || prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const cols = snap.querySelectorAll(".cd-snapshot-col");
      const labels = snap.querySelectorAll(".cd-snapshot-label");
      const valueEls = snap.querySelectorAll(".cd-snapshot-value");
      const blogPanel = section.querySelector(".cd-blogs-panel");

      gsap.fromTo(
        cols,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.09,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: snap,
            start: "top 86%",
            once: true,
          },
        }
      );

      if (labels.length) {
        gsap.fromTo(
          labels,
          { y: 10, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            delay: 0.14,
            stagger: 0.09,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: snap,
              start: "top 86%",
              once: true,
            },
          }
        );
      }

      valueEls.forEach((el, idx) => {
        const item = COUNTER_ITEMS[idx];
        if (!item) return;
        const counterObj = { val: 0 };

        gsap.to(counterObj, {
          val: item.numeric,
          duration: 1.25,
          delay: idx * 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: snap,
            start: "top 86%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(counterObj.val)}${item.suffix}`;
          },
        });
      });

      if (blogPanel) {
        gsap.fromTo(
          blogPanel,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: blogPanel,
              start: "top 86%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const handlePrevBlog = useCallback(() => {
    setSlideDir(-1);
    setActiveBlogIndex((prev) => (prev - 1 + blogPosts.length) % blogPosts.length);
    setTimerEpoch((prev) => prev + 1);
  }, []);

  const handleNextBlog = useCallback(() => {
    setSlideDir(1);
    setActiveBlogIndex((prev) => (prev + 1) % blogPosts.length);
    setTimerEpoch((prev) => prev + 1);
  }, []);

  return (
    <section
      id="blogs"
      ref={sectionRef}
      className="cd-snapshot-blogs"
      aria-labelledby="home-snapshot-heading"
    >
      <div className="cd-container cd-snapshot-blogs-grid">
        <div className="cd-snapshot-panel" ref={snapshotRef}>
          <span className="cd-kicker">COMPANY SNAPSHOT</span>
          <h2 id="home-snapshot-heading" className="cd-sr-only">
            Company Snapshot
          </h2>
          <div className="cd-snapshot-metrics">
            {COUNTER_ITEMS.map((item, index) => {
              const Icon = item.icon;
              return (
                <article key={item.label} className="cd-snapshot-col" title={item.detail}>
                  {index > 0 && <span className="cd-snapshot-divider" aria-hidden="true" />}
                  <span className="cd-snapshot-icon-wrap" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <strong className="cd-snapshot-value">{item.value}</strong>
                  <span className="cd-snapshot-label">{item.label}</span>
                </article>
              );
            })}
          </div>
        </div>

        <div className="cd-blogs-panel" aria-labelledby="home-blogs-heading">
          <div className="cd-blogs-head">
            <div>
              <span className="cd-kicker">BLOGS &amp; INSIGHTS</span>
              <h2 id="home-blogs-heading" className="cd-sr-only">
                Blogs and Insights
              </h2>
            </div>

            <div className="cd-blogs-head-actions">
              <button
                type="button"
                className="cd-ps-sr-pause"
                onClick={() => setIsKeyboardPaused((prev) => !prev)}
                aria-pressed={isKeyboardPaused}
              >
                {isKeyboardPaused
                  ? "Resume automatic blog switching"
                  : "Pause automatic blog switching"}
              </button>

              <button
                type="button"
                className="cd-circle-btn cd-circle-btn--sm"
                onClick={handlePrevBlog}
                aria-label="Previous blog insight"
              >
                <ChevronLeft size={15} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="cd-circle-btn cd-circle-btn--sm"
                onClick={handleNextBlog}
                aria-label="Next blog insight"
              >
                <ChevronRight size={15} aria-hidden="true" />
              </button>
              <Link to="/blogs" className="cd-blogs-view-all cd-arrow-cta">
                <span>View All</span>
                <ArrowRight size={14} className="cd-arrow-icon" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {currentBlog && (
            <div className="cd-blog-stage">
              <AnimatePresence mode="wait" custom={slideDir}>
                <MotionDiv
                  key={currentBlog.slug}
                  custom={slideDir}
                  variants={prefersReducedMotion ? undefined : blogSlideVariants}
                  initial={prefersReducedMotion ? false : "enter"}
                  animate="center"
                  exit={prefersReducedMotion ? { opacity: 0 } : "exit"}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.3, ease: "easeOut" }}
                  className="cd-blog-card"
                >
                  <Link to={`/blogs/${currentBlog.slug}`} className="cd-blog-media">
                    <img
                      src={currentBlog.image}
                      alt={currentBlog.title}
                      loading="lazy"
                      decoding="async"
                    />
                  </Link>
                  <div className="cd-blog-body">
                    <span className="cd-blog-cat">{currentBlog.category}</span>
                    <h3>
                      <Link to={`/blogs/${currentBlog.slug}`}>{currentBlog.title}</Link>
                    </h3>
                    <p>{currentBlog.description}</p>
                    <span className="cd-blog-meta">{currentBlog.readTime}</span>
                  </div>
                  <Link
                    to={`/blogs/${currentBlog.slug}`}
                    className="cd-service-arrow-link"
                    aria-label={`Read ${currentBlog.title}`}
                  >
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </MotionDiv>
              </AnimatePresence>

              {!prefersReducedMotion && (
                <span
                  key={`${currentBlog.slug}-${timerEpoch}`}
                  className={`cd-blog-progress${isAutoplayActive ? " is-running" : ""}`}
                  aria-hidden="true"
                />
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
