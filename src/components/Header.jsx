import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import styles from './Header.module.css';
import { motion } from 'framer-motion';

const Header = () => {
  const location = useLocation();

  return (
    <div className={styles.headerWrapper}>
      <motion.header 
        className={styles.header}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
      >
        <div className={styles.leftSection}>
          <Link to="/" className={`${styles.title} headline-sm`} style={{ textDecoration: 'none' }}>
            <span className="material-symbols-outlined text-primary" style={{ fontSize: '28px', fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
            محفلِ ذکر و نعت
          </Link>
        </div>

        <nav className={styles.nav}>
          <Link to="/" className={`${styles.navLinkContainer} ${location.pathname === '/' ? styles.activeNav : ''}`}>
            صفحہ اول
            {location.pathname === '/' && (
              <motion.div 
                layoutId="activeNavIndicator" 
                className={styles.activeIndicator}
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
          </Link>
          <Link to="/schedule" className={`${styles.navLinkContainer} ${location.pathname === '/schedule' ? styles.activeNav : ''}`}>
            شیڈول
            {location.pathname === '/schedule' && (
              <motion.div 
                layoutId="activeNavIndicator" 
                className={styles.activeIndicator}
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
          </Link>
          <Link to="/monthly-gathering" className={`${styles.navLinkContainer} ${location.pathname === '/monthly-gathering' ? styles.activeNav : ''}`}>
            ماہانہ محفل
            {location.pathname === '/monthly-gathering' && (
              <motion.div 
                layoutId="activeNavIndicator" 
                className={styles.activeIndicator}
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
          </Link>
          <Link to="/contact" className={`${styles.navLinkContainer} ${location.pathname === '/contact' ? styles.activeNav : ''}`}>
            پتہ و رابطہ
            {location.pathname === '/contact' && (
              <motion.div 
                layoutId="activeNavIndicator" 
                className={styles.activeIndicator}
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
          </Link>
        </nav>
      </motion.header>
    </div>
  );
};

export default Header;
