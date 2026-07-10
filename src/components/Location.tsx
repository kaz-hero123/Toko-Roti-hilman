import { MapPin, Clock, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import styles from './Location.module.css';

export default function Location() {
  return (
    <section id="visit" className={styles.location}>
      <div className={`container ${styles.grid}`}>
        <motion.div 
          className={styles.infoCol}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className={styles.title}>Come in.<br/>The ovens are always on.</h2>
          
          <div className={styles.details}>
            <div className={styles.detailItem}>
              <MapPin className={styles.icon} size={24} />
              <div>
                <h4 className={styles.detailTitle}>Address</h4>
                <p>123 Bakery Lane, Artisan District<br/>Sydney NSW 2000 AU</p>
              </div>
            </div>
            
            <div className={styles.detailItem}>
              <Clock className={styles.icon} size={24} />
              <div>
                <h4 className={styles.detailTitle}>Hours</h4>
                <p>Monday &ndash; Saturday<br/>6:00 AM &ndash; 2:00 PM<br/><em>(or until sold out)</em></p>
              </div>
            </div>
            
            <div className={styles.detailItem}>
              <Phone className={styles.icon} size={24} />
              <div>
                <h4 className={styles.detailTitle}>Contact</h4>
                <p>+61 2 1234 5678</p>
              </div>
            </div>
          </div>
          
          <button className={`btn btn-primary ${styles.directionsBtn}`}>Get Directions</button>
        </motion.div>
        
        <motion.div 
          className={styles.imageCol}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <img 
            src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?q=80&w=800&auto=format&fit=crop" 
            alt="Bakery Storefront" 
            className={styles.storeImage} 
            loading="lazy"
          />
        </motion.div>
      </div>
    </section>
  );
}
