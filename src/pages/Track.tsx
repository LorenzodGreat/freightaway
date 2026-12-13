import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { GridLines } from '../components/GridLines';
import { Icon } from '../components/Icon';
import { Reveal, rise, stagger, useStaggerIn } from '../components/Reveal';
import { usePageReady } from '../components/transition-context';
import { sampleShipment as shipment } from '../data/tracking';

const ease = [0.22, 1, 0.36, 1] as const;

const stepColors = {
  done: { bar: '#1F5BFF', iconBg: '#1F5BFF', iconFg: '#FFFFFF' },
  current: { bar: '#FF7A1A', iconBg: '#FFE7D4', iconFg: '#8A3B05' },
  todo: { bar: 'transparent', iconBg: '#FFFFFF', iconFg: '#5A6788' },
};

export default function Track() {
  const ready = usePageReady();
  const [number, setNumber] = useState(shipment.number);
  const [searching, setSearching] = useState(false);
  const historyIn = useStaggerIn<HTMLOListElement>();

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    // TODO: call your tracking API with `number`.
    setSearching(true);
    window.setTimeout(() => setSearching(false), 900);
  };

  return (
    <>
      <section className="band track-band" aria-labelledby="track-title">
        <GridLines arc={false} />
        <motion.div
          className="container band-inner"
          initial={{ opacity: 0, y: 24 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.7, ease }}
          style={{ gap: 18 }}
        >
          <h1 id="track-title" className="page-title">Track a shipment</h1>
          <form className="track-form" role="search" onSubmit={onSubmit}>
            <label className="search-field" htmlFor="tracking-number">
              <span className="sr-only">Tracking number</span>
              <Icon name="box" size={22} style={{ color: 'var(--subtle)' }} />
              <input id="tracking-number" type="text" value={number} onChange={(e) => setNumber(e.target.value)} />
            </label>
            <motion.button type="submit" className="btn btn-primary" whileTap={{ scale: 0.97 }} aria-busy={searching}>
              {searching ? (
                <motion.span animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }} style={{ display: 'flex' }}>
                  <Icon name="target" strokeWidth={2} />
                </motion.span>
              ) : (
                <Icon name="search" strokeWidth={2} />
              )}
              {searching ? 'Tracking…' : 'Track'}
            </motion.button>
          </form>
          <p style={{ fontSize: 14, color: 'var(--on-navy)' }}>Find your tracking number in your booking email or on your receipt.</p>
        </motion.div>
      </section>

      <div className="container">
        <motion.section
          className="status-card"
          aria-labelledby="status"
          initial={{ opacity: 0, y: 48 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.8, ease, delay: 0.12 }}
        >
          <div className="status-top">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <span style={{ fontSize: 14, color: 'var(--subtle)' }}>
                Tracking number <strong style={{ color: 'var(--ink)', fontWeight: 600, letterSpacing: '0.04em' }}>{shipment.number}</strong>
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 14 }}>
                <h2 id="status">{shipment.status}</h2>
                {shipment.onTime && (
                  <span className="status-chip">
                    <span className="pulse-dot">
                      <motion.span
                        style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: 'var(--orange)' }}
                        animate={{ scale: [1, 2.6], opacity: [0.6, 0] }}
                        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
                      />
                    </span>
                    On time
                  </span>
                )}
              </div>
              <span style={{ fontSize: 17, color: 'var(--muted)' }}>
                Expected <strong style={{ color: 'var(--ink)' }}>{shipment.eta}</strong>
              </span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {/* TODO: hook these up to your alerts and delivery-change flows. */}
              <button type="button" className="btn btn-outline btn-sm" style={{ minHeight: 48 }}>
                <Icon name="bell" size={18} /> Get delivery alerts
              </button>
              <button type="button" className="btn btn-primary btn-sm" style={{ minHeight: 48 }}>
                <Icon name="calendar" size={18} /> Change delivery
              </button>
            </div>
          </div>

          <ol className="steps" aria-label="Delivery progress">
            {shipment.steps.map((s, i) => {
              const c = stepColors[s.state];
              return (
                <li key={s.label} aria-current={s.state === 'current' ? 'step' : undefined}>
                  <span className="step-bar">
                    <motion.span
                      style={{ background: c.bar }}
                      initial={{ scaleX: 0 }}
                      animate={ready ? { scaleX: 1 } : undefined}
                      transition={{ duration: 0.5, delay: 0.45 + i * 0.22, ease: 'easeOut' }}
                    />
                  </span>
                  <motion.span
                    className="step-body"
                    initial={{ opacity: 0, y: 8 }}
                    animate={ready ? { opacity: 1, y: 0 } : undefined}
                    transition={{ duration: 0.4, delay: 0.55 + i * 0.22 }}
                  >
                    <span
                      className="step-icon"
                      style={{
                        background: c.iconBg,
                        color: c.iconFg,
                        border: s.state === 'todo' ? '2px solid var(--line-strong)' : undefined,
                      }}
                    >
                      <Icon name={s.icon} size={16} strokeWidth={s.state === 'done' ? 2.4 : 2} />
                    </span>
                    <span>
                      <strong style={s.state === 'todo' ? { color: 'var(--muted)' } : undefined}>{s.label}</strong>
                      <small>{s.when}</small>
                    </span>
                  </motion.span>
                </li>
              );
            })}
          </ol>
        </motion.section>

        <div className="track-columns">
          <Reveal className="card history">
            <h2>Shipment history</h2>
            <motion.ol className="timeline" variants={stagger} {...historyIn}>
              {shipment.history.map((h, i) => {
                const last = i === shipment.history.length - 1;
                return (
                  <motion.li key={`${h.date}-${h.time}`} variants={rise}>
                    <span className="when">
                      <strong>{h.date}</strong>
                      <span>{h.time}</span>
                    </span>
                    <span className="rail" aria-hidden="true">
                      <i className={i === 0 ? 'current' : undefined} />
                      {!last && <b />}
                    </span>
                    <span className="what">
                      <strong>{h.event}</strong>
                      <span>{h.place}</span>
                    </span>
                  </motion.li>
                );
              })}
            </motion.ol>
          </Reveal>

          <div className="track-side">
            <Reveal className="route-card" delay={0.05}>
              <svg role="img" aria-label="Route from Miami to Kingston" viewBox="0 0 360 150" style={{ width: '100%', height: 'auto' }}>
                <path d="M0 50 H360 M0 100 H360 M90 0 V150 M180 0 V150 M270 0 V150" stroke="#16295A" strokeWidth="1" />
                <path d="M50 52 Q 180 -10 300 104" fill="none" stroke="#1F5BFF" strokeWidth="2.5" />
                <motion.path
                  d="M50 52 Q 180 -10 300 104"
                  fill="none"
                  stroke="#FF8A2B"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={ready ? { pathLength: 0.92 } : undefined}
                  transition={{ duration: 1.6, delay: 0.6, ease: 'easeInOut' }}
                />
                <circle cx="50" cy="52" r="7" fill="#FF8A2B" />
                <circle cx="300" cy="104" r="10" fill="#0A1A3D" stroke="#FFFFFF" strokeWidth="2.5" />
                <motion.circle
                  cx="300"
                  cy="104"
                  r="10"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  animate={{ r: [10, 20], opacity: [0.7, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
                />
                <circle cx="300" cy="104" r="4" fill="#FFFFFF" />
                <text x="50" y="80" fill="#C9D4EE" fontSize="13" fontFamily="Inter, system-ui, sans-serif" textAnchor="middle">Miami</text>
                <text x="300" y="134" fill="#FFFFFF" fontSize="13" fontWeight="600" fontFamily="Inter, system-ui, sans-serif" textAnchor="middle">Kingston</text>
              </svg>
              <div className="ends">
                <span>Picked up Dec 9</span>
                <span style={{ color: '#fff', fontWeight: 600 }}>Arriving today</span>
              </div>
            </Reveal>

            <Reveal className="card side-card" delay={0.1}>
              <h2>Shipment details</h2>
              <dl className="details">
                {shipment.details.map(([k, v]) => (
                  <div key={k} style={{ display: 'contents' }}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal className="help-card" delay={0.15}>
              <Icon name="help" size={24} style={{ flex: 'none', color: 'var(--cobalt)' }} />
              <div>
                <strong style={{ fontSize: 16 }}>Questions about this delivery?</strong>
                <span>Our team can reroute, hold or redeliver your package.</span>
                <a href="mailto:[YOUR SUPPORT EMAIL]" className="text-link" style={{ alignSelf: 'flex-start' }}>Contact support</a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </>
  );
}
