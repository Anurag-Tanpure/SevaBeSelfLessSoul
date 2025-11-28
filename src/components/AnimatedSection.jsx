import { motion } from 'framer-motion';
import clsx from 'clsx';

const variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const MotionSection = motion.section;

const AnimatedSection = ({ children, className = '', delay = 0 }) => (
  <MotionSection
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.8, ease: 'easeOut', delay }}
    variants={variants}
    className={clsx('relative', className)}
  >
    {children}
  </MotionSection>
);

export default AnimatedSection;

