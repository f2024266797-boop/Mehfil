import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import styles from './Footer.module.css';

const Footer = () => {
  const location = useLocation();

  return (
    <>
      <footer className={styles.footer}>
        <div className="headline-sm text-primary-fixed">آستانہ عالیہ نیسپاک شریف لاہور</div>
        
        <div className={styles.contactLinks}>
          <a href="tel:03347098763" className={styles.link}>
            <span className="material-symbols-outlined text-sm">call</span> 03347098763
          </a>
          <a href="tel:03336730625" className={styles.link}>
            <span className="material-symbols-outlined text-sm">call</span> 03336730625
          </a>
        </div>
        
        <p className="body-md text-on-surface-variant text-center" style={{ maxWidth: '32rem' }}>
          © آستانہ عالیہ نیسپاک شریف لاہور - تمام حقوق محفوظ ہیں
        </p>
      </footer>

      {/* Mobile Bottom Navigation */}
      <nav className={styles.mobileNav}>
        <Link to="/" className={location.pathname === '/' ? styles.mobileNavLinkActive : styles.mobileNavLink}>
          <span className={`material-symbols-outlined ${styles.navIcon}`}>home</span>
          <span className={styles.navLabel}>ہوم</span>
        </Link>
        <Link to="/schedule" className={location.pathname === '/schedule' ? styles.mobileNavLinkActive : styles.mobileNavLink}>
          <span className={`material-symbols-outlined ${styles.navIcon}`}>calendar_month</span>
          <span className={styles.navLabel}>شیڈول</span>
        </Link>
        <Link to="/monthly-gathering" className={location.pathname === '/monthly-gathering' ? styles.mobileNavLinkActive : styles.mobileNavLink}>
          <span className={`material-symbols-outlined ${styles.navIcon}`}>mosque</span>
          <span className={styles.navLabel}>محفل</span>
        </Link>
        <Link to="/contact" className={location.pathname === '/contact' ? styles.mobileNavLinkActive : styles.mobileNavLink}>
          <span className={`material-symbols-outlined ${styles.navIcon}`}>location_on</span>
          <span className={styles.navLabel}>پتہ</span>
        </Link>
      </nav>
    </>
  );
};

export default Footer;
