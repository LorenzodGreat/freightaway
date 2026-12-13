import { useRef } from 'react';
import { motion, useInView, useReducedMotion, type HTMLMotionProps, type Variants } from 'motion/react';
import { usePageReady } from './transition-context';

const ease = [0.22, 1, 0.36, 1] as const;

type RevealProps = HTMLMotionProps<'div'> & { delay?: number; y?: number };

/**
 * Fades and lifts its children into place the first time they are on screen,
 * and never while the page-change loader still covers the page.
 */
export function Reveal({ delay = 0, y = 28, children, ...rest }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const ready = usePageReady();
  const reduce = useReducedMotion();
  const show = inView && ready;
  return (
    <motion.div
      ref={ref}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      animate={show ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.65, delay, ease }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Staggered groups: put `stagger` on the parent and `rise` on each child. */
export const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

export const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
};

/** Animate a staggered group in once it is visible and the page is ready. */
export function useStaggerIn<T extends Element>() {
  const ref = useRef<T>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const ready = usePageReady();
  return { ref, animate: inView && ready ? 'show' : 'hidden', initial: 'hidden' as const };
}
