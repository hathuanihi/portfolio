import { motion } from "framer-motion";
import { styles } from "./styles";
import { workExperiences } from "../constants";
import { textVariant, fadeIn } from "../utils/motion";
import { Section } from "../hoc";

const Experience = () => {
  return (
    <Section id="experience">
      <motion.div variants={textVariant(0) as never} className="max-w-3xl">
        <p className={styles.sectionSubText}>Career</p>
        <h2 className={`${styles.sectionHeadText} mt-2`}>Work Experience.</h2>
        <p className="mt-3 text-sm sm:text-base text-[#a6a0c4]">
          1 year of hands-on production development at NCCPLUS — progressing from Frontend Intern to Fullstack Developer.
        </p>
      </motion.div>

      <div className="mt-12 relative">
        {/* Vertical timeline rail */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute left-3 top-3 bottom-3 w-px bg-gradient-to-b from-[#915eff] via-[#915eff]/40 to-transparent"
        />

        <div className="space-y-6">
          {workExperiences.map((exp, index) => (
            <motion.article
              key={exp.id}
              variants={fadeIn("up", "tween", index * 0.12, 0.5) as never}
              className="relative sm:pl-11"
            >
              {/* Timeline dot */}
              <div
                aria-hidden="true"
                className="hidden sm:flex absolute left-[5px] top-7 w-3.5 h-3.5 rounded-full bg-[#915eff] ring-4 ring-[#915eff]/20"
              />

              <div className="glass-card rounded-2xl p-6 sm:p-7 transition-all duration-300 hover:shadow-xl hover:shadow-[#915eff]/10">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#915eff]/15 border border-[#915eff]/30 text-[#d4c2ff]">
                        {exp.project}
                      </span>
                    </div>
                    <p className="text-[#b99aff] font-medium text-sm sm:text-base mt-1">
                      {exp.company}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs sm:text-sm font-medium text-[#d8d2f2] bg-white/5 border border-white/10 px-3 py-1.5 rounded-full">
                      {exp.period}
                    </span>
                    {exp.liveUrl && (
                      <a
                        href={exp.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-[#915eff]/20 hover:bg-[#915eff]/35 text-white border border-[#915eff]/35 transition-colors"
                      >
                        Live
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                        </svg>
                      </a>
                    )}
                    {exp.githubUrl && (
                      <a
                        href={exp.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${exp.project} GitHub`}
                        className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/15 text-[#d8d2f2] hover:text-white border border-white/10 transition-colors"
                      >
                        GitHub
                      </a>
                    )}
                  </div>
                </div>

                <p className="mt-4 text-sm text-[#c9c3e3] leading-relaxed">
                  {exp.summary}
                </p>

                <ul className="mt-4 space-y-2.5">
                  {exp.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-[#d8d2f2]/90 leading-relaxed"
                    >
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#915eff] flex-shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs font-medium rounded-md bg-white/5 text-[#d4c2ff] border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Experience;
