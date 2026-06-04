import React from 'react';
import { motion } from 'framer-motion';
import styles from './SchedulePage.module.css';

const SchedulePage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.96 },
    visible: {
      opacity: 1, y: 0, scale: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section className={styles.section}>
      <div className="container">

        {/* Hero Section */}
        <motion.div
          className={styles.heroSection}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className={styles.heroIconBg}>
            <span className="material-symbols-outlined text-primary">calendar_month</span>
          </div>
          <h2 className={`headline-lg text-primary ${styles.heroTitle}`}>پروگرام شیڈول</h2>
          <div className={styles.dividerRow}>
            <div className={styles.taperedLine}></div>
            <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            <div className={styles.taperedLine}></div>
          </div>
          <p className="body-lg text-on-surface-variant" style={{ maxWidth: '42rem', margin: '0 auto' }}>
            آستانہ عالیہ پر ہونے والی محافل کا ہفتہ وار شیڈول
          </p>
        </motion.div>

        {/* Schedule Grid */}
        <motion.div
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Har Budh */}
          <motion.div className={styles.card} variants={itemVariants}>
            <div className={styles.iconCircle}>
              <span className="material-symbols-outlined text-primary" style={{ fontSize: '36px' }}>event_repeat</span>
            </div>
            <h3 className="headline-md text-primary" style={{ marginBottom: '24px' }}>ہر بدھ</h3>

            <div className={styles.activityList}>
              <div className={styles.activityItem}>
                <span className="material-symbols-outlined text-primary">groups</span>
                <span className="label-lg text-primary">آغازِ محفل</span>
                <p className="body-md text-on-surface">بعد از نمازِ عشاء</p>
              </div>
              <div className={styles.activityItem}>
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>prayer_times</span>
                <span className="label-lg text-primary">اختتامی دعا</span>
                <p className="body-md text-on-surface">رات 12:00 بجے</p>
              </div>
              <div className={styles.activityItem}>
                <span className="material-symbols-outlined text-primary">restaurant</span>
                <span className="label-lg text-primary">وسیع لنگر کا انتظام</span>
                <p className="body-md text-on-surface">دعا کے فوراً بعد</p>
              </div>
            </div>
          </motion.div>

          {/* Har Jumeraat */}
          <motion.div className={styles.cardHighlighted} variants={itemVariants}>
            <div className={styles.iconCircleHighlighted}>
              <span className="material-symbols-outlined text-on-primary" style={{ fontSize: '48px' }}>auto_awesome</span>
            </div>
            <h3 className="headline-md text-primary" style={{ marginBottom: '24px' }}>ہر جمعرات</h3>

            <div className={styles.activityList}>
              <div className={styles.activityItemHighlighted}>
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>prayer_times</span>
                <span className="label-lg text-primary">محفل</span>
                <p className="body-md text-on-surface">نمازِ عصر سے طلوعِ آفتاب (فجر) تک</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '12px', background: 'rgba(235, 207, 97, 0.1)', padding: '6px 16px', borderRadius: '99px' }}>
                  <span className="material-symbols-outlined text-primary" style={{ fontSize: '18px' }}>location_on</span>
                  <span className="label-lg text-primary">جامع مسجد داتا دربار لاہور</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Har Itwar */}
          <motion.div className={styles.card} variants={itemVariants}>
            <div className={styles.iconCircle}>
              <span className="material-symbols-outlined text-primary" style={{ fontSize: '36px' }}>celebration</span>
            </div>
            <h3 className="headline-md text-primary" style={{ marginBottom: '24px' }}>ہر اتوار</h3>

            <div className={styles.activityList}>
              <div className={styles.activityItem}>
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>prayer_times</span>
                <span className="label-lg text-primary">محفل</span>
                <p className="body-md text-on-surface">نمازِ عصر سے طلوعِ آفتاب (فجر) تک</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '12px', background: 'rgba(235, 207, 97, 0.1)', padding: '6px 16px', borderRadius: '99px' }}>
                  <span className="material-symbols-outlined text-primary" style={{ fontSize: '18px' }}>location_on</span>
                  <span className="label-lg text-primary">جامع مسجد داتا دربار لاہور</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Note Section */}
        <motion.section
          className={styles.noteSection}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className={styles.noteIcon}>
            <span className="material-symbols-outlined text-primary" style={{ fontSize: '60px' }}>info</span>
          </div>
          <div className={styles.noteText}>
            <h4 className="headline-sm text-primary" style={{ marginBottom: '8px' }}>ضروری نوٹ</h4>
            <p className="body-md text-on-surface-variant">
              کسی بھی ہنگامی تبدیلی یا مخصوص تعطیلات کی صورت میں شیڈول میں تبدیلی ہو سکتی ہے۔ تازہ ترین معلومات کے لیے براہ کرم ہمارے رابطہ نمبرز پر رابطہ کریں۔ .
            </p>
          </div>
        </motion.section>

      </div>
    </section>
  );
};

export default SchedulePage;
