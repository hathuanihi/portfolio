import { motion } from "framer-motion";

import { styles } from "./styles";
import { coreStrengths, profile } from "../constants";
import { Section } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const About = () => {
  return (
    <Section id="about">
      <motion.div variants={textVariant(0) as never} className="max-w-3xl">
        <p className={styles.sectionSubText}>About</p>
        <h2 className={`${styles.sectionHeadText} mt-2`}>
          Building reliable web products from UI to cloud.
        </h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "tween", 0.1, 0.5) as never}
        className="mt-5 text-[#c9c3e3] text-base sm:text-[17px] max-w-3xl leading-relaxed"
      >
        {profile.aboutSummary}
      </motion.p>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        {coreStrengths.map((item, index) => (
          <motion.div
            key={item.title}
            variants={fadeIn("up", "tween", index * 0.1, 0.5) as never}
            className="glass-card rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#915eff]/10"
          >
            <div className="flex items-center justify-between mb-5">
              <div className="w-12 h-12 rounded-xl bg-[#915eff]/15 border border-[#915eff]/25 flex items-center justify-center">
                <img
                  src={item.icon}
                  alt={item.title}
                  className="w-7 h-7 object-contain"
                />
              </div>
              <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#915eff]/15 text-[#c4b5fd]">
                {item.subtitle}
              </span>
            </div>

            <h3 className="text-white text-lg font-bold">{item.title}</h3>
            <p className="mt-2.5 text-sm text-[#a6a0c4] leading-relaxed">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default About;
