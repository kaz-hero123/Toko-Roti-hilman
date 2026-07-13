import { useState, useEffect } from 'react';
import { Star, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Testimonials.module.css';

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'Sarah M.',
      role: 'Local Customer',
      text: 'Best croissants I have had since my trip to Paris! Perfectly flaky and buttery.',
      avatar: 'https://ui-avatars.com/api/?name=Sarah+M&background=random'
    },
    {
      id: 2,
      name: 'Elena R.',
      role: 'Cafe Owner',
      text: 'We serve Hilman\'s sourdough at our cafe and our customers absolutely love it.',
      avatar: 'https://ui-avatars.com/api/?name=Elena+R&background=random'
    },
    {
      id: 3,
      name: 'David C.',
      role: 'Regular Customer',
      text: 'The olive loaf is amazing. I come here every weekend to get fresh bread for my family.',
      avatar: 'https://ui-avatars.com/api/?name=David+C&background=random'
    }
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <section className={styles.testimonials}>
      <div className={`container`}>
        <div className={styles.header}>
          <h2 className={styles.title}>What Our Customers Say</h2>
        </div>

        <div className={styles.carouselContainer}>
          <Quote className={styles.quoteIcon} size={80} />
          
          <AnimatePresence mode="wait">
            <motion.div 
              key={current}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className={styles.testimonialCard}
            >
              <div className={styles.stars}>
                {[1, 2, 3, 4, 5].map(i => <Star key={i} size={20} fill="var(--color-primary)" color="var(--color-primary)" />)}
              </div>
              
              <p className={styles.quoteText}>"{testimonials[current].text}"</p>
              
              <div className={styles.author}>
                <img src={testimonials[current].avatar} alt={testimonials[current].name} className={styles.avatar} loading="lazy" />
                <div className={styles.authorInfo}>
                  <h4 className={styles.authorName}>{testimonials[current].name}</h4>
                  <span className={styles.authorRole}>{testimonials[current].role}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className={styles.dots}>
            {testimonials.map((_, idx) => (
              <button 
                key={idx}
                className={`${styles.dot} ${idx === current ? styles.activeDot : ''}`}
                onClick={() => setCurrent(idx)}
                aria-label={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
