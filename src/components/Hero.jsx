import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import styles from './Hero.module.css';

const Hero = () => {
  return (
    <section className={styles.heroSection}>
      <motion.div 
        className={styles.backgroundWrapper}
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <div className={styles.gradientOverlay}></div>
        <div className={styles.darkOverlay}></div>
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCt-g1f0lSxeCjpl1S_kgMMA8_mwBZgRD0iZ1Yd7QcpeVa82KJdatRXcPOCMaO_F0MB9fJpSRV-iMJlyVftICeIuH-tgythkfjvO-ytA3um1FAu_xnrPNpjGlKmL0MvI0_9DPByqt2uwydvOOCwyXc17iF1ukqKEl0leFoj-lFibIhGHrfTWR1RuJIFPK15Pq8Jla5ff-Lq4I6ClwhwzRwsoMPIqsE3EzhzPu4GEgvVAwCV_TOuSubUSw5whQzUNRoMT1nPoTi1Qju" 
          alt="Grand Mosque at Night" 
          className={styles.bgImage}
        />
      </motion.div>

      <div className={`${styles.content} container text-center`}>
        <motion.div 
          className={styles.badge}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="text-primary label-lg">روحانی محفل</span>
        </motion.div>
        
        <motion.h2 
          className={`${styles.title} headline-lg text-primary`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          محفلِ ذکر و نعت
        </motion.h2>
        
        <motion.p 
          className={`${styles.subtitle} headline-sm text-on-surface-variant`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          اللہ والے اللہ سے ملا دیتے ہیں
        </motion.p>
        
        <motion.div 
          className={styles.buttonGroup}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.98 }}>
            <Link to="/contact" className="btn-primary" style={{ textDecoration: 'none' }}>
              شرکت کریں
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.98 }}>
            <Link to="/schedule" className="btn-secondary" style={{ textDecoration: 'none' }}>
              مزید معلومات
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div 
        className={styles.scrollIndicator}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        <motion.span 
          className="material-symbols-outlined text-primary" 
          style={{ fontSize: '32px' }}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          keyboard_double_arrow_down
        </motion.span>
      </motion.div>
    </section>
  );
};

export default Hero;
