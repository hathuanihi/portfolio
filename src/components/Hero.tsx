import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";

import { styles } from "./styles";
import { hathu } from "../assets";
import { profile } from "../constants";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative w-full min-h-[92vh] flex items-center pt-28 pb-16 overflow-hidden"
    >
      {/* Subtle atmospheric violet glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[680px] h-[380px] rounded-full bg-[#915eff]/15 blur-[130px]"
      />

      <div className={`${styles.paddingX} w-full relative z-10`}>
        <div
          className={`${styles.container} flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-16`}
        >
          {/* Left: Core positioning & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex-1 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#915eff]/15 border border-[#915eff]/30 text-[#d4c2ff] text-xs sm:text-sm font-medium mb-5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{profile.role} · {profile.focus}</span>
            </div>

            <h1 className={styles.heroHeadText}>
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-[#a78bfa] via-[#915eff] to-[#e879f9] bg-clip-text text-transparent">
                {profile.name}
              </span>
            </h1>

            <p className={`${styles.heroSubText} mt-5 max-w-2xl mx-auto lg:mx-0`}>
              {profile.tagline}
            </p>

            {/* CTAs + direct professional links */}
            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#915eff] hover:bg-[#7f47ff] text-white font-semibold text-sm shadow-lg shadow-[#915eff]/25 transition-all duration-200 hover:-translate-y-0.5"
              >
                View Projects
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 hover:border-[#915eff]/50 text-white font-semibold text-sm transition-all duration-200"
              >
                Contact Me
              </a>

              <div className="flex items-center gap-2 ml-1">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-3 rounded-xl bg-white/5 hover:bg-[#915eff]/20 border border-white/10 hover:border-[#915eff]/40 text-[#d8d2f2] hover:text-white transition-all duration-200"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-3 rounded-xl bg-white/5 hover:bg-[#915eff]/20 border border-white/10 hover:border-[#915eff]/40 text-[#d8d2f2] hover:text-white transition-all duration-200"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
            className="flex-shrink-0 flex justify-center items-center"
          >
            <Tilt
              className="w-[270px] h-[360px] sm:w-[340px] sm:h-[450px] lg:w-[380px] lg:h-[500px]"
              tiltMaxAngleX={20}
              tiltMaxAngleY={20}
              scale={1.05}
              transitionSpeed={400}
            >
              <img
                src={hathu}
                alt={profile.name}
                className="w-full h-full object-contain drop-shadow-[0_18px_32px_rgba(0,0,0,0.55)]"
              />
            </Tilt>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
