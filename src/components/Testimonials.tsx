import { useState, useEffect } from 'react';
import { Star, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Testimonials.module.css';

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'Samira Khalil',
      role: 'Regular, West Village',
      text: 'The croissant shatters. It is the only way to describe it. Butter and air held together by sheer will.',
      avatar: 'https://i.pravatar.cc/150?u=samira'
    },
    {
      id: 2,
      name: 'Elena Rossi',
      role: 'Chef, Trattoria Bianca',
      text: 'I have not found a better baguette in the city. The crust crackles when you hold it. The inside is a cloud.',
      avatar: 'https://i.pravatar.cc/150?u=elena'
    },
    {
      id: 3,
      name: 'David Chen',
      role: 'Neighbor, 3 years',
      text: 'Their olive loaf is dangerous. I meant to save half for dinner. I ate the whole thing standing at the counter.',
      avatar: 'https://i.pravatar.cc/150?u=david'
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
          <h2 className={styles.title}>The truth comes from the mouths that eat the bread</h2>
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
