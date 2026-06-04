import React from 'react';
import { motion } from 'framer-motion';
import styles from './Contact.module.css';

const Contact = () => {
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
        
        {/* Header Section */}
        <motion.div 
          className="text-center"
          style={{ marginBottom: '64px' }}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className={`headline-lg text-primary ${styles.title}`}>رابطہ اور مقام</h2>
          <div className="tapered-divider" style={{ width: '256px', margin: '0 auto', marginBottom: '16px' }}></div>
          <p className="body-lg text-on-surface-variant" style={{ maxWidth: '42rem', margin: '0 auto' }}>
            ہم سے کسی بھی قسم کی رہنمائی یا معلومات کے لیے درج ذیل ذرائع سے رابطہ کریں۔
          </p>
        </motion.div>

        <motion.div 
          className={styles.mainGrid}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Left Column: Address & Socials */}
          <div className={styles.leftColumn}>
            
            {/* Map Section */}
            <motion.div className="glass-card" style={{ borderRadius: '12px', overflow: 'hidden' }} variants={itemVariants}>
              <div className={styles.mapContainer}>
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKknJIsrbHOAm9vHb0ZypK64z10bqcVrP4wlMNOfR5Q8f7JYJFhASHEuNIQruD469ZktZoJndV6ET3l97TBmSrGl7sci5JH1hdBLOAqI5eyvosewn5xRUcTbcaqS7M5e7PvANpdzAFcbYwjlDR4MdmZqs_oyKt8YAoG1ihYha3fLujqvRVrxfS67E5_Q_0g6dlxQ-IVw20v1YJrYXIPIYB1Y1OvpFE4R6Q21xYxu8VElbgIHujl-tACu23bIX0wS44q46q9bo0BFf8" 
                  alt="Nespak Housing Society Map"
                  className={styles.mapImage}
                />
                <div className={styles.mapOverlay}></div>
                
                <div className={styles.addressCard}>
                  <div className={styles.addressFlex}>
                    <span className="material-symbols-outlined text-primary" style={{ marginTop: '4px' }}>location_on</span>
                    <div>
                      <p className="body-md text-on-surface-variant" style={{ marginBottom: '8px' }}>
                        نیسپاک ہاؤسنگ سوسائٹی، فیز 2، لاہور، پنجاب، پاکستان
                      </p>
                      <a href="#" target="_blank" rel="noopener noreferrer" className={styles.mapLink}>
                        <span>گوگل میپس پر دیکھیں</span>
                        <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>open_in_new</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Meeting Timings */}
            <motion.div className={styles.socialSection} variants={itemVariants}>
              <h3 className={`headline-sm text-primary ${styles.socialTitle}`}>ملاقات کے اوقات</h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {/* Regular Meetings */}
                <div className={styles.timingCard}>
                  <div className={styles.timingIconCircle}>
                    <span className="material-symbols-outlined text-primary">groups</span>
                  </div>
                  <div>
                    <h4 className="label-lg text-primary" style={{ marginBottom: '8px' }}>عام ملاقات</h4>
                    <p className="body-md text-on-surface-variant" style={{ lineHeight: '1.6' }}>
                      ہر بدھ، جمعرات اور اتوار کو بعد از نمازِ عشاء رابطہ کیا جا سکتا ہے۔
                    </p>
                  </div>
                </div>

                {/* Special Meetings */}
                <div className={styles.timingCard}>
                  <div className={styles.timingIconCircle}>
                    <span className="material-symbols-outlined text-primary">event_available</span>
                  </div>
                  <div>
                    <h4 className="label-lg text-primary" style={{ marginBottom: '8px' }}>خصوصی ملاقات</h4>
                    <p className="body-md text-on-surface-variant" style={{ lineHeight: '1.6' }}>
                      خصوصی رابطہ یا ملاقات کے لیے پیشگی اجازت لینا لازمی ہے۔
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Contact Numbers */}
          <div className={styles.rightColumn}>
            <motion.div className={styles.contactSection} variants={itemVariants}>
              <div className={styles.contactHeader}>
                <h3 className="headline-sm text-primary" style={{ marginBottom: '8px' }}>رابطہ کے نمبرز</h3>
                <p className="body-md text-on-surface-variant">براہِ کرم کسی بھی وقت کال یا میسج کے لیے درج ذیل نمبرز استعمال کریں۔</p>
              </div>

              <div className={styles.contactList}>
                
                {/* Primary Contact */}
                <div className={styles.primaryContactCard}>
                  <div className={styles.cardTopRow}>
                    <span className={styles.badgePrimary}>بنیادی رابطہ</span>
                    <span className="material-symbols-outlined text-primary">phone_in_talk</span>
                  </div>
                  <p className={`text-primary-fixed ${styles.contactNumber}`}>
                    <a href="tel:03347098763" style={{ color: 'inherit', textDecoration: 'none' }}>0334-7098763</a>
                  </p>
                </div>

                {/* Secondary Contact */}
                <div className={styles.secondaryContactCard}>
                  <div className={styles.cardTopRow}>
                    <span className={styles.badgeSecondary}>ثانوی رابطہ</span>
                    <span className="material-symbols-outlined text-on-surface-variant">contact_phone</span>
                  </div>
                  <p className={`text-primary ${styles.contactNumber}`}>
                    <a href="tel:03336730625" style={{ color: 'inherit', textDecoration: 'none' }}>0333-6730625</a>
                  </p>
                </div>

              </div>

              {/* Decorative Element */}
              <div className={styles.decoElement}>
                <svg fill="none" height="80" viewBox="0 0 100 100" width="80" xmlns="http://www.w3.org/2000/svg">
                  <path d="M50 0L58.5 41.5H100L66.5 65.5L75 100L50 78.5L25 100L33.5 65.5L0 41.5H41.5L50 0Z" fill="#ebcf61"></path>
                </svg>
              </div>

            </motion.div>
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
