import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import styles from './Schedule.module.css';

const Schedule = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.96 },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section className={styles.section}>
      <div className={styles.glowTopRight}></div>
      <div className={styles.glowBottomLeft}></div>
      
      <div className={`${styles.container} container`}>
        <motion.div 
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div>
            <h3 className="headline-md text-primary">ہفتہ وار پروگرام</h3>
            <p className="text-on-surface-variant" style={{ marginTop: '8px' }}>آستانہ عالیہ پر ہونے والی محافل کا شیڈول</p>
          </div>
          <Link to="/schedule" className={styles.link}>
            مکمل تفصیلات <span className="material-symbols-outlined text-sm">arrow_back</span>
          </Link>
        </motion.div>

        <motion.div 
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Wednesday */}
          <motion.div className={`${styles.card} gold-border`} variants={itemVariants}>
            <div className={styles.iconWrapperSecondary}>
              <span className="material-symbols-outlined text-primary" style={{ fontSize: '30px' }}>auto_stories</span>
            </div>
            <h5 className="headline-sm text-primary" style={{ marginBottom: '8px' }}>بدھ</h5>
            <p className="body-md text-on-surface-variant">بعد از نمازِ عشاء آغازِ محفل، رات 12:00 بجے اختتامی دعا</p>
            <div className={styles.cardFooter}>
              <span className="label-lg text-primary" style={{ opacity: 0.7 }}>بمقام: آستانہ عالیہ</span>
              <span className={`material-symbols-outlined ${styles.iconSecondary}`}>schedule</span>
            </div>
          </motion.div>

          {/* Thursday (Highlighted) */}
          <motion.div className={styles.cardHighlighted} variants={itemVariants}>
            <div className={styles.iconWrapperPrimary}>
              <span className="material-symbols-outlined text-on-primary-container" style={{ fontSize: '30px' }}>temple_hindu</span>
            </div>
            <h5 className="headline-sm text-primary" style={{ marginBottom: '8px' }}>جمعرات</h5>
            <p className="body-md text-on-surface-variant">نمازِ عصر سے طلوعِ آفتاب (فجر) تک محفل</p>
            <div className={styles.cardFooter}>
              <span className="label-lg text-primary">بمقام: جامع مسجد داتا دربار لاہور</span>
              <span className="material-symbols-outlined text-primary animate-pulse-glow">broadcast_on_personal</span>
            </div>
          </motion.div>

          {/* Sunday */}
          <motion.div className={`${styles.card} gold-border`} variants={itemVariants}>
            <div className={styles.iconWrapperSecondary}>
              <span className="material-symbols-outlined text-primary" style={{ fontSize: '30px' }}>groups</span>
            </div>
            <h5 className="headline-sm text-primary" style={{ marginBottom: '8px' }}>اتوار</h5>
            <p className="body-md text-on-surface-variant">نمازِ عصر سے طلوعِ آفتاب (فجر) تک محفل</p>
            <div className={styles.cardFooter}>
              <span className="label-lg text-primary" style={{ opacity: 0.7 }}>بمقام: جامع مسجد داتا دربار لاہور</span>
              <span className={`material-symbols-outlined ${styles.iconSecondary}`}>event</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Schedule;
