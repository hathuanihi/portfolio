import { motion } from "framer-motion";
import { Section } from "../hoc";
import { skillGroups } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";
import { styles } from "./styles";

const Tech = () => {
  return (
    <Section id="skills">
      <motion.div variants={textVariant(0) as never} className="max-w-2xl">
        <p className={styles.sectionSubText}>Tech Stack</p>
        <h2 className={`${styles.sectionHeadText} mt-2`}>Skills & Tools.</h2>
        <p className="mt-3 text-sm sm:text-base text-[#a6a0c4]">
          Technologies I use daily to ship modern web frontends, APIs, and containerized cloud workloads.
        </p>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {skillGroups.map((group, index) => (
          <motion.div
            key={group.category}
            variants={fadeIn("up", "tween", index * 0.1, 0.5) as never}
            className="glass-card rounded-2xl p-6 flex flex-col"
          >
            <h3 className="text-lg font-bold text-white">{group.category}</h3>
            <p className="text-xs text-[#a6a0c4] mt-1 leading-relaxed">
              {group.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5">
              {group.items.map((skill) => (
                <span
                  key={skill.name}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-[#915eff]/15 border border-white/10 hover:border-[#915eff]/40 text-xs sm:text-sm font-medium text-[#e7e2ff] transition-colors"
                >
                  {skill.icon && (
                    <img
                      src={skill.icon}
                      alt=""
                      aria-hidden="true"
                      className="w-4 h-4 object-contain"
                    />
                  )}
                  <span>{skill.name}</span>
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Tech;
