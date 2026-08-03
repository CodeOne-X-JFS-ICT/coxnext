'use client';

import { useEffect, useState } from 'react';

export default function Preloader() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // Immediately dismiss preloader upon component mount in React
    const timer = setTimeout(() => {
      setLoaded(true);
      if (typeof window !== 'undefined' && window.$) {
        window.$('.tj-preloader').removeClass('is-loading').addClass('is-loaded').hide();
      }
    }, 150);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <div 
        className={`tj-preloader ${loaded ? 'is-loaded' : 'is-loading'}`} 
        style={loaded ? { display: 'none', visibility: 'hidden', opacity: 0 } : {}}
      >
        <div className="tj-preloader-inner">
          <div className="tj-preloader-ball-wrap">
            <div className="tj-preloader-ball-inner-wrap">
              <div className="tj-preloader-ball-inner">
                <div className="tj-preloader-ball"></div>
              </div>
              <div className="tj-preloader-ball-shadow"></div>
            </div>
            <div className="tj-preloader-text" id="tj-weave-anim">Loading...</div>
          </div>
        </div>
        <div className="tj-preloader-overlay"></div>
      </div>
      <div id="tj-back-to-top">
        <span id="tj-back-to-top-percentage"></span>
      </div>
    </>
  );
}
