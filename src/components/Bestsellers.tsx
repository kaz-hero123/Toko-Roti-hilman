import { motion } from 'framer-motion';
import styles from './Bestsellers.module.css';

export default function Bestsellers() {
  const products = [
    {
      id: 1,
      name: 'The Sourdough',
      desc: 'Our signature sourdough with a crispy crust and perfectly chewy center.',
      image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: 2,
      name: 'Classic Croissant',
      desc: 'Flaky, buttery, and baked fresh every morning.',
      image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: 3,
      name: 'Olive & Herb Loaf',
      desc: 'A savory favorite loaded with premium olives and fresh herbs.',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop'
    }
  ];

  return (
    <section id="bread" className={styles.bestsellers}>
      <div className={`container`}>
        <div className={styles.header}>
          <h2 className={styles.title}>Our Bestsellers</h2>
          <p className={styles.subtitle}>Customer favorites baked fresh every day.</p>
        </div>

        <div className={styles.grid}>
          {products.map((product, idx) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              className={styles.card}
            >
              <div className={styles.imageWrapper}>
                <img src={product.image} alt={product.name} className={styles.image} loading="lazy" />
              </div>
              <div className={styles.content}>
                <h3 className={styles.productName}>{product.name}</h3>
                <p className={styles.productDesc}>"{product.desc}"</p>
                <button className={`btn btn-primary ${styles.orderBtn}`}>Order</button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className={styles.footer}>
          <a href="#menu" className={`btn btn-outline ${styles.viewMenuBtn}`}>View Full Menu &rarr;</a>
        </div>
      </div>
    </section>
  );
}
