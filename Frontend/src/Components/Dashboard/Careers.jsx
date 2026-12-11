import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  Code2,
  GraduationCap,
  Layers,
  MapPin,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Target,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import "./Careers.css";
import { buildApiUrl } from "../../config/api";
import careersHeroTeamImg from "../../assets/careers-hero-team.jpg";
import {
  formatJobTypeLabel,
  splitJobSkills,
  stripFormattingMarkers,
} from "./jobUtils";

const JOBS_PUBLIC_API = buildApiUrl("Jobs/public");

const culturePillars = [
  {
    title: "Learn",
    text: "Keep building your skills with new technologies and real projects.",
    icon: GraduationCap,
  },
  {
    title: "Grow",
    text: "Take on meaningful challenges and advance your career.",
    icon: TrendingUp,
  },
  {
    title: "Make an Impact",
    text: "Contribute to solutions that create real value for businesses and people.",
    icon: Target,
  },
];

const getRoleIcon = (jobTitle = "", department = "") => {
  const haystack = `${jobTitle} ${department}`.toLowerCase();
  if (/qa|test|automation|quality|security/.test(haystack)) return ShieldCheck;
  if (/hr|human|people|recruit|talent|operations/.test(haystack)) return Users;
  if (/data|ai|ml|analytics|bi/.test(haystack)) return BarChart3;
  if (/product|design|ui|ux|manager/.test(haystack)) return Layers;
  if (/react|developer|engineer|stack|software|backend|frontend|java|dotnet/.test(haystack)) {
    return Code2;
  }
  return Briefcase;
};

const formatSummary = (text = "") => {
  const cleaned = stripFormattingMarkers(text);
  if (!cleaned) {
    return "Join our team and build scalable digital solutions alongside colleagues who care about quality.";
  }
  if (cleaned.length <= 135) return cleaned;
  return `${cleaned.slice(0, 132).trim()}...`;
};

