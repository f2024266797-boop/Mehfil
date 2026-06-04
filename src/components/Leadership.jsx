import React from 'react';
import { motion } from 'framer-motion';
import styles from './Leadership.module.css';

const Leadership = () => {
  const cardContainerVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { 
        duration: 0.8, 
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const childVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <section className={styles.section}>
      <div className="container">
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="tapered-divider" style={{ marginBottom: '32px' }}></div>
          <h3 className="headline-md text-primary">زیرِ صدارت</h3>
        </motion.div>

        <motion.div
          className={`${styles.card} gold-border`}
          variants={cardContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div className={styles.imageGroup} variants={imageVariants}>
            <div className={styles.glowEffect}></div>
            <div className={styles.imageWrapper}>
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCPUw_u_HxBYf9y1_NuBwycsFhMRi4N2-Nva2Nkt_Oy2gstBgI9xs9oUFRc7J3b9ZSS3E0FbZKt11K2gpmXTnIlAhM4bybK_izCrAJGLLt6O4O3S-SCfs5NyCOQsmAoXiMN4RLns3s3F8g-u34B7XoNPo-qjobgR1v_Igl6S2GZz5yUMz5GcaRP3Ocs-dp42VrXrKzKuZVdnDTyxFDeHmwkUzBDFwm0xQ7Ty23j3tQ6Y-VClBsUJvLycbGPDfTRr0VlxKlUTo4p1Gxu"
                alt="Hazrat Amir Mudassir Ahmed Khan Niazi"
                className={styles.image}
              />
            </div>
          </motion.div>

          <div className={styles.textContent}>
            <motion.div 
              variants={childVariants}
              style={{ 
                display: 'inline-flex', 
                alignItems: 'center',
                backgroundColor: 'rgba(235, 207, 97, 0.1)', 
                border: '1px solid rgba(235, 207, 97, 0.3)', 
                padding: '6px 20px', 
                borderRadius: '99px', 
                marginBottom: '8px',
                width: 'fit-content' 
              }}
            >
              <span className="label-lg text-primary" style={{ opacity: 0.9, letterSpacing: '0.5px' }}>
                پیرِ طریقت رہبرِ شریعت
              </span>
            </motion.div>
            
            <motion.h4 
              variants={childVariants}
              className="text-primary-fixed-dim" 
              style={{ 
                marginTop: 0, 
                fontSize: 'clamp(28px, 4vw, 40px)', 
                lineHeight: '1.4', 
                fontWeight: '700',
                textShadow: '0 4px 12px rgba(0,0,0,0.4)'
              }}
            >
              حضرت امیر مدثر احمد خان نیازی محمدی سیفی مجددی
            </motion.h4>
            <motion.div className={styles.separator} variants={childVariants}></motion.div>
            <motion.p className="body-lg text-on-surface-variant" variants={childVariants}>
              آستانہ عالیہ نیسپاک شریف کے زیرِ سرپرستی آپ کی علمی و روحانی رہنمائی میں سالکینِ حق اپنی منازل طے کر رہے ہیں۔ آپ کی زندگی عشقِ رسولﷺ اور خدمتِ خلق کا عملی نمونہ ہے۔
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Leadership;
