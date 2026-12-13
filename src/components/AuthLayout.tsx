import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import heroImage from '../assets/hero.webp';
import { Brand } from './Logo';
import { usePageReady } from './transition-context';

const ease = [0.22, 1, 0.36, 1] as const;

/** Split screen used by sign in and sign up: photo + pitch on the left, form on the right. */
export function AuthLayout({ imagePosition, pitch, children }: { imagePosition: string; pitch: ReactNode; children: ReactNode }) {
  const ready = usePageReady();
  return (
    <div className="auth">
      <section className="auth-visual" aria-label="About Freightaway">
        <motion.img
          src={heroImage}
          alt=""
          style={{ objectPosition: imagePosition }}
          initial={{ scale: 1.15 }}
          animate={ready ? { scale: 1 } : undefined}
          transition={{ duration: 2, ease }}
        />
        <div className="scrim" aria-hidden="true" />
        <Brand />
        <motion.div
          className="auth-pitch"
          initial={{ opacity: 0, y: 32 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.8, ease, delay: 0.2 }}
        >
          {pitch}
        </motion.div>
      </section>
      <div className="auth-main">
        <motion.div
          className="auth-panel"
          initial={{ opacity: 0, x: 32 }}
          animate={ready ? { opacity: 1, x: 0 } : undefined}
          transition={{ duration: 0.7, ease, delay: 0.1 }}
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}

/** Error / success message that drops in, and shakes when it changes. */
export function FormAlert({ kind, children, shakeKey }: { kind: 'error' | 'success'; children: ReactNode; shakeKey?: number }) {
  return (
    <motion.div
      key={shakeKey}
      role={kind === 'error' ? 'alert' : 'status'}
      className={`form-alert ${kind}`}
      initial={{ opacity: 0, y: -8, height: 0 }}
      animate={kind === 'error' ? { opacity: 1, y: 0, height: 'auto', x: [0, -8, 7, -5, 3, 0] } : { opacity: 1, y: 0, height: 'auto' }}
      exit={{ opacity: 0, height: 0, transition: { duration: 0.2 } }}
      transition={{ duration: 0.4, x: { duration: 0.4, delay: 0.05 } }}
    >
      {children}
    </motion.div>
  );
}

export function GoogleMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}
