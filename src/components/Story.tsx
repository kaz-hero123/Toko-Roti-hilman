import { motion } from 'framer-motion';
import styles from './Story.module.css';

export default function Story() {
  return (
    <section id="story" className={styles.story}>
      <div className={`container ${styles.grid}`}>
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className={styles.imageCol}
        >
          <img 
            src="https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop" 
            alt="Artisan Baker" 
            className={styles.image}
            loading="lazy"
          />
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className={styles.textCol}
        >
          <h2 className={styles.title}>Our Baking Philosophy</h2>
          
          <div className={styles.content}>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              We believe in keeping things simple and authentic. Using premium stone-ground flour and our signature sourdough starter, we prepare fresh batches every morning.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              Great bread takes time. Our process focuses on quality ingredients and careful preparation to ensure every loaf has the perfect crust and flavor you will love.
            </motion.p>
          </div>
          
          <div className={styles.founder}>
            <span className={styles.founderName}>— Hilman</span>
            <span className={styles.founderTitle}>Founder & Head Baker</span>
          </div>
          
          <a href="#more-story" className={`btn btn-outline ${styles.readMore}`}>
            Read Our Full Story &rarr;
          </a>
        </motion.div>
      </div>
    </section>
  );
}
