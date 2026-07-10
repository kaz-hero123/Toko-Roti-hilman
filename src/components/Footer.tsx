import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container`}>
        <div className={styles.content}>
          <div className={styles.logo}>Hilman</div>
          
          <ul className={styles.navLinks}>
            <li><a href="#bread">Our Bread</a></li>
            <li className={styles.dot}>·</li>
            <li><a href="#story">Our Story</a></li>
            <li className={styles.dot}>·</li>
            <li><a href="#visit">Visit Us</a></li>
          </ul>

          <div className={styles.social}>
            <a href="#" aria-label="Instagram">Instagram</a>
            <a href="#" aria-label="Facebook">Facebook</a>
            <a href="#" aria-label="WhatsApp">WhatsApp</a>
          </div>
        </div>

        <div className={styles.divider}></div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>&copy; 2026 Hilman Nidal Hamzi. All rights reserved.</p>
          <div className={styles.legalLinks}>
            <a href="#">Privacy policy</a>
            <span className={styles.dot}>·</span>
            <a href="#">Terms of service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
