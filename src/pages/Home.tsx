import { useState } from 'react';
import { Link } from 'react-router';
import { AnimatePresence, motion, type Variants } from 'motion/react';
import heroImage from '../assets/hero.webp';
import { Icon, type IconName } from '../components/Icon';
import { Reveal, rise, stagger, useStaggerIn } from '../components/Reveal';
import { usePageReady } from '../components/transition-context';

const ease = [0.22, 1, 0.36, 1] as const;

const heroText: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};
const heroItem: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

const serviceCards: { icon: IconName; tileBg: string; tileFg: string; title: string; body: string; metaIcon: IconName; meta: string }[] = [
  { icon: 'box', tileBg: '#1F5BFF', tileFg: '#FFFFFF', title: 'Parcel', body: 'Boxes and envelopes up to 150 lb, picked up or dropped off and delivered to the door.', metaIcon: 'clock', meta: '3–12 business days' },
  { icon: 'truck', tileBg: '#5B86FF', tileFg: '#0A1A3D', title: 'Freight', body: 'Pallets and bulk loads for businesses, with booking, loading and final delivery handled.', metaIcon: 'tag', meta: 'Quoted by the pallet' },
  { icon: 'ship', tileBg: '#0A1A3D', tileFg: '#FFFFFF', title: 'Ocean', body: 'Our lowest price for heavy or non-urgent goods, shipped by container across the sea.', metaIcon: 'clock', meta: '7–12 business days' },
  { icon: 'plane', tileBg: '#FF7A1A', tileFg: '#0A1A3D', title: 'Air', body: 'For shipments that can’t wait: Standard Air flies your package door to door.', metaIcon: 'clock', meta: '3–5 business days' },
];

const faqs = [
  { q: 'How is my shipping price worked out?', a: 'By billable weight, destination and service. Billable weight is the greater of the actual weight or the dimensional weight, rounded up to the next pound. Fuel is already included, and every extra charge is shown before you pay.' },
  { q: 'How long will my package take?', a: 'It depends on the service you choose: Standard Air arrives in 3–5 business days and Economy Ocean in 7–12. Customs checks can add time.' },
  { q: 'Do I have to pay customs duties?', a: 'Duties and taxes are set by the destination country and billed at cost. We prepare the paperwork and clear customs for you for a flat fee per shipment.' },
  { q: 'Can you pick up from my home or business?', a: 'Yes. Book a door pickup when you ship, or drop off for free at [DROP-OFF LOCATIONS]. Business accounts can set up regular scheduled pickups.' },
  { q: 'What can’t I ship?', a: 'Hazardous materials, cash and items banned by the destination country can’t be shipped. [Link to your full list of restricted items.]' },
  { q: 'What if my package is lost or damaged?', a: 'Contact us and we’ll trace it right away. Insured shipments are covered up to their declared value; claims must be filed within [NUMBER] days of the delivery date.' },
];

const perks: { icon: IconName; title: string; body: string }[] = [
  { icon: 'tag', title: 'Upfront pricing', body: 'See the full price, fuel included, before you book.' },
  { icon: 'target', title: 'Live tracking', body: 'Every scan, from pickup to the doorstep.' },
  { icon: 'fileCheck', title: 'Customs handled', body: 'We prepare and clear the paperwork for you.' },
  { icon: 'shield', title: 'Insured shipping', body: 'Cover any package for its declared value.' },
];

