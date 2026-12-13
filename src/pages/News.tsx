import { useState, type FormEvent } from 'react';
import { Link } from 'react-router';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import { GridLines } from '../components/GridLines';
import { Icon } from '../components/Icon';
import { Reveal } from '../components/Reveal';
import { usePageReady } from '../components/transition-context';
import { categories, featured, posts, type Category } from '../data/news';

const ease = [0.22, 1, 0.36, 1] as const;
type Filter = 'all' | Category;
const filterOrder: Filter[] = ['all', 'ship', 'promo', 'alert', 'company'];

export default function News() {
  const ready = usePageReady();
  const [filter, setFilter] = useState<Filter>('all');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const visible = posts.filter((p) => filter === 'all' || p.cat === filter);
  const showFeatured = filter === 'all' || filter === featured.cat;
  const count = (f: Filter) =>
    f === 'all' ? posts.length + 1 : posts.filter((p) => p.cat === f).length + (featured.cat === f ? 1 : 0);

  const onSubscribe = (e: FormEvent) => {
    e.preventDefault();
    // TODO: send `email` to your mailing-list provider.
    if (email.indexOf('@') > 0) setSubscribed(true);
  };

  return (
    <>
      <section className="band news-band" aria-labelledby="news-title">
        <GridLines arc={false} />
        <motion.div
          className="container news-head"
          initial={{ opacity: 0, y: 24 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.7, ease }}
        >
          <div>
            <h1 id="news-title" className="page-title">News &amp; updates</h1>
            <p className="band-lead" style={{ maxWidth: 560 }}>
              Service alerts, shipping deadlines and deals in one place. <Link to="/login" style={{ color: '#fff' }}>Sign in</Link> to see the latest on your own shipments.
            </p>
          </div>
          <form className="subscribe" onSubmit={onSubscribe}>
            <label htmlFor="news-email">Get updates by email</label>
            <div className="row">
              <span className="pill-field">
                <Icon name="mail" size={18} style={{ color: 'var(--subtle)' }} />
                <input
                  id="news-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setSubscribed(false);
                  }}
                />
              </span>
              <motion.button type="submit" className="btn btn-orange" style={{ minHeight: 54 }} whileTap={{ scale: 0.96 }}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={subscribed ? 'done' : 'idle'}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
                  >
                    {subscribed && <Icon name="check" size={18} strokeWidth={2.4} />}
                    {subscribed ? 'Subscribed' : 'Subscribe'}
                  </motion.span>
                </AnimatePresence>
              </motion.button>
            </div>
            <small>One email a week at most. Unsubscribe any time.</small>
          </form>
        </motion.div>
      </section>

      <div className="container news-main">
        <Reveal className="alert-banner" role="status">
          <span className="icon-tile"><Icon name="calendar" size={22} strokeWidth={1.9} /></span>
          <span className="copy">
            <strong>Holiday shipping deadline: Standard Air by Tuesday, Dec 16</strong>
            <span>Ship by then for delivery before Christmas. Ocean shipments booked now arrive after the holidays.</span>
          </span>
          <Link to="/rates" className="text-link">Check rates <Icon name="arrowRight" size={16} strokeWidth={2} /></Link>
        </Reveal>

        <Reveal delay={0.05}>
          <LayoutGroup id="news-filter">
            <div className="filters" role="group" aria-label="Filter news">
              {filterOrder.map((f) => {
                const on = f === filter;
                return (
                  <motion.button
                    key={f}
                    type="button"
                    className="filter-btn"
                    aria-pressed={on}
                    onClick={() => setFilter(f)}
                    whileTap={{ scale: 0.96 }}
                  >
                    {on && <motion.span className="thumb" layoutId="filter-thumb" transition={{ type: 'spring', stiffness: 500, damping: 38 }} />}
                    <span className="label">{f === 'all' ? 'All' : categories[f].label}</span>
                    <span className="count">{count(f)}</span>
                  </motion.button>
                );
              })}
            </div>
          </LayoutGroup>
        </Reveal>

        <AnimatePresence initial={false}>
          {showFeatured && (
            <motion.div
              key="featured"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease }}
              style={{ overflow: 'hidden' }}
            >
              <Reveal>
                <article className="card featured">
                  <div className="featured-art" aria-hidden="true">
                    <FeaturedArt animate={ready} />
                    <span className="tag">Featured</span>
                  </div>
                  <div className="featured-body">
                    <span className="meta-row">
                      <span className="chip" style={{ background: categories.promo.bg, color: categories.promo.fg }}>Promotion</span>
                      <time dateTime={featured.iso}>{featured.date}</time>
                    </span>
                    <h2>{featured.title}</h2>
                    <p>{featured.excerpt}</p>
                    <span className="promo-code">Use code <strong>{featured.code}</strong></span>
                    <motion.span whileHover={{ x: 3 }} whileTap={{ scale: 0.97 }} style={{ marginTop: 4 }}>
                      <Link to="/rates" className="btn btn-primary btn-md">
                        Book a pickup <Icon name="arrowRight" size={18} strokeWidth={2} />
                      </Link>
                    </motion.span>
                  </div>
                </article>
              </Reveal>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div layout className="post-grid">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((p, i) => (
              <motion.article
                key={p.id}
                layout
                className="card post"
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={ready ? { opacity: 1, scale: 1, y: 0 } : undefined}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
                transition={{ duration: 0.4, ease, delay: ready ? 0.2 + i * 0.05 : 0 }}
                whileHover={{ y: -4, boxShadow: '0 14px 30px rgba(10, 26, 61, 0.10)' }}
              >
                <span className="meta-row">
                  <span className="chip" style={{ background: categories[p.cat].bg, color: categories[p.cat].fg }}>{categories[p.cat].chip}</span>
                  <time dateTime={p.iso}>{p.date}</time>
                </span>
                <h3>{p.title}</h3>
                <p>{p.excerpt}</p>
                {/* TODO: link each post to its own article page. */}
                <a href="#" className="text-link" onClick={(e) => e.preventDefault()}>
                  Read more <Icon name="arrowRight" size={16} strokeWidth={2} />
                </a>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {visible.length === 0 && !showFeatured && <p className="empty-note">No posts in this category yet.</p>}

        <motion.button type="button" className="btn btn-outline btn-md" style={{ alignSelf: 'center' }} whileTap={{ scale: 0.97 }}>
          Load older posts
        </motion.button>
      </div>
    </>
  );
}

