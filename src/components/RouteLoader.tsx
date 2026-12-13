import { motion, type Variants } from 'motion/react';

const ease = [0.76, 0, 0.24, 1] as const;

// Two panels sweep up over the page (cobalt, then navy), hold while the next page loads,
// then carry on upward to reveal it.
const cobalt: Variants = {
  enter: { y: '100%' },
  cover: { y: '0%', transition: { duration: 0.5, ease } },
  leave: { y: '-100%', transition: { duration: 0.6, ease, delay: 0.1 } },
};
const navy: Variants = {
  enter: { y: '100%' },
  cover: { y: '0%', transition: { duration: 0.5, ease, delay: 0.08 } },
  leave: { y: '-100%', transition: { duration: 0.6, ease } },
};
const content: Variants = {
  enter: { opacity: 0, y: 16 },
  cover: { opacity: 1, y: 0, transition: { duration: 0.35, delay: 0.3 } },
  leave: { opacity: 0, y: -16, transition: { duration: 0.2 } },
};

export function RouteLoader({ label, instant = false }: { label: string; instant?: boolean }) {
  return (
    <motion.div
      className="route-loader"
      role="status"
      aria-live="polite"
      initial={instant ? 'cover' : 'enter'}
      animate="cover"
      exit="leave"
    >
      <motion.div className="route-loader-layer cobalt" variants={cobalt} />
      <motion.div className="route-loader-layer navy" variants={navy}>
        <svg className="route-loader-grid" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 225 H1440 M0 450 H1440 M0 675 H1440" stroke="#16295A" strokeWidth="1" />
          <path d="M240 0 V900 M480 0 V900 M720 0 V900 M960 0 V900 M1200 0 V900" stroke="#16295A" strokeWidth="1" />
        </svg>
        <motion.div className="route-loader-inner" variants={content}>
          <svg width="72" height="72" viewBox="0 0 44 44" aria-hidden="true">
            <rect width="44" height="44" rx="12" fill="#1F5BFF" />
            <motion.path
              d="M14 20l8-8 8 8"
              stroke="#FF8A2B"
              strokeWidth="2.8"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={{ y: [0, -2.5, 0] }}
              transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.path
              d="M9 27c4 0 4-3 6.5-3s3 3 6.5 3 4-3 6.5-3 3 3 6.5 3"
              stroke="#FFFFFF"
              strokeWidth="2.6"
              fill="none"
              strokeLinecap="round"
              initial={{ pathLength: 0.15 }}
              animate={{ pathLength: [0.15, 1, 0.15], pathOffset: [0, 0, 0.85] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.path
              d="M9 33c4 0 4-3 6.5-3s3 3 6.5 3 4-3 6.5-3 3 3 6.5 3"
              stroke="#FFFFFF"
              strokeOpacity="0.5"
              strokeWidth="2.6"
              fill="none"
              strokeLinecap="round"
              initial={{ pathLength: 0.15 }}
              animate={{ pathLength: [0.15, 1, 0.15], pathOffset: [0, 0, 0.85] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
            />
          </svg>
          <span className="route-loader-label">Loading {label}</span>
          <span className="route-loader-bar" aria-hidden="true">
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: [0, 0.65, 0.9, 0.97] }}
              transition={{ duration: 1.6, times: [0, 0.35, 0.7, 1], ease: 'easeOut' }}
            />
          </span>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
