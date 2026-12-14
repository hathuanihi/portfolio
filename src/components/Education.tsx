import { motion } from "framer-motion";
import { styles } from "./styles";
import { achievements, educationInfo } from "../constants";
import { textVariant, fadeIn } from "../utils/motion";
import { Section } from "../hoc";

const badgeStyles = {
  award: "bg-[#915eff]/20 text-[#d4c2ff] border-[#915eff]/35",
  leadership: "bg-fuchsia-500/15 text-fuchsia-200 border-fuchsia-500/30",
  certification: "bg-emerald-500/15 text-emerald-200 border-emerald-500/30",
};

const Education = () => {
  return (
    <Section id="education">
      <motion.div variants={textVariant(0) as never} className="max-w-2xl">
        <p className={styles.sectionSubText}>Background</p>
        <h2 className={`${styles.sectionHeadText} mt-2`}>
          Education & Achievements.
        </h2>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Education Summary Card */}
        <motion.div
          variants={fadeIn("right", "tween", 0.08, 0.5) as never}
          className="lg:col-span-5 glass-card rounded-2xl p-6 sm:p-7"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#915eff]/20 text-[#d4c2ff] border border-[#915eff]/35">
            {educationInfo.period}
          </span>

          <h3 className="mt-4 text-xl font-bold text-white leading-snug">
            {educationInfo.university}
          </h3>
          <p className="mt-1.5 text-sm sm:text-base text-[#c9c3e3] font-medium">
            {educationInfo.degree}
          </p>
          <p className="mt-1 text-xs text-[#a6a0c4]">
            {educationInfo.graduation}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-white/5 border border-white/10 p-4">
              <p className="text-[11px] uppercase tracking-wider text-[#a6a0c4]">
                Current GPA
              </p>
              <p className="text-xl font-extrabold text-[#b99aff] mt-1">
                {educationInfo.gpa}
              </p>
            </div>
            <div className="rounded-xl bg-white/5 border border-white/10 p-4">
              <p className="text-[11px] uppercase tracking-wider text-[#a6a0c4]">
                English
              </p>
              <p className="text-xl font-extrabold text-white mt-1">
                IELTS 6.0
              </p>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-white/10">
            <p className="text-xs uppercase tracking-wider text-[#a6a0c4] mb-2">
              Languages
            </p>
            <div className="flex flex-wrap gap-2">
              {educationInfo.languages.map((lang) => (
                <span
                  key={lang}
                  className="text-xs font-medium px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-[#e7e2ff]"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Honors, Certifications & Leadership */}
        <motion.div
          variants={fadeIn("left", "tween", 0.14, 0.5) as never}
          className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-7"
        >
          <h3 className="text-lg font-bold text-white">
            Honors, Certifications & Leadership
          </h3>

          <ul className="mt-5 divide-y divide-white/10">
            {achievements.map((item) => (
              <li
                key={`${item.year}-${item.title}`}
                className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="flex items-start sm:items-center gap-3.5">
                  <span className="text-xs font-semibold text-[#b99aff] w-20 flex-shrink-0 pt-0.5 sm:pt-0">
                    {item.year}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {item.title}
                    </p>
                    <p className="text-xs text-[#a6a0c4] mt-0.5">
                      {item.organization}
                    </p>
                  </div>
                </div>

                <span
                  className={`text-[11px] font-medium capitalize px-2.5 py-0.5 rounded-full border w-fit flex-shrink-0 ${badgeStyles[item.type]}`}
                >
                  {item.type}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </Section>
  );
};

export default Education;
