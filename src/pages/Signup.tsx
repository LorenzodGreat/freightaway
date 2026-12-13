import { useState, type FormEvent } from 'react';
import { Link } from 'react-router';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import { AuthLayout, FormAlert, GoogleMark } from '../components/AuthLayout';
import { Icon } from '../components/Icon';

type AccountType = 'personal' | 'business';

const benefits = [
  ['All your shipments in one place.', 'No more digging for tracking numbers.'],
  ['A text on delivery day,', 'plus alerts if anything changes.'],
  ['Saved addresses,', 'so you can rebook a shipment in seconds.'],
];

export default function Signup() {
  const [type, setType] = useState<AccountType>('personal');
  const [company, setCompany] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [terms, setTerms] = useState(false);
  const [promo, setPromo] = useState(false);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);
  const [done, setDone] = useState(false);

  const rules = [
    { label: 'At least 8 characters', ok: password.length >= 8 },
    { label: 'A number', ok: /\d/.test(password) },
    { label: 'A letter', ok: /[a-zA-Z]/.test(password) },
  ];

  const edit = <T,>(setter: (v: T) => void) => (v: T) => {
    setter(v);
    setError('');
    setDone(false);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setAttempt((n) => n + 1);
    let message = '';
    if (type === 'business' && !company.trim()) message = 'Enter your company name.';
    else if (!name.trim()) message = 'Enter your full name.';
    else if (email.indexOf('@') < 1) message = 'Enter a valid email address.';
    else if (!rules.every((r) => r.ok)) message = 'Your password needs at least 8 characters, including a letter and a number.';
    else if (!terms) message = 'Please agree to the Terms of Service and Privacy Policy.';
    setError(message);
    // TODO: send the form to your sign-up API.
    setDone(!message);
  };

  return (
    <AuthLayout
      imagePosition="75% center"
      pitch={
        <>
          <h2>Ship faster with a free account</h2>
          <ul className="benefits">
            {benefits.map(([strong, rest]) => (
              <li key={strong}>
                <span className="tick"><Icon name="check" size={16} strokeWidth={2.6} /></span>
                <span><strong style={{ fontWeight: 600 }}>{strong}</strong> {rest}</span>
              </li>
            ))}
          </ul>
        </>
      }
    >
      <div className="intro">
        <h1>Create your account</h1>
        <p>It takes about a minute. No card needed until you ship.</p>
      </div>

      <form className="auth-form" onSubmit={onSubmit} noValidate>
        <fieldset style={{ margin: 0, padding: 0, border: 0, minWidth: 0 }}>
          <legend style={{ padding: 0, marginBottom: 8, fontSize: 14, fontWeight: 600 }}>Account type</legend>
          <LayoutGroup id="account-type">
            <div className="segmented light" style={{ display: 'grid', width: '100%' }}>
              {(['personal', 'business'] as const).map((t) => (
                <button key={t} type="button" aria-pressed={type === t} onClick={() => edit(setType)(t)}>
                  {type === t && <motion.span className="seg-thumb" layoutId="type-thumb" transition={{ type: 'spring', stiffness: 500, damping: 38 }} />}
                  <span>{t === 'personal' ? 'Personal' : 'Business'}</span>
                </button>
              ))}
            </div>
          </LayoutGroup>
        </fieldset>

        <AnimatePresence initial={false}>
          {error && (
            <FormAlert kind="error" shakeKey={attempt}>
              <Icon name="alert" size={18} strokeWidth={2} style={{ flex: 'none', marginTop: 1 }} />
              {error}
            </FormAlert>
          )}
          {done && (
            <FormAlert kind="success">
              <Icon name="check" size={18} strokeWidth={2.2} style={{ flex: 'none', marginTop: 1 }} />
              Account created. Check your email to confirm your address.
            </FormAlert>
          )}
        </AnimatePresence>

        <AnimatePresence initial={false}>
          {type === 'business' && (
            <motion.div
              key="company"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              style={{ overflow: 'hidden', margin: '-3px', padding: '3px' }}
            >
              <div className="form-field">
                <label htmlFor="su-company">Company name</label>
                <span className="input">
                  <input id="su-company" type="text" autoComplete="organization" value={company} onChange={(e) => edit(setCompany)(e.target.value)} />
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="two-col">
          <div className="form-field">
            <label htmlFor="su-name">Full name</label>
            <span className="input">
              <input id="su-name" type="text" autoComplete="name" value={name} onChange={(e) => edit(setName)(e.target.value)} />
            </span>
          </div>
          <div className="form-field">
            <label htmlFor="su-phone">Mobile <span className="optional">(for delivery texts)</span></label>
            <span className="input">
              <input id="su-phone" type="tel" autoComplete="tel" value={phone} onChange={(e) => edit(setPhone)(e.target.value)} />
            </span>
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="su-email">Email</label>
          <span className="input">
            <Icon name="mail" size={18} style={{ color: 'var(--subtle)' }} />
            <input id="su-email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => edit(setEmail)(e.target.value)} />
          </span>
        </div>

        <div className="form-field">
          <label htmlFor="su-password">Password</label>
          <span className="input has-action">
            <Icon name="lock" size={18} style={{ color: 'var(--subtle)' }} />
            <input
              id="su-password"
              type={show ? 'text' : 'password'}
              autoComplete="new-password"
              aria-describedby="su-rules"
              value={password}
              onChange={(e) => edit(setPassword)(e.target.value)}
            />
            <button type="button" className="icon-btn" aria-label={show ? 'Hide password' : 'Show password'} aria-pressed={show} onClick={() => setShow((s) => !s)}>
              <Icon name={show ? 'eyeOff' : 'eye'} />
            </button>
          </span>
          <ul id="su-rules" className="rules">
            {rules.map((r) => (
              <li key={r.label} className={r.ok ? 'ok' : undefined}>
                <motion.span
                  key={String(r.ok)}
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                  style={{ display: 'flex' }}
                >
                  <Icon name={r.ok ? 'check' : 'dot'} size={14} strokeWidth={2.6} />
                </motion.span>
                {r.label}
                <span className="sr-only">{r.ok ? ' (met)' : ' (not met yet)'}</span>
              </li>
            ))}
          </ul>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <label className="check" htmlFor="su-terms">
            <input id="su-terms" type="checkbox" checked={terms} onChange={() => edit(setTerms)(!terms)} />
            {/* TODO: link to your legal pages. */}
            <span>I agree to the <a href="#" onClick={(e) => e.preventDefault()} style={{ fontWeight: 600 }}>Terms of Service</a> and <a href="#" onClick={(e) => e.preventDefault()} style={{ fontWeight: 600 }}>Privacy Policy</a>.</span>
          </label>
          <label className="check" htmlFor="su-promo">
            <input id="su-promo" type="checkbox" checked={promo} onChange={() => setPromo((p) => !p)} />
            <span>Send me deals and news by email (optional).</span>
          </label>
        </div>

        <motion.button type="submit" className="btn btn-primary btn-block" whileTap={{ scale: 0.98 }}>
          Create account <Icon name="arrowRight" size={18} strokeWidth={2} />
        </motion.button>
      </form>

      <div className="divider"><span />or<span /></div>

      {/* TODO: start your Google OAuth flow here. */}
      <motion.button type="button" className="btn btn-outline btn-block" style={{ minHeight: 52, fontSize: 16 }} whileTap={{ scale: 0.98 }}>
        <GoogleMark /> Sign up with Google
      </motion.button>

      <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
    </AuthLayout>
  );
}
