import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import styles from './Cta.module.css';

export default function Cta() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  return (
    <section ref={ref} className={styles.cta}>
      <motion.div style={{ y }} className={styles.parallaxBg}></motion.div>
      <div className={styles.overlay}></div>
      <div className={`container ${styles.content}`}>
        <h2 className={styles.title}>Grab Yours Before We Sell Out</h2>
        <p className={styles.subtitle}>
          We bake a limited batch every morning to ensure the best quality.<br/>
          Order ahead or visit our bakery early!
        </p>
        <div className={styles.actions}>
          <button className="btn btn-primary">Order Now</button>
          <a href="#visit" className={`btn btn-outline ${styles.visitBtn}`}>Visit Us</a>
        </div>
      </div>
    </section>
  );
}
