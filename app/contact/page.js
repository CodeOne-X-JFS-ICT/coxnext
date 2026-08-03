'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Contact() {
  const [openFaq, setOpenFaq] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [selectedInterest, setSelectedInterest] = useState('staff-augmentation');

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="site-main" id="primary">
      {/* ══════════════════════════════════
           SECTION 1: PAGE BANNER
      ══════════════════════════════════ */}
      <section className="ct-page-banner section-gap-x">
        <div className="banner-bg" style={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0 }}>
          <video autoPlay muted loop playsInline style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.1 }}>
            <source src="/assets/video/ai4.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="row">
            <div className="col-lg-8">
              <div className="ct-breadcrumb wow fadeInUp" data-wow-delay=".2s">
                <Link href="/">Home</Link>
                <i className="tji-arrow-right" style={{ fontSize: '10px' }}></i>
                <span>Contact</span>
              </div>
              <div className="ct-hero-badge wow fadeInUp" data-wow-delay=".3s">
                <i className="fa-solid fa-circle-check"></i>
                We Typically Reply Within 24 Hours
              </div>
              <h1 className="text-anim wow fadeInUp" data-wow-delay=".4s">
                Let&apos;s Talk About <span>Your Project.</span>
              </h1>
              <p className="hero-sub wow fadeInUp" style={{ textAlign: 'justify' }} data-wow-delay=".5s">
                Whether you need a single developer, a full dedicated team, or a custom software build — tell us what you&apos;re trying to achieve and we&apos;ll come back with a clear plan, fast.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════
           SECTION 2: QUICK CONTACT CARDS
      ══════════════════════════════════ */}
      <section className="section-gap-x" style={{ paddingBottom: '20px' }}>
        <div className="container">
          <div className="ct-quick-grid-mobile row row-gap-4">
            <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay=".2s">
              <a className="ct-quick-card" href="tel:94703256356">
                <div className="ct-quick-icon"><i className="fa-solid fa-phone"></i></div>
                <div className="ct-quick-label">Call Us</div>
                <div className="ct-quick-value">+94 11 274 6010</div>
                <div className="ct-quick-sub">+94 70 325 6356</div>
              </a>
            </div>
            <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay=".3s">
              <a className="ct-quick-card" href="mailto:hello@codeone-x.com">
                <div className="ct-quick-icon"><i className="fa-solid fa-envelope"></i></div>
                <div className="ct-quick-label">Email Us</div>
                <div className="ct-quick-value">hello@codeone-x.com</div>
                <div className="ct-quick-sub">We reply within 24 hours</div>
              </a>
            </div>
            <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay=".4s">
              <a className="ct-quick-card" href="https://wa.me/94706400357" target="_blank" rel="noopener noreferrer">
                <div className="ct-quick-icon"><i className="fa-brands fa-whatsapp"></i></div>
                <div className="ct-quick-label">WhatsApp</div>
                <div className="ct-quick-value">Chat With Us</div>
                <div className="ct-quick-sub">Fastest way to reach the team</div>
              </a>
            </div>
            <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay=".5s">
              <a className="ct-quick-card" href="https://www.google.com/maps/search/?api=1&query=No+01+Lake+Crescent+Colombo+02+Sri+Lanka" target="_blank" rel="noopener noreferrer">
                <div className="ct-quick-icon"><i className="fa-solid fa-location-dot"></i></div>
                <div className="ct-quick-label">Visit Us</div>
                <div className="ct-quick-value">No 01, Lake Crescent</div>
                <div className="ct-quick-sub">Colombo 02, Sri Lanka</div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════
           SECTION 3: FORM + INFO PANEL
      ══════════════════════════════════ */}
      <section className="section-gap section-gap-x">
        <div className="container">
          <div className="row row-gap-4">
            {/* Form */}
            <div className="col-lg-7 wow fadeInUp" data-wow-delay=".2s">
              <div className="ct-form-card">
                <h3>Tell Us What You Need</h3>
                <p className="form-sub">Fill in the form below and we&apos;ll get back to you with the right next step — whether that&apos;s a profile shortlist, a team proposal, or a project quote.</p>

                {submitted ? (
                  <div style={{ background: 'rgba(245,161,40,.08)', border: '1px solid var(--tj-brand-orange)', borderRadius: '12px', padding: '36px', textAlign: 'center' }}>
                    <i className="fa-solid fa-circle-check" style={{ fontSize: '48px', color: 'var(--tj-brand-orange)', marginBottom: '16px' }}></i>
                    <h3>Thank You for Reaching Out!</h3>
                    <p style={{ color: 'var(--tj-text-2)', fontSize: '14px' }}>We have received your message and our team will be in touch with you within 24 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="row">
                      <div className="col-md-6">
                        <div className="ct-field">
                          <label htmlFor="ct-name">Full Name *</label>
                          <input id="ct-name" name="name" placeholder="Your full name" required type="text" />
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="ct-field">
                          <label htmlFor="ct-email">Work Email *</label>
                          <input id="ct-email" name="email" placeholder="you@company.com" required type="email" />
                        </div>
                      </div>
                    </div>
                    <div className="row">
                      <div className="col-md-6">
                        <div className="ct-field">
                          <label htmlFor="ct-company">Company Name</label>
                          <input id="ct-company" name="company" placeholder="Your company" type="text" />
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="ct-field">
                          <label htmlFor="ct-phone">Phone Number</label>
                          <input id="ct-phone" name="phone" placeholder="+1 234 567 8900" type="tel" />
                        </div>
                      </div>
                    </div>

                    <div className="ct-field">
                      <label>I&apos;m Interested In</label>
                      <div className="ct-radio-group">
                        <label className={`ct-radio-pill ${selectedInterest === 'staff-augmentation' ? 'active' : ''}`}>
                          <input
                            type="radio"
                            name="interest"
                            value="staff-augmentation"
                            checked={selectedInterest === 'staff-augmentation'}
                            onChange={() => setSelectedInterest('staff-augmentation')}
                          />
                          IT Staff Augmentation
                        </label>
                        <label className={`ct-radio-pill ${selectedInterest === 'software-development' ? 'active' : ''}`}>
                          <input
                            type="radio"
                            name="interest"
                            value="software-development"
                            checked={selectedInterest === 'software-development'}
                            onChange={() => setSelectedInterest('software-development')}
                          />
                          Software Development
                        </label>
                        <label className={`ct-radio-pill ${selectedInterest === 'dedicated-team' ? 'active' : ''}`}>
                          <input
                            type="radio"
                            name="interest"
                            value="dedicated-team"
                            checked={selectedInterest === 'dedicated-team'}
                            onChange={() => setSelectedInterest('dedicated-team')}
                          />
                          Dedicated Team
                        </label>
                        <label className={`ct-radio-pill ${selectedInterest === 'other' ? 'active' : ''}`}>
                          <input
                            type="radio"
                            name="interest"
                            value="other"
                            checked={selectedInterest === 'other'}
                            onChange={() => setSelectedInterest('other')}
                          />
                          Something Else
                        </label>
                      </div>
                    </div>

                    <div className="ct-field">
                      <label htmlFor="ct-message">Project Details *</label>
                      <textarea id="ct-message" name="message" placeholder="Tell us about your project, timeline, and the kind of help you're looking for..." required></textarea>
                    </div>

                    <button className="tj-primary-btn" type="submit">
                      <span className="btn-text"><span>Send Message</span></span>
                      <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                    </button>

                    <div className="ct-form-note">
                      <i className="fa-solid fa-shield-check"></i>
                      Your information is kept confidential. NDA available on request.
                    </div>
                  </form>
                )}
              </div>
            </div>

            {/* Side Info */}
            <div className="col-lg-5 wow fadeInUp" data-wow-delay=".3s">
              <div className="ct-info-card">
                <div className="ct-info-title">Our Office</div>
                <div className="ct-info-row">
                  <div className="ct-info-icon"><i className="fa-solid fa-location-dot"></i></div>
                  <div>
                    <div className="ct-info-row-label">Address</div>
                    <div className="ct-info-row-value">No 01, Lake Crescent,<br />Colombo 02, Sri Lanka.</div>
                  </div>
                </div>
                <div className="ct-info-row">
                  <div className="ct-info-icon"><i className="fa-solid fa-phone"></i></div>
                  <div>
                    <div className="ct-info-row-label">Phone</div>
                    <div className="ct-info-row-value">
                      <a href="tel:94112746010">+94 11 274 6010</a><br />
                      <a href="tel:94703256356">+94 70 325 6356</a>
                    </div>
                  </div>
                </div>
                <div className="ct-info-row">
                  <div className="ct-info-icon"><i className="fa-solid fa-envelope"></i></div>
                  <div>
                    <div className="ct-info-row-label">Email</div>
                    <div className="ct-info-row-value"><a href="mailto:hello@codeone-x.com">hello@codeone-x.com</a></div>
                  </div>
                </div>
                <div className="ct-info-row">
                  <div className="ct-info-icon"><i className="fa-solid fa-share-nodes"></i></div>
                  <div>
                    <div className="ct-info-row-label">Follow Us</div>
                    <div className="ct-social-row">
                      <a href="https://www.facebook.com/CodeOneXTech/" target="_blank" rel="noreferrer"><i className="fa-brands fa-facebook-f"></i></a>
                      <a href="https://www.instagram.com/codeonextech/" target="_blank" rel="noreferrer"><i className="fa-brands fa-instagram"></i></a>
                      <a href="https://twitter.com/codeonextech" target="_blank" rel="noreferrer"><i className="fa-brands fa-x-twitter"></i></a>
                      <a href="https://www.linkedin.com/company/codeonextech" target="_blank" rel="noreferrer"><i className="fa-brands fa-linkedin-in"></i></a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="ct-info-card">
                <div className="ct-info-title">Office Hours</div>
                <div className="ct-hours-row">
                  <span className="ct-hours-day">Monday – Friday</span>
                  <span className="ct-hours-time">10:00 AM – 10:00 PM</span>
                </div>
                <div className="ct-hours-row">
                  <span className="ct-hours-day">Saturday</span>
                  <span className="ct-hours-time">10:00 AM – 2:00 PM</span>
                </div>
                <div className="ct-hours-row">
                  <span className="ct-hours-day">Sunday</span>
                  <span className="ct-hours-time closed">Closed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════
           SECTION 4: MAP
      ══════════════════════════════════ */}
      <section className="section-gap-x" style={{ paddingBottom: '80px' }}>
        <div className="container">
          <div className="row">
            <div className="col-12 wow fadeInUp" data-wow-delay=".2s">
              <div className="ct-map-frame">
                <iframe
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.google.com/maps?q=No+01+Lake+Crescent+Colombo+02+Sri+Lanka&output=embed"
                >
                </iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════
           SECTION 5: FAQ
      ══════════════════════════════════ */}
      <section className="section-gap section-gap-x" style={{ background: 'rgba(255,255,255,.02)' }}>
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <span className="sub-title wow fadeInUp" data-wow-delay=".2s"><i className="tji-box"></i>Before You Reach Out</span>
              <h2 className="sec-title text-anim">Quick Answers, <span>Faster Start.</span></h2>
            </div>
          </div>
          <div className="row justify-content-center">
            <div className="col-lg-8 wow fadeInUp" data-wow-delay=".3s">
              {[
                { q: "How soon will I hear back?", a: "We respond to every inquiry within 24 hours, usually much sooner during business hours (GMT+5:30). For urgent requests, WhatsApp or call us directly." },
                { q: "What happens after I submit the form?", a: "We'll schedule a short discovery call to understand your needs, then follow up with matched developer profiles, a dedicated team proposal, or a project quote — depending on what you're looking for." },
                { q: "Do you sign NDAs before discussing project details?", a: "Yes. We're happy to sign an NDA before any detailed discussion — just mention it in your message or ask us directly when we connect." },
                { q: "Can we have a call instead of filling the form?", a: "Of course — call us directly on +94 70 6400 357 or message us on WhatsApp, and we'll set up a time that works for your time zone." }
              ].map((faq, idx) => (
                <div
                  key={idx}
                  className={`ct-faq-item ${openFaq === idx ? 'open' : ''}`}
                  onClick={() => toggleFaq(idx)}
                >
                  <div className="ct-faq-q">
                    {faq.q}
                    <span className="faq-toggle">+</span>
                  </div>
                  <div className="ct-faq-a">{faq.a}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