const Careers = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("all");
  const [jobTypeFilter, setJobTypeFilter] = useState("all");
  const [experienceFilter, setExperienceFilter] = useState("all");

  const navigate = useNavigate();

  const fetchJobs = useCallback(async () => {
    setLoading(true);
    setFetchError("");

    try {
      const response = await fetch(JOBS_PUBLIC_API, {
        headers: {
          "ngrok-skip-browser-warning": "true",
        },
      });

      if (!response.ok) {
        throw new Error("Unable to load job openings right now.");
      }

      const data = await response.json();

      if (Array.isArray(data)) {
        setJobs(data);
      } else if (data?.$values) {
        setJobs(data.$values);
      } else {
        setJobs([]);
      }
    } catch (error) {
      console.error(error);
      setJobs([]);
      setFetchError("Unable to load job openings right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  const filterOptions = useMemo(() => {
    const locations = new Set();
    const jobTypes = new Set();
    const experiences = new Set();

    jobs.forEach((job) => {
      if (job.workLocation?.trim()) locations.add(job.workLocation.trim());
      if (job.jobType?.trim()) jobTypes.add(job.jobType.trim().toLowerCase());
      if (job.experience?.trim()) experiences.add(job.experience.trim());
    });

    return {
      locations: Array.from(locations),
      jobTypes: Array.from(jobTypes),
      experiences: Array.from(experiences),
    };
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return jobs.filter((job) => {
      if (locationFilter !== "all" && (job.workLocation || "").trim() !== locationFilter) {
        return false;
      }

      if (
        jobTypeFilter !== "all" &&
        (job.jobType || "").trim().toLowerCase() !== jobTypeFilter
      ) {
        return false;
      }

      if (experienceFilter !== "all" && (job.experience || "").trim() !== experienceFilter) {
        return false;
      }

      if (!query) return true;

      const haystack = [
        job.jobTitle,
        job.department,
        job.workLocation,
        job.jobDescription,
        job.mandatorySkills,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [jobs, searchTerm, locationFilter, jobTypeFilter, experienceFilter]);

  const hasActiveFilters =
    Boolean(searchTerm.trim()) ||
    locationFilter !== "all" ||
    jobTypeFilter !== "all" ||
    experienceFilter !== "all";

  const clearFilters = () => {
    setSearchTerm("");
    setLocationFilter("all");
    setJobTypeFilter("all");
    setExperienceFilter("all");
  };

  return (
    <div className="careers-page">
      {/* HERO SECTION */}
      <section className="careers-hero">
        <div className="careers-hero-photo" aria-hidden="true">
          <img src={careersHeroTeamImg} alt="" />
        </div>
        <div className="careers-hero-overlay" aria-hidden="true" />
        <div className="careers-hero-curve" aria-hidden="true" />

        <div className="careers-hero-content">
          <div className="careers-copy">
            <span className="eyebrow">
              <span className="careers-accent-dash" aria-hidden="true" />
              CAREERS AT PIRNAV
            </span>
            <h1>
              Your Next Opportunity
              <span className="careers-hero-accent">Starts Here</span>
            </h1>
            <p>
              Be part of a team that builds meaningful solutions, solves real
              business challenges and grows together every day.
            </p>

            <div className="hero-actions">
              <a href="#open-roles" className="primary-cta">
                Explore Careers
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* OPEN POSITIONS */}
      <section className="openings-section" id="open-roles">
        <div className="openings-header-row">
          <div className="openings-title-block">
            <span className="section-kicker">
              <span className="careers-accent-dash" aria-hidden="true" />
              JOIN OUR TEAM
            </span>
            <h2>Open Positions</h2>
          </div>

          <div className="openings-filters" role="search" aria-label="Filter open positions">
            <div className="careers-search-box">
              <Search size={16} aria-hidden="true" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by role, skill or keyword..."
                aria-label="Search jobs by role, skill or keyword"
              />
              {searchTerm ? (
                <button
                  type="button"
                  className="careers-search-clear"
                  onClick={() => setSearchTerm("")}
                  aria-label="Clear search"
                >
                  <X size={14} aria-hidden="true" />
                </button>
              ) : null}
            </div>

            <div className="careers-filter-select">
              <MapPin size={15} aria-hidden="true" />
              <select
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                aria-label="Filter by location"
              >
                <option value="all">All Locations</option>
                {filterOptions.locations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <div className="careers-filter-select">
              <Briefcase size={15} aria-hidden="true" />
              <select
                value={jobTypeFilter}
                onChange={(e) => setJobTypeFilter(e.target.value)}
                aria-label="Filter by job type"
              >
                <option value="all">All Job Types</option>
                {filterOptions.jobTypes.map((type) => (
                  <option key={type} value={type}>
                    {formatJobTypeLabel(type)}
                  </option>
                ))}
              </select>
            </div>

            <div className="careers-filter-select">
              <SlidersHorizontal size={15} aria-hidden="true" />
              <select
                value={experienceFilter}
                onChange={(e) => setExperienceFilter(e.target.value)}
                aria-label="Filter by experience"
              >
                <option value="all">All Experience</option>
                {filterOptions.experiences.map((exp) => (
                  <option key={exp} value={exp}>
                    {exp}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {loading && (
          <div className="jobs-list jobs-list-loading">
            {[1, 2, 3].map((item) => (
              <div key={item} className="job-card skeleton-card">
                <div className="skeleton-line skeleton-line-title" />
                <div className="skeleton-line" />
                <div className="skeleton-line" />
                <div className="skeleton-line skeleton-line-short" />
              </div>
            ))}
          </div>
        )}

        {!loading && fetchError && (
          <div className="empty-state careers-error-state" role="alert">
            <h3>Unable to load job openings.</h3>
            <p>{fetchError}</p>
            <button type="button" className="careers-reset-btn" onClick={fetchJobs}>
              Try Again
            </button>
          </div>
        )}

        {!loading && !fetchError && jobs.length === 0 && (
          <div className="empty-state">
            <h3>No openings available right now.</h3>
            <p>Check back soon. We update this page whenever a new role opens up.</p>
          </div>
        )}

        {!loading && !fetchError && jobs.length > 0 && filteredJobs.length === 0 && (
          <div className="empty-state">
            <h3>No matching roles found.</h3>
            <p>Try clearing a filter or searching with another skill or title.</p>
            {hasActiveFilters ? (
              <button type="button" className="careers-reset-btn" onClick={clearFilters}>
                Clear Filters
              </button>
            ) : null}
          </div>
        )}

        {!loading && !fetchError && filteredJobs.length > 0 && (
          <div className="jobs-list">
            {filteredJobs.map((job, index) => {
              const RoleIcon = getRoleIcon(job.jobTitle, job.department);
              const skills = splitJobSkills(job.mandatorySkills);
              const visibleSkills = skills.slice(0, 4);
              const extraSkillsCount = Math.max(0, skills.length - visibleSkills.length);

              return (
                <article
                  key={job.id}
                  className="job-card"
                  style={{ animationDelay: `${index * 0.06}s` }}
                >
                  <div className="job-card-head">
                    <div className="job-card-title-wrap">
                      <span className="job-card-icon" aria-hidden="true">
                        <RoleIcon size={20} />
                      </span>
                      <div>
                        <h3>{job.jobTitle}</h3>
                        {job.department ? (
                          <span className="job-card-dept">{job.department}</span>
                        ) : null}
                      </div>
                    </div>
                    <span className="job-type-badge">
                      {formatJobTypeLabel(job.jobType)}
                    </span>
                  </div>

                  <p className="job-desc">{formatSummary(job.jobDescription)}</p>

                  <div className="job-meta-row">
                    <span className="job-meta-item">
                      <MapPin size={14} aria-hidden="true" />
                      {job.workLocation || "Flexible"}
                    </span>
                    <span className="job-meta-divider" aria-hidden="true">
                      |
                    </span>
                    <span className="job-meta-item">
                      <Briefcase size={14} aria-hidden="true" />
                      {job.experience || "Experience open"}
                    </span>
                  </div>

                  {visibleSkills.length > 0 && (
                    <div className="job-tags">
                      {visibleSkills.map((skill) => (
                        <span key={skill}>{skill}</span>
                      ))}
                      {extraSkillsCount > 0 && (
                        <span className="job-tag-more">+{extraSkillsCount}</span>
                      )}
                    </div>
                  )}

                  <div className="job-action">
                    <button
                      type="button"
                      className="view-details-btn"
                      onClick={() => navigate(`/careers/${job.id}`)}
                    >
                      View Details
                      <ArrowRight size={15} aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* OUR CULTURE BAND */}
      <section className="culture-section">
        <div className="culture-banner">
          <div className="culture-intro">
            <span className="careers-accent-dash" aria-hidden="true" />
            <h2>Our Culture</h2>
            <p>
              A people-first environment where you can learn, grow and create real
              impact.
            </p>
          </div>

          <div className="culture-grid">
            {culturePillars.map((pillar, index) => {
              const PillarIcon = pillar.icon;
              return (
                <article
                  key={pillar.title}
                  className="culture-card"
                  style={{ animationDelay: `${index * 0.08}s` }}
                >
                  <span className="culture-icon-box" aria-hidden="true">
                    <PillarIcon size={21} />
                  </span>
                  <div className="culture-card-copy">
                    <h3>{pillar.title}</h3>
                    <p>{pillar.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Careers;
