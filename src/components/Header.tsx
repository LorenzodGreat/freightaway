import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { Brand, LogoMark } from './Logo';
import { Icon } from './Icon';
import { navItems } from '../routes';

export function Header() {
  const { pathname, hash } = useLocation();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  // Close the mobile menu whenever the page changes.
  useEffect(() => setOpen(false), [pathname, hash]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    firstLinkRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const isActive = (to: string) => (to.includes('#') ? false : to === pathname);

  return (
    <header className="site-header">
      <div className="container">
        <Brand />

        <nav className="main-nav" aria-label="Main">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end aria-current={isActive(item.to) ? 'page' : undefined}>
              {item.label}
              {isActive(item.to) && (
                <motion.span className="nav-underline" layoutId="nav-underline" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
              )}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <Link to="/login" className="signin">Sign in</Link>
          <motion.span whileHover={{ y: -1 }} whileTap={{ scale: 0.97 }}>
            <Link to="/rates" className="btn btn-primary btn-sm">Ship now</Link>
          </motion.span>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Open menu"
          onClick={() => setOpen(true)}
        >
          <Icon name="menu" size={22} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="mobile-menu-top">
              <LogoMark />
              <button
                type="button"
                className="menu-toggle"
                aria-label="Close menu"
                onClick={() => {
                  setOpen(false);
                  toggleRef.current?.focus();
                }}
              >
                <Icon name="close" size={22} />
              </button>
            </div>
            <motion.nav
              aria-label="Main"
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.15 } } }}
            >
              {navItems.map((item, i) => (
                <motion.div key={item.to} variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}>
                  <Link
                    ref={i === 0 ? firstLinkRef : undefined}
                    to={item.to}
                    aria-current={isActive(item.to) ? 'page' : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </motion.nav>
            <div className="mobile-menu-actions">
              <Link to="/rates" className="btn btn-primary btn-block">Ship now</Link>
              <Link to="/login" className="btn btn-ghost-light btn-block">Sign in</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
