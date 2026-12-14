import type { ComponentType, ReactNode } from "react";
import { motion } from "framer-motion";
import { styles } from "../components/styles";
import { staggerContainer } from "../utils/motion";

interface SectionProps {
  id: string;
  children: ReactNode;
}

export const Section = ({ id, children }: SectionProps) => {
  return (
    <motion.section
      variants={staggerContainer(0.08, 0.05)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      className={`${styles.padding} w-full relative z-0 scroll-mt-20`}
      id={id}
    >
      <div className={styles.container}>{children}</div>
    </motion.section>
  );
};

const SectionWrapper = (Component: ComponentType, idName: string) => {
  const WrappedSection = () => (
    <Section id={idName}>
      <Component />
    </Section>
  );
  return WrappedSection;
};

export default SectionWrapper;
