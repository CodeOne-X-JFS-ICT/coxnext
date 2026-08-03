'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="tj-footer-section footer-2 h5-footer section-gap-x">
      <div className="footer-top">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="footer-subscribe h5-footer-subscribe wow fadeInUp" data-wow-delay=".3s">
                <h2 className="title text-anim">Subscribe to Our Newsletter.</h2>
                <div className="subscribe-form">
                  <form action="#" onSubmit={(e) => e.preventDefault()}>
                    <input name="email" placeholder="Enter email" type="email" />
                    <button className="tj-primary-btn d-none d-sm-flex" type="submit">
                      <span className="btn-text"><span>Subscribe Now</span></span>
                      <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                    </button>
                    <label htmlFor="agree">
                      <input id="agree" type="checkbox" />Agree to our <Link href="/contact">Terms &amp; Condition?</Link>
                    </label>
                    <button className="tj-primary-btn d-flex d-sm-none" type="submit">
                      <span className="btn-text"><span>Subscribe Now</span></span>
                      <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-main-area">
        <div className="container">
          <div className="row justify-content-between">
            <div className="col-xl-3 col-md-6">
              <div className="footer-widget footer-col-1 wow fadeInUp" data-wow-delay=".1s">
                <div className="footer-logo">
                  <Link href="/"><img alt="CodeOne-X" src="/assets/images/cs/codeone-x_logo.png" /></Link>
                </div>
                <div className="footer-text">
                  <p>World class tech talents through effective offshore remote team building.</p>
                </div>
                <div className="iso-footer-badge" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 14px', background: 'rgba(255,255,255,.02)', border: '1px solid rgba(255,255,255,.08)', borderRadius: '6px', marginTop: '16px' }}>
                  <span style={{ color: 'var(--tj-brand-orange)', fontSize: '14px' }}><i className="fa-solid fa-shield-check"></i></span>
                  <span style={{ color: '#fff', fontSize: '11px', fontWeight: '500', letterSpacing: '.5px' }}>ISO 27001 SECURE</span>
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-md-6">
              <div className="footer-widget footer-col-2 widget-nav-menu wow fadeInUp" data-wow-delay=".3s">
                <h5 className="title">Services</h5>
                <ul>
                  <li><Link href="/it-staff-augmentation">IT Staff Augmentation</Link></li>
                  <li><Link href="/dedicated-teams">Employer of Record</Link></li>
                  <li><Link href="/software-development">Software Development</Link></li>
                </ul>
              </div>
            </div>
            <div className="col-xl-3 col-md-6">
              <div className="footer-widget footer-col-3 widget-nav-menu wow fadeInUp" data-wow-delay=".5s">
                <h5 className="title">Resources</h5>
                <ul>
                  <li><Link href="/">Home</Link></li>
                  <li><Link href="/about">About</Link></li>
                  <li><Link href="/portfolio">Business Cases</Link></li>
                  <li><Link href="/blog">Blog</Link></li>
                  <li><Link href="/contact">Contact</Link></li>
                </ul>
              </div>
            </div>
            <div className="col-xl-3 col-md-6">
              <div className="footer-widget widget-contact wow fadeInUp" data-wow-delay=".7s">
                <h5 className="title">Our Office</h5>
                <div className="footer-contact-info">
                  <div className="contact-item"><span>No 01, Lake Crescent, Colombo 02, Sri Lanka.</span></div>
                  <div className="contact-item">
                    <a href="tel:94112746010"> +94 11 274 6010</a>
                    <a href="tel:94703256356"> +94 70 325 6356</a>
                    <a href="mailto:hello@codeone-x.com"> hello@codeone-x.com</a>
                  </div>
                  <div className="contact-item"><span><i className="tji-clock"></i> Mon-Fri 10am-10pm</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="tj-copyright-area-2 h5-footer-copyright">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="copyright-content-area">
                <div className="copyright-text"><p>© 2025 <a href="https://codeone-x.com/" target="_blank" rel="noreferrer">CodeOne-X</a> All right reserved</p></div>
                <div className="social-links style-3">
                  <ul>
                    <li><a href="https://www.facebook.com/CodeOneXTech/" target="_blank" rel="noreferrer"><i className="fa-brands fa-facebook-f"></i></a></li>
                    <li><a href="https://www.instagram.com/codeonextech/" target="_blank" rel="noreferrer"><i className="fa-brands fa-instagram"></i></a></li>
                    <li><a href="https://twitter.com/codeonextech" target="_blank" rel="noreferrer"><i className="fa-brands fa-x-twitter"></i></a></li>
                    <li><a href="https://www.linkedin.com/company/codeonextech" target="_blank" rel="noreferrer"><i className="fa-brands fa-linkedin-in"></i></a></li>
                  </ul>
                </div>
                <div className="copyright-menu">
                  <ul>
                    <li><Link href="/contact">Privacy Policy</Link></li>
                    <li><Link href="/contact">Terms &amp; Condition</Link></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-shape-1"><img alt="" src="/assets/images/shape/pattern-2.svg" /></div>
      <div className="bg-shape-2"><img alt="" src="/assets/images/shape/pattern-3.svg" /></div>
    </footer>
  );
}