function FeaturedArt({ animate }: { animate: boolean }) {
  const boxes = [
    { x: 70, y: 196, fill: '#1F5BFF' },
    { x: 144, y: 196, fill: '#FF7A1A' },
    { x: 218, y: 196, fill: '#5B86FF' },
    { x: 107, y: 150, fill: '#EEF2FA' },
    { x: 181, y: 150, fill: '#1F5BFF' },
    { x: 144, y: 104, fill: '#FF9F4D' },
  ];
  return (
    <svg viewBox="0 0 360 300" preserveAspectRatio="xMidYMid slice">
      <path d="M0 80 H360 M0 160 H360 M0 240 H360 M90 0 V300 M180 0 V300 M270 0 V300" stroke="#16295A" strokeWidth="1" />
      <motion.path
        d="M40 120 Q 180 20 320 90"
        fill="none"
        stroke="#FF8A2B"
        strokeWidth="2.5"
        strokeDasharray="7 7"
        initial={{ pathLength: 0 }}
        animate={animate ? { pathLength: 1 } : undefined}
        transition={{ duration: 1.4, delay: 0.4, ease: 'easeInOut' }}
      />
      <circle cx="40" cy="120" r="7" fill="#FF8A2B" />
      <circle cx="320" cy="90" r="9" fill="#0A1A3D" stroke="#FFFFFF" strokeWidth="2.5" />
      <g stroke="#0A1A3D" strokeWidth="1.5">
        {boxes.map((b, i) => (
          <motion.rect
            key={i}
            x={b.x}
            y={b.y}
            width="72"
            height="44"
            fill={b.fill}
            initial={{ y: -60, opacity: 0 }}
            animate={animate ? { y: 0, opacity: 1 } : undefined}
            transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.3 + i * 0.1 }}
          />
        ))}
      </g>
      <path d="M0 252 Q 45 242 90 252 T 180 252 T 270 252 T 360 252 V300 H0 Z" fill="#163A82" />
    </svg>
  );
}
