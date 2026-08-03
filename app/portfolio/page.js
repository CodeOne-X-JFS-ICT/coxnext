'use client';

import Link from 'next/link';
import { useState } from 'react';
import MobileCardSlider from '@/components/MobileCardSlider';
import ExpandableText from '@/components/ExpandableText';

export default function Portfolio() {
  const [filter, setFilter] = useState('all');

  return (
    <main className="site-main" id="primary">
      {/* ══════════════════════════════════
           SECTION 1: HERO BANNER
      ══════════════════════════════════ */}
      <section className="bc-page-banner section-gap-x">
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0 }}>
          <video autoPlay muted loop playsInline style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.11 }}>
            <source src="/assets/video/ai4.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="row">
            <div className="col-lg-8">
              <div className="bc-breadcrumb wow fadeInUp" data-wow-delay=".2s">
                <Link href="/">Home</Link>
                <i className="tji-arrow-right" style={{ fontSize: '10px' }}></i>
                <span>Business Cases</span>
              </div>
              <div className="bc-hero-badge wow fadeInUp" data-wow-delay=".3s">
                <i className="fa-solid fa-briefcase"></i>
                Real Client Stories · Real Results
              </div>
              <h1 className="text-anim wow fadeInUp" data-wow-delay=".4s">
                Complex Problems,<br /><span>Solved.</span>
              </h1>
              <p className="hero-sub wow fadeInUp" style={{ textAlign: 'justify' }} data-wow-delay=".5s">
                Explore how CODEONE-X has helped businesses across education, fintech, hospitality and beyond to scale their teams, fill skill gaps, and ship products — faster and smarter.
              </p>
            </div>
          </div>

          {/* Stats 2x2 row on Mobile */}
          <div className="row wow fadeInUp" data-wow-delay=".6s">
            <div className="col-12">
              <div className="bc-stats">
                <div className="bc-stat-item">
                  <div className="bc-stat-num odometer" data-count="50">0</div>
                  <div className="bc-stat-label">+ Clients Served</div>
                </div>
                <div className="bc-stat-item">
                  <div className="bc-stat-num odometer" data-count="98">0</div>
                  <div className="bc-stat-label">% Client Retention</div>
                </div>
                <div className="bc-stat-item">
                  <div className="bc-stat-num odometer" data-count="5">0</div>
                  <div className="bc-stat-label">+ Industries</div>
                </div>
                <div className="bc-stat-item">
                  <div className="bc-stat-num odometer" data-count="2013">0</div>
                  <div className="bc-stat-label">Delivering Since</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════
           SECTION 2: FILTER + CASES GRID
      ══════════════════════════════════ */}
      <section className="section-gap section-gap-x">
        <div className="container">

          {/* Filter tabs */}
          <div className="bc-filter-wrap wow fadeInUp" data-wow-delay=".2s">
            <button className={`bc-filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>All Cases</button>
            <button className={`bc-filter-btn ${filter === 'augmentation' ? 'active' : ''}`} onClick={() => setFilter('augmentation')}>IT Staff Augmentation</button>
            <button className={`bc-filter-btn ${filter === 'software' ? 'active' : ''}`} onClick={() => setFilter('software')}>Software Development</button>
            <button className={`bc-filter-btn ${filter === 'dedicated' ? 'active' : ''}`} onClick={() => setFilter('dedicated')}>Dedicated Teams</button>
          </div>

          {/* FEATURED: Case 1 (wide) */}
          {(filter === 'all' || filter === 'augmentation') && (
            <div className="row mb-4 wow fadeInUp" data-wow-delay=".2s">
              <div className="col-12">
                <div className="bc-featured-card">
                  <div className="row g-0">
                    <div className="col-lg-5">
                      <div className="bc-featured-img" style={{ height: '100%', minHeight: '280px' }}>
                        <img alt="Case Study: Mitigating Risk through Cross-Project Deployment" src="/assets/images/cs/1.jpg" />
                        <span className="bc-featured-tag">IT Staff Augmentation</span>
                      </div>
                    </div>
                    <div className="col-lg-7">
                      <div className="bc-featured-body">
                        <div className="bc-card-industry">🏢 Multi-Domain · Risk Management</div>
                        <h3 className="bc-card-title" style={{ fontSize: '22px', fontWeight: 800, marginBottom: '14px' }}>Mitigating Risk through Cross-Project Deployment</h3>
                        <ExpandableText
                          maxChars={180}
                          className="bc-card-desc"
                          style={{ textAlign: 'justify' }}
                          text="CodeOne-X faced three common IT augmentation challenges head-on: difficulty attracting and retaining contract-based candidates, managing unexpected job position closures of clients, and handling resources during contractor stand-down periods. This case study shows how we turned those risks into a repeatable, resilient model that protects both our clients and our talent."
                        />
                        <div className="bc-card-outcomes">
                          <span className="bc-outcome-pill">✓ Reduced Contractor Downtime</span>
                          <span className="bc-outcome-pill">✓ Higher Candidate Retention</span>
                          <span className="bc-outcome-pill">✓ Client Continuity Guaranteed</span>
                        </div>
                        <a className="tj-primary-btn" href="https://codeone-x.com/case-study-mitigating-risk-through-cross-project-deployment/" target="_blank" rel="noreferrer">
                          <span className="btn-text"><span>Read Full Case Study</span></span>
                          <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* GRID CARDS SLIDER ON MOBILE */}
          <MobileCardSlider desktopColClass="col-lg-6 col-md-6">

            {/* Case 2: col-lg-6 */}
            {(filter === 'all' || filter === 'augmentation') && (
              <div className="bc-card h-100 d-flex flex-column">
                <div className="bc-card-img">
                  <img alt="CODEONE-X Education Domain Augmentation Partner" src="/assets/images/cs/7.jpg" />
                  <span className="bc-card-service-tag">IT Staff Augmentation</span>
                </div>
                <div className="bc-card-body d-flex flex-column flex-grow-1">
                  <div className="bc-card-industry">🎓 Education · MNC Partnership</div>
                  <h3 className="bc-card-title">Becoming an MNC&apos;s Top Augmentation Partner in the Education Domain</h3>
                  <ExpandableText
                    maxChars={140}
                    className="bc-card-desc"
                    style={{ textAlign: 'justify' }}
                    text="A multinational company in the education domain had been using staff augmentation services from various high-end IT companies in Sri Lanka for many years. Their Indian-based regional hub approached CODEONE-X in 2018. What started as a trial engagement became a long-term strategic partnership — here's what made the difference."
                  />
                  <div className="bc-card-outcomes">
                    <span className="bc-outcome-pill">✓ Long-term MNC Partner</span>
                    <span className="bc-outcome-pill">✓ Multi-Year Engagement</span>
                  </div>
                  <div className="bc-card-footer mt-auto">
                    <div className="bc-client-info">
                      <div className="bc-client-avatar">ED</div>
                      <div>
                        <div className="bc-client-name">Education Domain MNC</div>
                        <div className="bc-client-role">Regional Hub, India</div>
                      </div>
                    </div>
                    <a className="bc-read-link" href="https://codeone-x.com/how-codeone-x-became-an-mncs-top-augmentation-partner-in-the-education-domain/" target="_blank" rel="noreferrer">Read More <i className="tji-arrow-right"></i></a>
                  </div>
                </div>
              </div>
            )}

            {/* Case 3: col-lg-6 */}
            {(filter === 'all' || filter === 'software') && (
              <div className="bc-card h-100 d-flex flex-column">
                <div className="bc-card-img">
                  <img alt="JobFactory.lk & CODEONE-X Collaboration" src="/assets/images/cs/3.jpg" />
                  <span className="bc-card-service-tag">Software Development</span>
                </div>
                <div className="bc-card-body d-flex flex-column flex-grow-1">
                  <div className="bc-card-industry">💼 Job Portal · Web Application</div>
                  <h3 className="bc-card-title">Revolutionizing Job Searches: JobFactory.lk &amp; CODEONE-X&apos;s Transformative Collaboration</h3>
                  <ExpandableText
                    maxChars={140}
                    className="bc-card-desc"
                    style={{ textAlign: 'justify' }}
                    text="JobFactory.lk, in collaboration with CODEONE-X, revolutionized the job search experience for Sri Lankan job seekers. We developed an innovative web application that streamlined the job searching process and introduced an advanced applicant tracking system — reducing time-to-hire and improving candidate experience significantly."
                  />
                  <div className="bc-card-outcomes">
                    <span className="bc-outcome-pill">✓ Custom Web Application</span>
                    <span className="bc-outcome-pill">✓ ATS Integration</span>
                    <span className="bc-outcome-pill">✓ Faster Hiring</span>
                  </div>
                  <div className="bc-card-footer mt-auto">
                    <div className="bc-client-info">
                      <div className="bc-client-avatar">JF</div>
                      <div>
                        <div className="bc-client-name">JobFactory.lk</div>
                        <div className="bc-client-role">Sri Lanka Job Portal</div>
                      </div>
                    </div>
                    <a className="bc-read-link" href="https://codeone-x.com/revolutionizing-job-searches-jobfactory-lk-codeone-xs-transformative-collaboration/" target="_blank" rel="noreferrer">Read More <i className="tji-arrow-right"></i></a>
                  </div>
                </div>
              </div>
            )}

            {/* Case 4: col-lg-4 */}
            {(filter === 'all' || filter === 'dedicated') && (
              <div className="bc-card h-100 d-flex flex-column">
                <div className="bc-card-img">
                  <img alt="Dedicated Team — Fintech Client" src="/assets/images/cs/1.jpg" />
                  <span className="bc-card-service-tag">Dedicated Team</span>
                </div>
                <div className="bc-card-body d-flex flex-column flex-grow-1">
                  <div className="bc-card-industry">💳 Fintech · Full Engineering Pod</div>
                  <h3 className="bc-card-title">Dedicated Engineering Pod for a UK Fintech Platform</h3>
                  <ExpandableText
                    maxChars={140}
                    className="bc-card-desc"
                    style={{ textAlign: 'justify' }}
                    text="A London-based fintech client needed a complete engineering team to build and maintain their payments platform. CODEONE-X assembled a full pod — developers, QA, and tech lead — working exclusively on the product with daily standups and sprint planning."
                  />
                  <div className="bc-card-outcomes">
                    <span className="bc-outcome-pill">✓ 40% Cost Saving</span>
                    <span className="bc-outcome-pill">✓ 0 Downtime Delivery</span>
                  </div>
                  <div className="bc-card-footer mt-auto">
                    <div className="bc-client-info">
                      <div className="bc-client-avatar">SR</div>
                      <div>
                        <div className="bc-client-name">Sarah Reynolds</div>
                        <div className="bc-client-role">VP Engineering, FinFlow 🇬🇧</div>
                      </div>
                    </div>
                    <Link className="bc-read-link" href="/contact">Get In Touch <i className="tji-arrow-right"></i></Link>
                  </div>
                </div>
              </div>
            )}

            {/* Case 5: col-lg-4 */}
            {(filter === 'all' || filter === 'augmentation') && (
              <div className="bc-card h-100 d-flex flex-column">
                <div className="bc-card-img">
                  <img alt="IT Staff Augmentation — US SaaS Company" src="/assets/images/cs/7.jpg" />
                  <span className="bc-card-service-tag">IT Staff Augmentation</span>
                </div>
                <div className="bc-card-body d-flex flex-column flex-grow-1">
                  <div className="bc-card-industry">💻 SaaS · React Developers</div>
                  <h3 className="bc-card-title">Two Senior React Developers Placed in 4 Days for a San Francisco SaaS Startup</h3>
                  <ExpandableText
                    maxChars={140}
                    className="bc-card-desc"
                    style={{ textAlign: 'justify' }}
                    text="When an SF-based SaaS company needed two senior React developers in under two weeks, traditional hiring would have taken months. CODEONE-X matched, interviewed and onboarded them in four days — they've been integral to the team for eight months since."
                  />
                  <div className="bc-card-outcomes">
                    <span className="bc-outcome-pill">✓ 4-Day Onboarding</span>
                    <span className="bc-outcome-pill">✓ 8 Months Running</span>
                  </div>
                  <div className="bc-card-footer mt-auto">
                    <div className="bc-client-info">
                      <div className="bc-client-avatar">JM</div>
                      <div>
                        <div className="bc-client-name">James Mitchell</div>
                        <div className="bc-client-role">CTO, Acme SaaS 🇺🇸</div>
                      </div>
                    </div>
                    <Link className="bc-read-link" href="/contact">Get In Touch <i className="tji-arrow-right"></i></Link>
                  </div>
                </div>
              </div>
            )}

            {/* Case 6: col-lg-4 */}
            {(filter === 'all' || filter === 'software') && (
              <div className="bc-card h-100 d-flex flex-column">
                <div className="bc-card-img">
                  <img alt="Software Development — Sydney Startup" src="/assets/images/cs/3.jpg" />
                  <span className="bc-card-service-tag">Software Development</span>
                </div>
                <div className="bc-card-body d-flex flex-column flex-grow-1">
                  <div className="bc-card-industry">🏗️ Startup · Platform Build</div>
                  <h3 className="bc-card-title">Full-Stack Platform Build for a Sydney-Based Tech Startup</h3>
                  <ExpandableText
                    maxChars={140}
                    className="bc-card-desc"
                    style={{ textAlign: 'justify' }}
                    text="DevScale, a Sydney-based startup, needed a scalable platform built from scratch using Next.js and Node.js on MySQL, hosted on DigitalOcean VPS. CODEONE-X delivered a production-ready platform with 40% cost saving compared to hiring locally in Australia."
                  />
                  <div className="bc-card-outcomes">
                    <span className="bc-outcome-pill">✓ 40% Cost Saving</span>
                    <span className="bc-outcome-pill">✓ Next.js + Node.js</span>
                  </div>
                  <div className="bc-card-footer mt-auto">
                    <div className="bc-client-info">
                      <div className="bc-client-avatar">TP</div>
                      <div>
                        <div className="bc-client-name">Tom Parker</div>
                        <div className="bc-client-role">Founder, DevScale 🇦🇺</div>
                      </div>
                    </div>
                    <Link className="bc-read-link" href="/contact">Get In Touch <i className="tji-arrow-right"></i></Link>
                  </div>
                </div>
              </div>
            )}

          </MobileCardSlider>
        </div>
      </section>

      {/* ══════════════════════════════════
           SECTION 3: TESTIMONIALS
      ══════════════════════════════════ */}
      <section className="section-gap section-gap-x" style={{ background: 'rgba(255,255,255,.02)' }}>
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <span className="sub-title wow fadeInUp" data-wow-delay=".2s"><i className="tji-box"></i>Client Voices</span>
              <h2 className="sec-title text-anim">In Their Own <span>Words.</span></h2>
            </div>
          </div>

          <MobileCardSlider desktopColClass="col-lg-4 col-md-6">
            <div className="bc-testi-card h-100 d-flex flex-column">
              <div className="bc-testi-stars">★★★★★</div>
              <ExpandableText
                maxChars={130}
                className="bc-testi-text"
                style={{ textAlign: 'justify' }}
                text='"We needed 2 senior React devs in 2 weeks. CODEONE-X delivered in 4 days. They’ve been with us 8 months — couldn’t imagine the team without them."'
              />
              <div className="bc-testi-author mt-auto">
                <div className="bc-testi-avatar">JM</div>
                <div>
                  <div className="bc-testi-name">James Mitchell</div>
                  <div className="bc-testi-role">CTO, Acme SaaS — San Francisco</div>
                </div>
                <div className="bc-testi-flag">🇺🇸</div>
              </div>
            </div>

            <div className="bc-testi-card h-100 d-flex flex-column">
              <div className="bc-testi-stars">★★★★★</div>
              <ExpandableText
                maxChars={130}
                className="bc-testi-text"
                style={{ textAlign: 'justify' }}
                text='"Quality surprised me. Honest communication, clean code, and they genuinely care about the product. Not just bodies filling seats."'
              />
              <div className="bc-testi-author mt-auto">
                <div className="bc-testi-avatar">SR</div>
                <div>
                  <div className="bc-testi-name">Sarah Reynolds</div>
                  <div className="bc-testi-role">VP Engineering, FinFlow — London</div>
                </div>
                <div className="bc-testi-flag">🇬🇧</div>
              </div>
            </div>

            <div className="bc-testi-card h-100 d-flex flex-column">
              <div className="bc-testi-stars">★★★★★</div>
              <ExpandableText
                maxChars={130}
                className="bc-testi-text"
                style={{ textAlign: 'justify' }}
                text='"As a Colombo-based startup, finding a local team that understood our stack and could move fast was a relief. Highly recommend CODEONE-X."'
              />
              <div className="bc-testi-author mt-auto">
                <div className="bc-testi-avatar">NP</div>
                <div>
                  <div className="bc-testi-name">Nadeesha Perera</div>
                  <div className="bc-testi-role">Founder, LankaPay Tech — Colombo</div>
                </div>
                <div className="bc-testi-flag">🇱🇰</div>
              </div>
            </div>
          </MobileCardSlider>
        </div>
      </section>

      {/* ══════════════════════════════════
           SECTION 4: FINAL CTA
      ══════════════════════════════════ */}
      <section className="section-gap section-gap-x">
        <div className="container">
          <div className="row">
            <div className="col-12 wow fadeInUp" data-wow-delay=".2s">
              <div className="bc-cta-box">
                <span className="sub-title" style={{ display: 'inline-flex', marginBottom: '16px' }}><i className="tji-box"></i>Start Your Success Story</span>
                <h2>Have a Project or Scaling <span>Need in Mind?</span></h2>
                <p>Talk to our Colombo engineering team — get matched developer profiles or a project estimate within 24 hours.</p>
                <div className="bc-cta-actions">
                  <Link className="tj-primary-btn" href="/contact">
                    <span className="btn-text"><span>Get In Touch</span></span>
                    <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                  </Link>
                  <a className="tj-outline-btn" href="mailto:hello@codeone-x.com" style={{ display: 'inline-flex', label: 'Email Us', alignItems: 'center', gap: '8px', padding: '14px 28px', border: '1px solid var(--tj-color-border-1)', borderRadius: '6px', fontSize: '13px', fontWeight: 600, color: 'var(--tj-text-1)', textDecoration: 'none' }}>
                    <i className="fa-regular fa-envelope"></i> hello@codeone-x.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
