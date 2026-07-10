import { Clock, Wheat, Flame, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import styles from './TrustBar.module.css';

export default function TrustBar() {
  const items = [
    { icon: <Clock size={24} />, text: 'Baked at 4AM Daily' },
    { icon: <Wheat size={24} />, text: 'Stone-Ground Flour' },
    { icon: <Flame size={24} />, text: 'Wood Fired Oven' },
    { icon: <Star size={24} />, text: '4.9/5 Local Rating' },
  ];

  return (
    <section className={styles.trustBar}>
      <div className={`container ${styles.grid}`}>
        {items.map((item, index) => (
          <motion.div 
            key={index} 
            className={styles.item}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
          >
            <div className={styles.iconWrapper}>{item.icon}</div>
            <span className={styles.text}>{item.text}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
