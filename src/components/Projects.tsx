import { useState } from "react";
import { motion } from "framer-motion";
import { styles } from "./styles";
import { projects } from "../constants";
import type { ProjectItem } from "../constants";
import { textVariant } from "../utils/motion";
import { Section } from "../hoc";

type FilterKey = "all" | "featured" | "academic";

const ProjectCard = ({ project }: { project: ProjectItem }) => {
  const isFeatured = project.category === "featured";

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className={`glass-card rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#915eff]/10 ${
        isFeatured ? "border-[#915eff]/30" : ""
      }`}
    >
      <div>
        {/* Top Row: Badge + Date / Links */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            {project.icon && (
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 p-1.5 border border-white/10"
                style={{ backgroundColor: project.iconBg ?? "#1c1635" }}
              >
                <img
                  src={project.icon}
                  alt={project.title}
                  className="w-full h-full object-contain"
                />
              </div>
            )}
            <div>
              <span
                className={`inline-block text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                  isFeatured
                    ? "bg-[#915eff]/20 text-[#d4c2ff] border border-[#915eff]/35"
                    : "bg-white/5 text-[#a6a0c4] border border-white/10"
                }`}
              >
                {project.badge}
              </span>
              <p className="text-xs text-[#a6a0c4] mt-1">{project.period}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Live Demo"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-[#915eff]/20 hover:bg-[#915eff]/35 text-white border border-[#915eff]/35 transition-colors"
              >
                Live
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub repository`}
                title="GitHub Repository"
                className="p-2 rounded-lg bg-white/5 hover:bg-[#915eff]/20 border border-white/10 hover:border-[#915eff]/40 text-[#d8d2f2] hover:text-white transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
            )}
          </div>
        </div>

        {/* Title & Role */}
        <h3 className="mt-4 text-lg font-bold text-white leading-snug">
          {project.title}
        </h3>
        <p className="text-xs font-medium text-[#b99aff] mt-1">{project.role}</p>

        {/* Summary */}
        <p className="mt-3 text-sm text-[#c9c3e3] leading-relaxed">
          {project.summary}
        </p>

        {/* Key Highlights */}
        <ul className="mt-3.5 space-y-2">
          {project.highlights.map((point) => (
            <li
              key={point}
              className="flex items-start gap-2 text-xs sm:text-[13px] text-[#a6a0c4] leading-relaxed"
            >
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#915eff] flex-shrink-0" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Tech Stack */}
      <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap gap-1.5">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="px-2 py-0.5 text-[11px] font-medium rounded-md bg-white/5 text-[#d4c2ff] border border-white/10"
          >
            {tech}
          </span>
        ))}
      </div>
    </motion.article>
  );
};

const Projects = () => {
  const [filter, setFilter] = useState<FilterKey>("all");

  const featuredCount = projects.filter((p) => p.category === "featured").length;
  const academicCount = projects.filter((p) => p.category === "academic").length;

  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter((project) => project.category === filter);

  const tabs: { key: FilterKey; label: string }[] = [
    { key: "all", label: `All (${projects.length})` },
    { key: "featured", label: `Production & Thesis (${featuredCount})` },
    { key: "academic", label: `Academic (${academicCount})` },
  ];

  return (
    <Section id="projects">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <motion.div variants={textVariant(0) as never} className="max-w-2xl">
          <p className={styles.sectionSubText}>Selected Work</p>
          <h2 className={`${styles.sectionHeadText} mt-2`}>Projects.</h2>
          <p className="mt-3 text-sm sm:text-base text-[#a6a0c4]">
            Production systems, graduation thesis, and team-led software projects — focused on key engineering contributions.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects"
          className="inline-flex flex-wrap gap-2 p-1.5 rounded-xl bg-white/5 border border-white/10 w-fit"
        >
          {tabs.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.key)}
                className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                  active
                    ? "bg-[#915eff] text-white shadow-md shadow-[#915eff]/25"
                    : "text-[#a6a0c4] hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  );
};

export default Projects;
