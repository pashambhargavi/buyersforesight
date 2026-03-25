import { Link, useLocation } from 'react-router-dom';
import styles from './Navbar.module.css';

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className={styles.navbar}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoIcon}>
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <circle cx="11" cy="11" r="10" stroke="var(--accent)" strokeWidth="1.5"/>
              <circle cx="11" cy="11" r="4" fill="var(--accent)"/>
              <line x1="11" y1="1" x2="11" y2="5" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="11" y1="17" x2="11" y2="21" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="1" y1="11" x2="5" y2="11" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="17" y1="11" x2="21" y2="11" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </span>
          <span className={styles.logoText}>BuyerForeSight</span>
        </Link>

        <div className={styles.nav}>
          <Link
            to="/"
            className={`${styles.navLink} ${location.pathname === '/' ? styles.active : ''}`}
          >
            Dashboard
          </Link>
        </div>

        <div className={styles.badge}>
          <span className={styles.dot}></span>
          Live
        </div>
      </div>
    </nav>
  );
}
