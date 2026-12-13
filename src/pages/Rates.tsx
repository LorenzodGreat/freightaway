import { useState } from 'react';
import { Link } from 'react-router';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import { GridLines } from '../components/GridLines';
import { Icon } from '../components/Icon';
import { Reveal } from '../components/Reveal';
import { usePageReady } from '../components/transition-context';
import {
  JMD_PER_USD,
  billablePounds,
  extraCharges,
  formatMoney,
  perPound,
  quote,
  services,
  zones,
  type Currency,
} from '../data/rates';

const ease = [0.22, 1, 0.36, 1] as const;
const spring = { type: 'spring', stiffness: 500, damping: 38 } as const;

/** A number that rolls up/down when it changes. */
function AnimatedValue({ value, className }: { value: string; className?: string }) {
  return (
    <span className={className} style={{ position: 'relative', display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom' }}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          style={{ display: 'inline-block' }}
          initial={{ y: '60%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-60%', opacity: 0 }}
          transition={{ duration: 0.28, ease }}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Rates() {
  const ready = usePageReady();
  const [zoneIndex, setZoneIndex] = useState(0);
  const [weight, setWeight] = useState('12');
  const [serviceIndex, setServiceIndex] = useState(1);
  const [currency, setCurrency] = useState<Currency>('USD');

  const zone = zones[zoneIndex];
  const lb = billablePounds(weight);
  const quotes = services.map((s) => quote(zone.id, s, lb));
  const selected = services[serviceIndex];
  const money = (n: number) => formatMoney(n, currency);
  const step = (delta: number) => setWeight(String(Math.max(1, (lb || 0) + delta)));

  return (
    <>
      <section className="band rates-band" aria-labelledby="rates-title">
        <GridLines />
        <motion.div
          className="container band-inner"
          initial={{ opacity: 0, y: 24 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.7, ease }}
        >
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" style={{ color: '#fff' }}>Rates</span>
          </nav>
          <h1 id="rates-title" className="page-title">Shipping rates</h1>
          <p className="band-lead">Choose where it’s coming from and how much it weighs. Your price appears instantly, fuel included.</p>
        </motion.div>
      </section>

      <div className="container">
        <motion.section
          className="calc"
          aria-labelledby="calc-title"
          initial={{ opacity: 0, y: 48 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.8, ease, delay: 0.12 }}
        >
          <div className="calc-inputs">
            <h2 id="calc-title">Rate calculator</h2>

            <fieldset>
              <legend>Where is it coming from?</legend>
              <div className="zone-grid">
                {zones.map((z, i) => (
                  <motion.button
                    key={z.id}
                    type="button"
                    className="zone-btn"
                    aria-pressed={i === zoneIndex}
                    onClick={() => setZoneIndex(i)}
                    whileTap={{ scale: 0.97 }}
                  >
                    <strong>{z.name}</strong>
                    <span>{z.note}</span>
                  </motion.button>
                ))}
              </div>
            </fieldset>

            <div>
              <label className="field-label" htmlFor="weight" style={{ display: 'block' }}>How much does it weigh?</label>
              <div className="stepper">
                <motion.button type="button" aria-label="Decrease weight" onClick={() => step(-1)} whileTap={{ scale: 0.9 }}>
                  <Icon name="minus" strokeWidth={2} />
                </motion.button>
                <div className="stepper-field">
                  <input id="weight" type="text" inputMode="decimal" value={weight} onChange={(e) => setWeight(e.target.value)} />
                  <span>lb</span>
                </div>
                <motion.button type="button" aria-label="Increase weight" onClick={() => step(1)} whileTap={{ scale: 0.9 }}>
                  <Icon name="plus" strokeWidth={2} />
                </motion.button>
              </div>
              <p className="hint" style={{ marginTop: 12 }}>
                Billed by the pound, rounded up. Duties and taxes are billed separately.
              </p>
            </div>
          </div>

          <div className="calc-results">
            <div className="results-head">
              <h2 aria-live="polite">
                {lb ? `${services.length} services for ${lb} lb from ${zone.name}` : 'Enter a weight to see prices'}
              </h2>
              <div className="currency">
                <span className="currency-note">
                  {currency === 'JMD' ? `J$${JMD_PER_USD.toFixed(2)} = US$1` : 'Prices in USD'}
                </span>
                <LayoutGroup id="currency">
                  <div className="segmented" role="group" aria-label="Currency">
                    {(['USD', 'JMD'] as const).map((c) => (
                      <button key={c} type="button" aria-pressed={currency === c} onClick={() => setCurrency(c)}>
                        {currency === c && <motion.span className="seg-thumb" layoutId="currency-thumb" transition={spring} />}
                        <span>{c}</span>
                      </button>
                    ))}
                  </div>
                </LayoutGroup>
              </div>
            </div>

            <LayoutGroup id="service">
              <div className="service-list" role="radiogroup" aria-label="Service">
                {services.map((s, i) => {
                  const on = i === serviceIndex;
                  const q = quotes[i];
                  return (
                    <motion.button
                      key={s.id}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      className="service-option"
                      onClick={() => setServiceIndex(i)}
                      whileTap={{ scale: 0.99 }}
                    >
                      {on && <motion.span className="ring" layoutId="service-ring" transition={spring} />}
                      <motion.span
                        className="icon-tile"
                        animate={{ backgroundColor: on ? '#1F5BFF' : '#EEF2FA', color: on ? '#FFFFFF' : '#1F5BFF' }}
                        transition={{ duration: 0.25 }}
                      >
                        <Icon name={s.id === 'ocean' ? 'ship' : 'plane'} size={22} />
                      </motion.span>
                      <span className="info">
                        <span className="name-row">
                          <span className="name">{s.name}</span>
                          {s.badge && <span className="chip" style={{ background: '#FFE7D4', color: '#8A3B05' }}>{s.badge}</span>}
                        </span>
                        <span className="transit">
                          <Icon name="clock" size={15} strokeWidth={2} />
                          {s.transit} · {money(q.rate)} / lb
                        </span>
                      </span>
                      <span className="price-col">
                        <AnimatedValue className="price" value={lb ? money(q.total) : '—'} />
                        <span className="price-note">
                          {!lb ? 'Enter a weight' : q.atMinimum ? 'Minimum charge' : `${lb} lb × ${money(q.rate)}`}
                        </span>
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </LayoutGroup>

            <div className="summary-bar">
              <span>
                <small>{selected.name} · {lb ? `${lb} lb` : '— lb'} from {zone.name}</small>
                <strong>
                  <AnimatedValue value={lb ? money(quotes[serviceIndex].total) : currency === 'JMD' ? 'J$—' : '$—'} /> total
                </strong>
              </span>
              {/* Booking needs an account, so this goes to sign in for now. */}
              <motion.span whileHover={{ x: 3 }} whileTap={{ scale: 0.97 }}>
                <Link to="/login" className="btn btn-orange btn-md">
                  Book this shipment <Icon name="arrowRight" size={18} strokeWidth={2} />
                </Link>
              </motion.span>
            </div>
          </div>
        </motion.section>

        <section className="rate-section" aria-labelledby="card-title">
          <Reveal style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <h2 id="card-title">Rate card</h2>
            <p className="lead" style={{ fontSize: 16 }}>Price per pound by destination and service. Every shipment pays at least the minimum charge.</p>
          </Reveal>
          <Reveal className="table-wrap" delay={0.08}>
            <table className="t" style={{ minWidth: 560 }}>
              <thead>
                <tr>
                  <th scope="col" className="col-label" style={{ width: '40%' }}>Destination</th>
                  {services.map((s) => (
                    <th key={s.id} scope="col" className={`num${s.id === 'air' ? ' hl' : ''}`} style={{ width: '30%' }}>
                      <span className="stack">
                        <strong style={s.id === 'air' ? { color: 'var(--cobalt)' } : undefined}>{s.name}</strong>
                        <span>{s.transit}</span>
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {zones.map((z) => (
                  <tr key={z.id}>
                    <th scope="row">
                      <span className="stack">
                        <strong style={{ fontSize: 16 }}>{z.name}</strong>
                        <span>{z.tableNote}</span>
                      </span>
                    </th>
                    {services.map((s) => (
                      <td key={s.id} className={`num${s.id === 'air' ? ' hl' : ''}`} style={{ fontSize: 16, fontWeight: s.id === 'air' ? 600 : 400 }}>
                        {formatMoney(perPound[z.id][s.id], 'USD')}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <th scope="row" style={{ fontSize: 15, fontWeight: 600 }}>Minimum charge</th>
                  {services.map((s) => (
                    <td key={s.id} className={`num${s.id === 'air' ? ' hl' : ''}`} style={{ fontSize: 15, fontWeight: 600 }}>
                      {formatMoney(s.minimum, 'USD')}
                    </td>
                  ))}
                </tr>
              </tfoot>
            </table>
          </Reveal>
          <p className="note-line">
            <Icon name="info" size={18} style={{ flex: 'none', marginTop: 1, color: 'var(--cobalt)' }} />
            Billable weight is the greater of the actual weight or the dimensional weight (length × width × height in inches ÷ 166), rounded up to the next pound.
          </p>
        </section>

        <section className="rate-section" aria-labelledby="fees-title" style={{ paddingTop: 64 }}>
          <Reveal style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <h2 id="fees-title">Additional charges</h2>
            <p className="lead" style={{ fontSize: 16 }}>Only added when they apply, and always shown before you pay.</p>
          </Reveal>
          <Reveal className="table-wrap" delay={0.08}>
            <table className="t" style={{ minWidth: 640 }}>
              <thead>
                <tr>
                  <th scope="col" className="col-label" style={{ width: '28%' }}>Charge</th>
                  <th scope="col" className="col-label" style={{ width: '46%' }}>When it applies</th>
                  <th scope="col" className="col-label num" style={{ width: '26%' }}>Price</th>
                </tr>
              </thead>
              <tbody>
                {extraCharges.map((c) => (
                  <tr key={c.name}>
                    <th scope="row" style={{ fontSize: 16, fontWeight: 600 }}>{c.name}</th>
                    <td style={{ fontSize: 15, color: 'var(--muted)' }}>{c.when}</td>
                    <td className="num" style={{ fontSize: 16 }}>
                      {c.price ?? <span className="chip" style={{ background: 'var(--green-tint)', color: 'var(--green-ink)', fontSize: 14 }}>Included</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </section>

        <section aria-labelledby="biz-title" style={{ padding: '72px 0 80px' }}>
          <Reveal className="cta-band" y={40}>
            <svg className="cta-art" viewBox="0 0 320 200" aria-hidden="true">
              <g stroke="#0A1A3D" strokeWidth="1">
                <rect x="20" y="120" width="70" height="40" fill="#1F5BFF" />
                <rect x="92" y="120" width="70" height="40" fill="#FF7A1A" />
                <rect x="164" y="120" width="70" height="40" fill="#5B86FF" />
                <rect x="236" y="120" width="70" height="40" fill="#1F5BFF" />
                <rect x="56" y="78" width="70" height="40" fill="#5B86FF" />
                <rect x="128" y="78" width="70" height="40" fill="#1F5BFF" />
                <rect x="200" y="78" width="70" height="40" fill="#FF7A1A" />
              </g>
            </svg>
            <div className="copy">
              <h2 id="biz-title">Shipping every week?</h2>
              <p>Business accounts get volume pricing, monthly invoicing and scheduled pickups.</p>
            </div>
            <a href="mailto:[SALES EMAIL]" className="btn btn-primary" style={{ position: 'relative' }}>
              Talk to sales <Icon name="arrowRight" strokeWidth={2} />
            </a>
          </Reveal>
        </section>
      </div>
    </>
  );
}
