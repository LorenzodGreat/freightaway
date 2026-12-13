import { Link } from 'react-router';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <span className="wordmark">Freightaway</span>
        <nav aria-label="Footer">
          <Link to="/rates">Rates</Link>
          <Link to="/track">Track</Link>
          <Link to="/news">News</Link>
          <Link to="/#faq">Contact</Link>
        </nav>
        <span>© {new Date().getFullYear()} Freightaway Shipping</span>
      </div>
    </footer>
  );
}
