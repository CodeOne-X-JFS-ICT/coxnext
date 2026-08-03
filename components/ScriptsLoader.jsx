'use client';

import Script from 'next/script';

export default function ScriptsLoader() {
  return (
    <>
      <Script src="/assets/js/jquery.min.js" strategy="beforeInteractive" />
      <Script src="/assets/js/bootstrap.bundle.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/gsap.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/ScrollSmoother.js" strategy="afterInteractive" />
      <Script src="/assets/js/gsap-scroll-to-plugin.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/gsap-scroll-trigger.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/gsap-split-text.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/jquery.nice-select.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/swiper.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/odometer.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/venobox.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/appear.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/wow.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/meanmenu.js" strategy="afterInteractive" />
      <Script src="/assets/js/main.js" strategy="lazyOnload" />
    </>
  );
}
