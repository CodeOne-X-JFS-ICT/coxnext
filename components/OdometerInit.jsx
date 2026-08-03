'use client';

import { useEffect } from 'react';

export default function OdometerInit() {
  useEffect(() => {
    let observer;

    const animateOdometer = (el) => {
      if (el.classList.contains('odometer-initialized')) return;

      const targetStr = el.getAttribute('data-count');
      if (!targetStr) return;

      // Extract number from target string
      const targetNum = parseInt(targetStr, 10);
      if (isNaN(targetNum)) return;

      el.classList.add('odometer-initialized');

      // Check if Odometer script is loaded globally
      if (window.Odometer) {
        try {
          const od = new window.Odometer({
            el: el,
            value: 0,
            format: 'd',
            duration: 2000,
          });
          od.update(targetNum);
          return;
        } catch (e) {
          // Fallback to JS animation if Odometer fails
        }
      }

      // Smooth JavaScript count-up animation fallback
      let start = 0;
      const duration = 1500;
      let startTime = null;

      const step = (currentTime) => {
        if (!startTime) startTime = currentTime;
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // easeOutCubic curve
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        const currentNum = Math.floor(easeProgress * targetNum);

        el.textContent = currentNum;

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = targetNum;
        }
      };

      requestAnimationFrame(step);
    };

    const initObserver = () => {
      const elements = document.querySelectorAll('.odometer');
      if (!elements.length) return;

      if ('IntersectionObserver' in window) {
        observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateOdometer(entry.target);
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.1 });

        elements.forEach((el) => {
          if (!el.classList.contains('odometer-initialized')) {
            el.textContent = '0';
            observer.observe(el);
          }
        });
      } else {
        // Fallback for browsers without IntersectionObserver
        elements.forEach((el) => animateOdometer(el));
      }
    };

    initObserver();
    const timer = setTimeout(initObserver, 400);

    return () => {
      clearTimeout(timer);
      if (observer) observer.disconnect();
    };
  }, []);

  return null;
}
