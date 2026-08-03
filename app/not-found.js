'use client';

import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="primary" className="site-main">
      <div className="space-for-header"></div>
      
      {/* BREADCRUMB */}
      <section className="tj-page-header section-gap-x" style={{ background: 'var(--tj-color-theme-bg)' }}>
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="tj-page-header-content text-center">
                <h1 className="tj-page-title">Error 404</h1>
                <div className="tj-page-link">
                  <span><i className="tji-home"></i></span>
                  <span><Link href="/">Home</Link></span>
                  <span><i className="tji-arrow-right"></i></span>
                  <span><span>Error 404</span></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ERROR CONTENT */}
      <section className="tj-error-section section-gap">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="tj-error-wrap text-center">
                <div className="tj-error-content">
                  <div className="error-img mb-4">
                    <img src="/assets/images/404/error.webp" alt="404 Error" style={{ maxWidth: '400px', width: '100%' }} />
                  </div>
                  <h2 className="error-title title-anim" style={{ fontSize: '32px', fontWeight: 800, marginBottom: '16px' }}>Oooop! Page not found</h2>
                  <div className="error-desc" style={{ fontSize: '15px', color: 'var(--tj-text-2)', maxWidth: '500px', margin: '0 auto 24px' }}>
                    You are here because you entered the address of a page that no longer exists or has been moved to a different address.
                  </div>
                  <Link className="tj-primary-btn error-btn" href="/">
                    <span className="btn-text"><span>Go to Home Page</span></span>
                    <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="tj-cta-section section-gap-x" style={{ paddingBottom: '80px' }}>
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="cta-area" style={{ background: 'linear-gradient(135deg, rgba(245,161,40,.1), rgba(0,0,0,.4))', border: '1px solid rgba(245,161,40,.3)', borderRadius: '16px', padding: '48px', textAlign: 'center' }}>
                <div className="cta-content">
                  <h2 className="title title-anim" style={{ fontSize: '28px', fontWeight: 800, marginBottom: '20px' }}>Let’s Build Future Together.</h2>
                  <div className="cta-btn wow fadeInUp" data-wow-delay=".6s">
                    <Link className="tj-primary-btn btn-dark" href="/contact">
                      <span className="btn-text"><span>Get Started Now</span></span>
                      <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
