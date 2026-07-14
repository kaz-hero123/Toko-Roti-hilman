import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import styles from './Cta.module.css';

const Cta = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section className={styles.cta} ref={containerRef}>
      <motion.div className={styles.parallaxBg} style={{ y }} />
      <div className={styles.overlay} />
      
      <div className={styles.content}>
        <motion.h2 
          className={styles.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Nikmati Roti Hangat Hari Ini
        </motion.h2>
        
        <motion.p 
          className={styles.subtitle}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Kunjungi toko kami atau pesan online untuk mendapatkan roti segar setiap hari.
        </motion.p>
        
        <motion.div 
          className={styles.actions}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <button className="btn btn-primary">Pesan Sekarang</button>
          <button className={`btn btn-outline ${styles.visitBtn}`}>Lokasi Toko</button>
        </motion.div>
      </div>
    </section>
  );
};

export default Cta;