export default function Home() {
  const ready = usePageReady();
  const servicesIn = useStaggerIn<HTMLDivElement>();
  const perksIn = useStaggerIn<HTMLDivElement>();

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <motion.div
          className="hero-media"
          initial={{ scale: 1.12 }}
          animate={ready ? { scale: 1 } : undefined}
          transition={{ duration: 2.2, ease }}
        >
          <img src={heroImage} alt="" />
        </motion.div>
        <div className="hero-scrim" aria-hidden="true" />

        <motion.div className="container hero-content" variants={heroText} initial="hidden" animate={ready ? 'show' : 'hidden'}>
          <motion.div className="hero-pill" variants={heroItem}>
            <span className="dot" />
            Parcel · Freight · Ocean · Air
          </motion.div>
          <motion.h1 id="hero-title" variants={heroItem}>Ship Anywhere With Confidence</motion.h1>
          <motion.p variants={heroItem}>
            Door-to-door parcel and freight shipping with upfront rates, live tracking and customs handled — all in one place.
          </motion.p>
          <motion.div className="hero-actions" variants={heroItem}>
            <motion.span whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
              <Link to="/rates" className="btn btn-primary">
                Get a rate <Icon name="arrowRight" strokeWidth={2} />
              </Link>
            </motion.span>
            <motion.span whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
              <Link to="/track" className="btn btn-ghost-light">
                <Icon name="target" /> Track a package
              </Link>
            </motion.span>
          </motion.div>
        </motion.div>
      </section>

      <section id="services" className="container services" aria-labelledby="services-title">
        <Reveal className="section-head">
          <div>
            <span className="eyebrow">Services</span>
            <h2 id="services-title" className="section-title">One partner for every shipment</h2>
            <p className="lead">From a single envelope to a full container, pick the speed and price that fit. We handle pickup, customs and delivery.</p>
          </div>
          <Link to="/rates" className="text-link" style={{ fontSize: 16 }}>
            Compare all rates <Icon name="arrowRight" size={18} strokeWidth={2} />
          </Link>
        </Reveal>

        <motion.div className="service-grid" variants={stagger} {...servicesIn}>
          {serviceCards.map((s) => (
            <motion.article
              key={s.title}
              className="card service-card"
              variants={rise}
              whileHover={{ y: -6, boxShadow: '0 18px 40px rgba(10, 26, 61, 0.12)' }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            >
              <span className="icon-tile" style={{ background: s.tileBg, color: s.tileFg }}>
                <Icon name={s.icon} size={26} />
              </span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
              <span className="service-meta">
                <Icon name={s.metaIcon} size={16} strokeWidth={2} />
                {s.meta}
              </span>
            </motion.article>
          ))}
        </motion.div>
      </section>

      <section id="about" className="about" aria-labelledby="about-title">
        <div className="container">
          <Reveal className="about-copy">
            <span className="eyebrow">About us</span>
            <h2 id="about-title" className="section-title">Built to make shipping simple</h2>
            <p>
              Freightaway gives families and businesses one easy way to ship between [YOUR REGIONS]. You get the full price up
              front, one tracking number from pickup to delivery, and a team you can actually reach.
            </p>
            <p>[Your story: who started the company, when, and why.]</p>
            {/* TODO: point this at your team page. */}
            <a href="#about" className="btn btn-dark btn-md" style={{ marginTop: 6 }}>
              Meet the team <Icon name="arrowRight" size={18} strokeWidth={2} />
            </a>
          </Reveal>
          {/* Replace with an <img> of your team or warehouse. */}
          <Reveal className="picture-slot" delay={0.12} y={40}>
            Team or warehouse photo
          </Reveal>
        </div>
      </section>

      <section id="faq" className="container faq" aria-labelledby="faq-title">
        <Reveal className="faq-intro">
          <span className="eyebrow">FAQ</span>
          <h2 id="faq-title" className="section-title">Questions, answered</h2>
          <p className="lead">Can’t find what you’re looking for? Our team is happy to help.</p>
          <a href="mailto:[YOUR SUPPORT EMAIL]" className="btn btn-outline btn-md" style={{ marginTop: 6 }}>
            <Icon name="help" size={18} /> Contact support
          </a>
        </Reveal>
        <Reveal className="faq-list" delay={0.1}>
          {faqs.map((f, i) => (
            <FaqItem key={f.q} id={`faq-${i}`} question={f.q} answer={f.a} defaultOpen={i === 0} />
          ))}
        </Reveal>
      </section>

      <section className="container perks" aria-label="Why ship with Freightaway">
        <motion.div className="perks-grid" variants={stagger} {...perksIn}>
          {perks.map((p) => (
            <motion.div key={p.title} className="perk" variants={rise}>
              <span className="icon-tile"><Icon name={p.icon} size={22} /></span>
              <div>
                <strong>{p.title}</strong>
                <span>{p.body}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </>
  );
}

function FaqItem({ id, question, answer, defaultOpen }: { id: string; question: string; answer: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <div className={`faq-item${open ? ' open' : ''}`}>
      <h3>
        <button
          type="button"
          className="faq-trigger"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-button`}
          onClick={() => setOpen((o) => !o)}
        >
          {question}
          <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }} style={{ display: 'flex', color: 'var(--cobalt)' }}>
            <Icon name="chevronDown" strokeWidth={2} />
          </motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-panel`}
            role="region"
            aria-labelledby={`${id}-button`}
            className="faq-answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease }}
            style={{ overflow: 'hidden' }}
          >
            <p>{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
