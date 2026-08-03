'use client';

import { useState, useRef, useEffect } from 'react';

export default function MobileCardSlider({ children, desktopColClass = "col-lg-4 col-md-6", className = "" }) {
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [itemCount, setItemCount] = useState(0);

  useEffect(() => {
    if (scrollRef.current) {
      setItemCount(scrollRef.current.children.length);
    }
  }, [children]);

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, clientWidth } = scrollRef.current;
    if (clientWidth > 0) {
      const index = Math.round(scrollLeft / clientWidth);
      setActiveIndex(index);
    }
  };

  const scrollToSlide = (index) => {
    if (!scrollRef.current) return;
    const childWidth = scrollRef.current.clientWidth;
    scrollRef.current.scrollTo({
      left: index * childWidth,
      behavior: 'smooth'
    });
    setActiveIndex(index);
  };

  const childrenArray = Array.isArray(children) ? children : [children];

  return (
    <div className={`mobile-slider-wrapper ${className}`}>
      {/* Desktop Grid / Mobile Track */}
      <div 
        ref={scrollRef} 
        onScroll={handleScroll}
        className="mobile-slider-track row row-gap-4"
      >
        {childrenArray.map((child, idx) => (
          <div key={idx} className={`mobile-slider-item ${desktopColClass}`}>
            {child}
          </div>
        ))}
      </div>

      {/* Mobile Pagination Dots */}
      {itemCount > 1 && (
        <div className="mobile-dots-indicator d-flex d-md-none justify-content-center align-items-center gap-2 mt-4">
          {Array.from({ length: itemCount }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              className={`mobile-dot ${activeIndex === idx ? 'active' : ''}`}
              onClick={() => scrollToSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
