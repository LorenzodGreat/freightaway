import { useState, type FormEvent } from 'react';
import { Link } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { AuthLayout, FormAlert, GoogleMark } from '../components/AuthLayout';
import { Icon } from '../components/Icon';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState<'idle' | 'loading' | 'done'>('idle');

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setAttempt((n) => n + 1);
    if (email.indexOf('@') < 1) return setError('Enter the email address you used to sign up.');
    if (!password) return setError('Enter your password.');
    setError('');
    setStatus('loading');
    // TODO: replace with a call to your auth API.
    window.setTimeout(() => setStatus('done'), 1100);
  };

  return (
    <AuthLayout
      imagePosition="30% center"
      pitch={
        <>
          <h2>Every shipment, one sign-in</h2>
          <p>Pick up where you left off: see what’s on the way, rebook a past shipment, and change your delivery options.</p>
        </>
      }
    >
      <div className="intro">
        <h1>Welcome back</h1>
        <p>Sign in to track shipments, manage pickups and see your updates.</p>
      </div>

      <form className="auth-form" onSubmit={onSubmit} noValidate>
        <AnimatePresence initial={false}>
          {error && (
            <FormAlert kind="error" shakeKey={attempt}>
              <Icon name="alert" size={18} strokeWidth={2} style={{ flex: 'none', marginTop: 1 }} />
              {error}
            </FormAlert>
          )}
          {status === 'done' && (
            <FormAlert kind="success">
              <Icon name="check" size={18} strokeWidth={2.2} style={{ flex: 'none', marginTop: 1 }} />
              You’re signed in. (Demo: connect this form to your auth service.)
            </FormAlert>
          )}
        </AnimatePresence>

        <div className="form-field">
          <label htmlFor="login-email">Email</label>
          <span className="input">
            <Icon name="mail" size={18} style={{ color: 'var(--subtle)' }} />
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError('');
              }}
            />
          </span>
        </div>

        <div className="form-field">
          <div className="label-row">
            <label htmlFor="login-password">Password</label>
            {/* TODO: link to your password-reset flow. */}
            <a href="#" onClick={(e) => e.preventDefault()}>Forgot password?</a>
          </div>
          <span className="input has-action">
            <Icon name="lock" size={18} style={{ color: 'var(--subtle)' }} />
            <input
              id="login-password"
              type={show ? 'text' : 'password'}
              autoComplete="current-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
            />
            <button type="button" className="icon-btn" aria-label={show ? 'Hide password' : 'Show password'} aria-pressed={show} onClick={() => setShow((s) => !s)}>
              <Icon name={show ? 'eyeOff' : 'eye'} />
            </button>
          </span>
        </div>

        <label className="check" htmlFor="login-remember" style={{ alignItems: 'center', fontSize: 15 }}>
          <input id="login-remember" type="checkbox" checked={remember} onChange={() => setRemember((r) => !r)} />
          Keep me signed in on this device
        </label>

        <motion.button type="submit" className="btn btn-primary btn-block" whileTap={{ scale: 0.98 }} disabled={status === 'loading'} aria-busy={status === 'loading'}>
          {status === 'loading' ? (
            <>
              <motion.span
                style={{ width: 18, height: 18, borderRadius: '50%', border: '2.5px solid rgba(255,255,255,0.35)', borderTopColor: '#fff' }}
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 0.7, ease: 'linear' }}
              />
              Signing in…
            </>
          ) : (
            <>
              Sign in <Icon name="arrowRight" size={18} strokeWidth={2} />
            </>
          )}
        </motion.button>
      </form>

      <div className="divider"><span />or<span /></div>

      <div className="auth-alt">
        {/* TODO: start your Google OAuth flow here. */}
        <motion.button type="button" className="btn btn-outline btn-block" style={{ minHeight: 52, fontSize: 16 }} whileTap={{ scale: 0.98 }}>
          <GoogleMark /> Sign in with Google
        </motion.button>
        <Link to="/track" className="btn btn-outline btn-block" style={{ minHeight: 52, fontSize: 16 }}>
          <Icon name="target" size={18} /> Track a package without signing in
        </Link>
      </div>

      <p className="auth-switch">New to Freightaway? <Link to="/signup">Create an account</Link></p>
    </AuthLayout>
  );
}
