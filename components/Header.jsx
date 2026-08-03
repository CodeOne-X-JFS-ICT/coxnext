'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

const MOBILE_NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  {
    label: 'Services',
    href: '/service',
    children: [
      { label: 'IT Staff Augmentation', href: '/it-staff-augmentation' },
      { label: 'Employer of Record', href: '/dedicated-teams' },
      { label: 'Software Development', href: '/software-development' },
    ],
  },
  { label: 'Business Cases', href: '/portfolio' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const closeMobileMenu = () => {
    document.querySelectorAll('.tj-offcanvas-area, .body-overlay').forEach((el) => {
      el.classList.remove('opened');
    });
    document.body.classList.remove('overflow-hidden');
    setMobileOpen(false);
  };

  const openMobileMenu = () => {
    setMobileOpen(true);
  };

  // Lock page scroll while the mobile nav is open — handled directly in
  // React state so it doesn't depend on the theme's jQuery classes.
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    let lastScrollTop = 0;

    const handleScroll = () => {
      const st = window.scrollY || document.documentElement.scrollTop || 0;
      const stickyHeader = document.querySelector('.header-sticky');
      if (!stickyHeader) return;

      if (st > 500) {
        if (st > lastScrollTop) {
          stickyHeader.classList.remove('sticky');
        } else {
          stickyHeader.classList.add('sticky');
        }
      } else {
        stickyHeader.classList.remove('sticky');
      }

      lastScrollTop = st <= 0 ? 0 : st;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      {/* Offcanvas Menu (Desktop) — unchanged */}
      <div className="tj-offcanvas-area d-none d-lg-block">
        <div className="hamburger_bg"></div>
        <div className="hamburger_wrapper">
          <div className="hamburger_inner">
            <div className="hamburger_top d-flex align-items-center justify-content-between">
              <div className="hamburger_logo">
                <Link className="mobile_logo" href="/">
                  <img alt="CODEONE-X" src="/assets/images/cs/codeone-x_logo.png" />
                </Link>
              </div>
              <div className="hamburger_close">
                <button
                  className="hamburger_close_btn"
                  onClick={() => {
                    document.querySelectorAll('.tj-offcanvas-area, .body-overlay').forEach((el) => {
                      el.classList.remove('opened');
                    });
                    document.body.classList.remove('overflow-hidden');
                  }}
                >
                  <i className="fa-thin fa-times"></i>
                </button>
              </div>
            </div>
            <div className="offcanvas-text">
              <p className="subheading" style={{ textAlign: 'justify' }}>World class tech talents through effective offshore remote team building.</p>
            </div>
            <div className="hamburger-infos">
              <h5 className="hamburger-title">Contact Info</h5>
              <div className="contact-info">
                <div className="contact-item">
                  <span className="subtitle">Phone</span>
                <div className="ct-quick-value">+94 11 274 6010</div>
                <div className="ct-quick-sub">+94 70 325 6356</div>
                </div>
                <div className="contact-item">
                  <span className="subtitle">Email</span>
                  <a className="contact-link" href="mailto:hello@codeone-x.com">hello@codeone-x.com</a>
                </div>
                <div className="contact-item">
                  <span className="subtitle">Location</span>
                  <span className="contact-link">No 01, Lake Crescent, Colombo 02, Sri Lanka.</span>
                </div>
              </div>
            </div>
          </div>
          <div className="hamburger-socials">
            <h5 className="hamburger-title">Follow Us</h5>
            <div className="social-links style-3">
              <ul>
                <li><a href="https://www.facebook.com/CodeOneXTech/" target="_blank" rel="noreferrer"><i className="fa-brands fa-facebook-f"></i></a></li>
                <li><a href="https://www.instagram.com/codeonextech/" target="_blank" rel="noreferrer"><i className="fa-brands fa-instagram"></i></a></li>
                <li><a href="https://twitter.com/codeonextech" target="_blank" rel="noreferrer"><i className="fa-brands fa-x-twitter"></i></a></li>
                <li><a href="https://www.linkedin.com/company/codeonextech" target="_blank" rel="noreferrer"><i className="fa-brands fa-linkedin-in"></i></a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* ── New mobile navigation — fully React-controlled, no jQuery/meanmenu dependency ── */}
      {mobileOpen && (
        <>
          <div
            onClick={closeMobileMenu}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0,0,0,0.65)',
              zIndex: 100000,
            }}
          />
          <div
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              height: '100%',
              width: 'min(85vw, 380px)',
              background: '#0d0d0d',
              zIndex: 100001,
              overflowY: 'auto',
              boxShadow: '-8px 0 30px rgba(0,0,0,0.5)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '20px 24px',
                borderBottom: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              <Link href="/" onClick={closeMobileMenu}>
                <img alt="CODEONE-X" src="/assets/images/cs/codeone-x_logo.png" style={{ height: 28, width: 'auto' }} />
              </Link>
              <button
                type="button"
                onClick={closeMobileMenu}
                aria-label="Close menu"
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#ffffff',
                  fontSize: 28,
                  lineHeight: 1,
                  cursor: 'pointer',
                  padding: 4,
                }}
              >
                ×
              </button>
            </div>

            <nav>
              <ul className="m-0 p-0" style={{ listStyle: 'none' }}>
                {MOBILE_NAV_ITEMS.map((item) =>
                  item.children ? (
                    <li key={item.label} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
                      <div className="d-flex align-items-center justify-content-between">
                        <Link
                          href={item.href}
                          onClick={closeMobileMenu}
                          style={{ display: 'block', padding: '14px 24px', color: '#ffffff', fontWeight: 500, textDecoration: 'none', flexGrow: 1 }}
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            setMobileServicesOpen((v) => !v);
                          }}
                          aria-label={`Toggle ${item.label} submenu`}
                          style={{
                            background: 'transparent',
                            border: 'none',
                            color: '#ffffff',
                            padding: '10px 24px',
                            cursor: 'pointer',
                            fontSize: 14,
                          }}
                        >
                          <i
                            className="fa-solid fa-chevron-down"
                            style={{ transition: 'transform 0.3s ease', transform: mobileServicesOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                          ></i>
                        </button>
                      </div>
                      {mobileServicesOpen && (
                        <ul style={{ listStyle: 'none', paddingLeft: 20, margin: 0, borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}>
                          {item.children.map((child) => (
                            <li key={child.label} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
                              <Link
                                href={child.href}
                                onClick={closeMobileMenu}
                                style={{ display: 'block', padding: '10px 24px', color: 'rgba(255, 255, 255, 0.8)', fontSize: 14, textDecoration: 'none' }}
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ) : (
                    <li key={item.label} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
                      <Link
                        href={item.href}
                        onClick={closeMobileMenu}
                        style={{ display: 'block', padding: '14px 24px', color: '#ffffff', fontWeight: 500, textDecoration: 'none' }}
                      >
                        {item.label}
                      </Link>
                    </li>
                  )
                )}
              </ul>
            </nav>

            <div style={{ padding: '24px' }}>
              <h5 className="hamburger-title">Contact Info</h5>
              <div className="contact-info">
                <div className="contact-item">
                  <span className="subtitle">Phone</span>
                <div className="ct-quick-value">+94 11 274 6010</div>
                <div className="ct-quick-sub">+94 70 325 6356</div>
                </div>
                <div className="contact-item">
                  <span className="subtitle">Email</span>
                  <a className="contact-link" href="mailto:hello@codeone-x.com">hello@codeone-x.com</a>
                </div>
                <div className="contact-item">
                  <span className="subtitle">Location</span>
                  <span className="contact-link">No 01, Lake Crescent, Colombo 02, Sri Lanka.</span>
                </div>
              </div>
            </div>

            <div style={{ padding: '0 24px 24px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 24 }}>
              <h5 className="hamburger-title">Follow Us</h5>
              <div className="social-links style-3">
                <ul>
                  <li><a href="https://www.facebook.com/CodeOneXTech/" target="_blank" rel="noreferrer"><i className="fa-brands fa-facebook-f"></i></a></li>
                  <li><a href="https://www.instagram.com/codeonextech/" target="_blank" rel="noreferrer"><i className="fa-brands fa-instagram"></i></a></li>
                  <li><a href="https://twitter.com/codeonextech" target="_blank" rel="noreferrer"><i className="fa-brands fa-x-twitter"></i></a></li>
                  <li><a href="https://www.linkedin.com/company/codeonextech" target="_blank" rel="noreferrer"><i className="fa-brands fa-linkedin-in"></i></a></li>
                </ul>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Main Header */}
      <header className="header-area header-2 header-5 header-absolute section-gap-x">
        <div className="container-fluid">
          <div className="row">
            <div className="col-12">
              <div className="header-wrapper">
                <div className="site_logo">
                  <Link className="logo" href="/"><img alt="CODEONE-X" src="/assets/images/cs/codeone-x_logo.png" /></Link>
                </div>
                <div className="menu-area d-none d-lg-inline-flex align-items-center">
                  <nav id="mobile-menu" className="mainmenu">
                    <ul>
                      <li><Link href="/">Home</Link></li>
                      <li><Link href="/about">About</Link></li>
                      <li className="has-dropdown">
                        <Link href="/service">Services</Link>
                        <ul className="sub-menu">
                          <li><Link href="/it-staff-augmentation">IT Staff Augmentation</Link></li>
                          <li><Link href="/dedicated-teams">Employer of Record</Link></li>
                          <li><Link href="/software-development">Software Development</Link></li>
                        </ul>
                      </li>
                      <li><Link href="/portfolio">Business Cases</Link></li>
                      <li><Link href="/blog">Blog</Link></li>
                      <li><Link href="/contact">Contact</Link></li>
                    </ul>
                  </nav>
                </div>
                <div className="header-right-item d-none d-lg-inline-flex">
                  <div className="menu_bar menu_offcanvas d-none d-lg-inline-flex"><span></span><span></span><span></span></div>
                </div>
                <div className="menu_bar mobile_menu_bar d-lg-none" onClick={openMobileMenu} role="button" tabIndex={0}><span></span><span></span><span></span></div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Sticky Header */}
      <header className="header-area header-2 header-duplicate header-sticky section-gap-x">
        <div className="container-fluid">
          <div className="row">
            <div className="col-12">
              <div className="header-wrapper">
                <div className="site_logo">
                  <Link className="logo" href="/"><img alt="CODEONE-X" src="/assets/images/cs/codeone-x_logo.png" /></Link>
                </div>
                <div className="menu-area d-none d-lg-inline-flex align-items-center">
                  <nav className="mainmenu">
                    <ul>
                      <li><Link href="/">Home</Link></li>
                      <li><Link href="/about">About</Link></li>
                      <li className="has-dropdown">
                        <Link href="/service">Services</Link>
                        <ul className="sub-menu">
                          <li><Link href="/it-staff-augmentation">IT Staff Augmentation</Link></li>
                          <li><Link href="/dedicated-teams">Employer of Record</Link></li>
                          <li><Link href="/software-development">Software Development</Link></li>
                        </ul>
                      </li>
                      <li><Link href="/portfolio">Business Cases</Link></li>
                      <li><Link href="/blog">Blog</Link></li>
                      <li><Link href="/contact">Contact</Link></li>
                    </ul>
                  </nav>
                </div>
                <div className="header-right-item d-none d-lg-inline-flex">
                  <div className="menu_bar menu_offcanvas d-none d-lg-inline-flex"><span></span><span></span><span></span></div>
                </div>
                <div className="menu_bar mobile_menu_bar d-lg-none" onClick={openMobileMenu} role="button" tabIndex={0}><span></span><span></span><span></span></div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}