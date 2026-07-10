import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import styles from './Hero.module.css';

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <section ref={ref} className={styles.hero}>
      <motion.div style={{ y }} className={styles.parallaxBg}></motion.div>
      <div className={styles.overlay}></div>
      <div className={`container ${styles.heroContent}`}>
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className={styles.title}
        >
          Baked before the sun<br/>breaks the horizon
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className={styles.subtitle}
        >
          There is a truth in flour, water, and salt. Taste the craft that comes from a wood-fired oven and hands that know the dough.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className={styles.actions}
        >
          <a href="#order" className="btn btn-primary">Order Fresh Bread</a>
          <a href="#story" className="btn btn-outline">Learn Our Story &rarr;</a>
        </motion.div>
      </div>
      <div className={styles.scrollIndicator}>
        <ChevronDown size={24} />
      </div>
    </section>
  );
}
