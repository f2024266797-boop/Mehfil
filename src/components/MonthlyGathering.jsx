import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import styles from './MonthlyGathering.module.css';

const MonthlyGathering = () => {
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
    <div className={styles.section}>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.heroGlow}></div>
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWbvyhThaF28UNNjStnWVXhxHJ4CeYOwopkhgn5nvMMuuR_2T83htwcSHcKbLPI6laDYitJ3HzM5B6WGWyz1yKhIpaZYedYGx6tHwWw-AmCKWA3V6sTSg5UlB16I9kNQlsV7SuytmqBw8wiYhoSO3-rKzOqONScFXNuQZhKvfZ3EHQN8fnC4QTjuebNt0Vwvv6ZfJU_yEg5sa5nTV9QNj2eX55JLjEAJ0BzvG5R2PZF1H-dyvsWanICPEW7IAppyQvINd55jvV1R3Y" 
          alt="Grand Mosque Interior" 
          className={styles.heroImage} 
        />
        <div className={styles.heroOverlay}></div>
        
        <motion.div 
          className={styles.heroContent}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className={styles.tag}>
            <span className="text-primary font-bold label-lg" style={{ letterSpacing: '0.5px' }}>آستانہ عالیہ نیسپاک شریف لاہور</span>
          </div>
          <h2 className={`headline-lg text-primary ${styles.mainTitle}`}>ماہانہ محفل</h2>
          <p className={`body-lg text-on-surface-variant ${styles.description}`}>
            ایک روحانی سفر، ذکر و نعت اور دعاؤں کی بابرکت رات جو آپ کے قلب و روح کو سکون کی وادیوں میں لے جائے گی۔
          </p>
          <div className={styles.actionButtons}>
            <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.98 }}>
              <Link to="/contact" className={styles.btnPrimary}>
                لوکیشن حاصل کریں
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.98 }}>
              <Link to="/contact" className={styles.btnSecondary}>
                رابطہ کریں
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Divider */}
      <div className="container" style={{ margin: '64px auto' }}>
        <div className="tapered-divider" style={{ width: '100%', maxWidth: '256px', margin: '0 auto' }}></div>
      </div>

      <div className="container">
        {/* Time Details Section */}
        <motion.section 
          className={styles.timeSection}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className={styles.timeGrid}>
            {/* Main Time Card */}
            <motion.div className={styles.card} variants={itemVariants}>
              <span className="material-symbols-outlined text-primary" style={{ fontSize: '48px', marginBottom: '24px' }}>auto_awesome</span>
              <h3 className="headline-md text-primary" style={{ marginBottom: '32px' }}>وقتِ مبارک</h3>
              
              <div className={styles.timeDetails}>
                <div className={styles.timeSlot}>
                  <span className={`material-symbols-outlined ${styles.timeSlotIcon}`}>wb_twilight</span>
                  <p className="body-lg text-on-surface-variant" style={{ marginBottom: '4px' }}>آغاز</p>
                  <p className="headline-sm text-primary">بعد از نمازِ عشاء</p>
                </div>
                <div className={styles.divider}></div>
                <div className={styles.timeSlot}>
                  <span className={`material-symbols-outlined ${styles.timeSlotIcon}`}>nights_stay</span>
                  <p className="body-lg text-on-surface-variant" style={{ marginBottom: '4px' }}>اختتام</p>
                  <p className="headline-sm text-primary">تا اختتامِ محفل</p>
                </div>
              </div>
              <p className="body-md text-on-surface-variant" style={{ marginTop: '40px', maxWidth: '400px' }}>
                رات بھر ذکرِ الٰہی، حمد و نعت اور خصوصی دعاؤں کا سلسلہ جاری رہے گا۔
              </p>
            </motion.div>

            {/* Leadership Card */}
            <motion.div className={`${styles.card} ${styles.leadershipCard}`} variants={itemVariants}>
              <span className="material-symbols-outlined text-primary-fixed" style={{ fontSize: '48px', marginBottom: '24px' }}>verified_user</span>
              <span className="text-primary-fixed label-lg" style={{ marginBottom: '24px' }}>زیرِ صدارت (سربراہی)</span>
              <p className={styles.leadershipSubtitle}>پیرِ طریقت رہبرِ شریعت</p>
              <h4 className={styles.leadershipTitle}>حضرت امیر مدثر احمد</h4>
              <p className={styles.leadershipSuffix}>خان نیازی محمدی سیفی مجددی</p>
            </motion.div>
          </div>
        </motion.section>

        {/* Highlights Section */}
        <motion.section 
          className={styles.highlightsSection}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <h3 className="headline-md text-center text-primary" style={{ marginBottom: '64px' }}>محفل کے روح پرور پہلو</h3>
          <div className={styles.highlightsGrid}>
            <motion.div className={styles.highlightCard} variants={itemVariants}>
              <span className="material-symbols-outlined text-primary" style={{ fontSize: '40px', marginBottom: '24px' }}>library_books</span>
              <h4 className="headline-sm text-primary" style={{ marginBottom: '16px' }}>ذکر و نعت</h4>
              <p className="body-md text-on-surface-variant">عشقِ مصطفیٰ ﷺ میں ڈوبی ہوئی نعتیں اور قلبی سکون کے لیے ذکرِ الٰہی کی محفل۔</p>
            </motion.div>

            <motion.div className={styles.highlightCard} variants={itemVariants}>
              <span className="material-symbols-outlined text-primary" style={{ fontSize: '40px', marginBottom: '24px' }}>mosque</span>
              <h4 className="headline-sm text-primary" style={{ marginBottom: '16px' }}>خصوصی دعا</h4>
              <p className="body-md text-on-surface-variant">امتِ مسلمہ کی فلاح، ملک کی سلامتی اور ذاتی حاجات کے لیے رقت آمیز دعا۔</p>
            </motion.div>

            <motion.div className={styles.highlightCard} variants={itemVariants}>
              <span className="material-symbols-outlined text-primary" style={{ fontSize: '40px', marginBottom: '24px' }}>groups</span>
              <h4 className="headline-sm text-primary" style={{ marginBottom: '16px' }}>روحانی تربیت</h4>
              <p className="body-md text-on-surface-variant">بزرگانِ دین کے نقشِ قدم پر چلنے اور اخلاقی تربیت کے لیے اکابرین کے ارشادات۔</p>
            </motion.div>
          </div>
        </motion.section>

        {/* Langar Section */}
        <motion.section 
          className={styles.langarSection}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className={styles.langarContainer}>
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkOi50O9wDo8QheOJAOYob1RBwogWSxKJV8WEPXp1tVQ0WS881O9yqS5pLjit6WL7WBpAL_bEHanmjmhBZRtWOguQCulyFTj0wL2j21nGHRSLR2a7hRhAjZX2SUCAyMTBcTAOq3kA3JRarIAfWBMQY3Z5cnya5O_6FaacUSFmHvd9pPjP2mnTHg8TgkSVJinUr4TwUZ5WnQDRNvDKCYzDvR04yD7aayEx2_tyY9V3dAPi2-jxpBJpNX3YqqTUSXBo3eqlyhZ3b_FH0" 
              alt="Langar Arrangement" 
              className={styles.langarImage} 
            />
            <div className={styles.langarOverlay}></div>
            
            <div className={styles.langarContent}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                <span className="material-symbols-outlined text-primary" style={{ fontSize: '48px' }}>restaurant</span>
                <h2 className="headline-md text-primary">لنگر کا وسیع انتظام</h2>
              </div>
              <p className="body-lg text-on-surface" style={{ marginBottom: '32px', lineHeight: '1.8' }}>
                تمام زائرین اور حاضرینِ محفل کے لیے بعد از روحانی نشست، لنگرِ عام کا باقاعدہ اور پروقار انتظام کیا گیا ہے۔
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#ceb349' }}>
                <span className="material-symbols-outlined">verified</span>
                <span className="font-bold body-md">برکت و سخاوت کا دسترخوان</span>
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default MonthlyGathering;
