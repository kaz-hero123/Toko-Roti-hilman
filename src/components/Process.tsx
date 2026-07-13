import { motion } from 'framer-motion';
import styles from './Process.module.css';

export default function Process() {
  const steps = [
    {
      time: '3:00 AM',
      title: 'Mix',
      image: 'https://images.unsplash.com/photo-1579697096985-41fe1430e5df?q=80&w=600&auto=format&fit=crop'
    },
    {
      time: '4:00 AM',
      title: 'Shape',
      image: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?q=80&w=600&auto=format&fit=crop'
    },
    {
      time: '5:00 AM',
      title: 'Bake',
      image: 'https://images.unsplash.com/photo-1586985289906-406988974504?q=80&w=600&auto=format&fit=crop'
    }
  ];

  return (
    <section className={styles.process}>
      <div className={`container`}>
        <div className={styles.header}>
          <h2 className={styles.title}>Freshly Baked Daily</h2>
          <p className={styles.subtitle}>We follow a careful process to bring you the best artisan bread.</p>
        </div>

        <div className={styles.timeline}>
          {steps.map((step, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              className={styles.step}
            >
              <div className={styles.imageWrapper}>
                <img src={step.image} alt={step.title} className={styles.image} loading="lazy" />
              </div>
              <div className={styles.stepInfo}>
                <span className={styles.time}>{step.time}</span>
                <h3 className={styles.stepTitle}>{step.title}</h3>
              </div>
            </motion.div>
          ))}
          <motion.div 
            className={styles.line}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1, ease: "easeInOut" }}
            style={{ originX: 0 }}
          ></motion.div>
        </div>
      </div>
    </section>
  );
}
