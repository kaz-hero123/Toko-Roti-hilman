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
          Fresh Artisan Bread,<br/>Baked Daily
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className={styles.subtitle}
        >
          Made with natural sourdough starter, organic flour, and a lot of patience. Taste the difference of real, handmade bread from our local oven.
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
