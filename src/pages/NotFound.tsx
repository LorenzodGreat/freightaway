import { Link } from 'react-router';
import { motion } from 'motion/react';
import { GridLines } from '../components/GridLines';
import { Icon } from '../components/Icon';
import { usePageReady } from '../components/transition-context';

export default function NotFound() {
  const ready = usePageReady();
  return (
    <section className="band" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', paddingBottom: 80 }}>
      <GridLines />
      <motion.div
        className="container band-inner"
        initial={{ opacity: 0, y: 24 }}
        animate={ready ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.7 }}
        style={{ alignItems: 'flex-start', gap: 20 }}
      >
        <span className="eyebrow" style={{ color: 'var(--orange-soft)' }}>Error 404</span>
        <h1 className="page-title">This page went off course</h1>
        <p className="band-lead">We couldn’t find the page you were looking for. It may have moved, or the link may be wrong.</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 8 }}>
          <Link to="/" className="btn btn-primary">Back to home <Icon name="arrowRight" strokeWidth={2} /></Link>
          <Link to="/track" className="btn btn-ghost-light"><Icon name="target" /> Track a package</Link>
        </div>
      </motion.div>
    </section>
  );
}
