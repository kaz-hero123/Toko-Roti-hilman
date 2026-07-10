import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`${styles.navbar} ${isScrolled || isOpen ? styles.scrolled : ''}`}>
      <div className={`container ${styles.navContainer}`}>
        <div className={styles.logo}>
          <a href="#">Hilman</a>
        </div>
        
        <ul className={`${styles.navLinks} ${isOpen ? styles.active : ''}`}>
          <li><a href="#bread" onClick={() => setIsOpen(false)}>Our Bread</a></li>
          <li className={styles.dot}>·</li>
          <li><a href="#story" onClick={() => setIsOpen(false)}>Our Story</a></li>
          <li className={styles.dot}>·</li>
          <li><a href="#visit" onClick={() => setIsOpen(false)}>Visit Us</a></li>
        </ul>

        <div className={styles.actions}>
          <a href="#menu" className="btn btn-primary">Order Now</a>
          <button 
            className={styles.hamburger} 
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </nav>
  );
}
