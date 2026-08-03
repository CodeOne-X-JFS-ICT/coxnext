'use client';

import './styles.css';
import Link from 'next/link';
import { useState } from 'react';
import MobileCardSlider from '@/components/MobileCardSlider';
import ExpandableText from '@/components/ExpandableText';

export default function SoftwareDevelopment() {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <main className="site-main" id="primary">
      {/* ══════════════════════════════════
           SECTION 1: PAGE BANNER / HERO
      ══════════════════════════════════ */}
      <section className="sa-page-banner section-gap-x">
        <div className="banner-bg" style={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0 }}>
          <video autoPlay muted loop playsInline style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.12 }}>
            <source src="/assets/video/ai4.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="row align-items-center">
            <div className="col-lg-7">
              {/* Breadcrumb */}
              <div className="sa-breadcrumb wow fadeInUp" data-wow-delay=".2s">
                <Link href="/">Home</Link>
                <i className="tji-arrow-right" style={{ fontSize: '10px' }}></i>
                <Link href="/service">Services</Link>
                <i className="tji-arrow-right" style={{ fontSize: '10px' }}></i>
                <span>Software Development</span>
              </div>

              <div className="sa-hero-badge wow fadeInUp" data-wow-delay=".3s">
                <i className="fa-solid fa-shield-check"></i>
                ISO/IEC 27001:2022 Certified &nbsp;·&nbsp; Colombo&apos;s Trusted Software Development Partner
              </div>

              {/* H1 — Primary SEO keyword */}
              <h1 className="text-anim wow fadeInUp" data-wow-delay=".4s">
                Software Development<br />
                <span>Built in Sri Lanka, Trusted Worldwide.</span>
              </h1>

              <p className="hero-sub wow fadeInUp" data-wow-delay=".5s">
                CODEONE-X designs and builds custom software with PHP, React, Next.js and Node.js on MySQL — hosted on DigitalOcean VPS &amp; cPanel — engineered around secure data handling, data processing, and Data Controller-grade compliance from day one.
              </p>

              <div className="sa-hero-ctas wow fadeInUp" data-wow-delay=".6s">
                <Link className="tj-primary-btn" href="/contact">
                  <span className="btn-text"><span>Get a Free Consultation</span></span>
                  <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                </Link>
                <a className="tj-outline-btn" href="#how-it-works">
                  <i className="tji-play-circle"></i> See Our Process
                </a>
              </div>
            </div>

            <div className="col-lg-5 wow fadeInRight" data-wow-delay=".5s">
              {/* Stats panel (2x2 Grid on Mobile) */}
              <div className="sa-stats mt-4 mt-lg-0">
                <div className="sa-stat-item">
                  <div className="sa-stat-num odometer" data-count="100">100</div>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--tj-brand-orange)' }}>%</div>
                  <div className="sa-stat-label">PHP/Node Builds</div>
                </div>
                <div className="sa-stat-item">
                  <div className="sa-stat-num odometer" data-count="27001">27001</div>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--tj-brand-orange)' }}>ISO</div>
                  <div className="sa-stat-label">Certified Security</div>
                </div>
                <div className="sa-stat-item">
                  <div className="sa-stat-num odometer" data-count="98">98</div>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--tj-brand-orange)' }}>%</div>
                  <div className="sa-stat-label">Client Retention</div>
                </div>
                <div className="sa-stat-item">
                  <div className="sa-stat-num odometer" data-count="50">50</div>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--tj-brand-orange)' }}>+</div>
                  <div className="sa-stat-label">Projects Shipped</div>
                </div>
              </div>
            </div>
          </div>

          {/* Trust Bar (Centered on Mobile) */}
          <div className="row mt-5 wow fadeInUp" data-wow-delay=".7s">
            <div className="col-12">
              <div className="sa-trust-bar">
                <div className="sa-trust-label">Trusted by</div>
                <div className="sa-trust-logos">
                  <div className="sa-logo-pill">Acme Corp 🇺🇸</div>
                  <div className="sa-logo-pill">TechStart UK 🇬🇧</div>
                  <div className="sa-logo-pill">FinFlow AU 🇦🇺</div>
                  <div className="sa-logo-pill">+ 46 more</div>
                </div>
                <div className="sa-trust-badges">
                  <div className="sa-badge"><i className="fa-solid fa-star"></i> Clutch 4.9</div>
                  <div className="sa-badge"><i className="fa-solid fa-check-circle"></i> GoodFirms</div>
                  <div className="sa-badge"><i className="fa-solid fa-shield-check"></i> ISO 27001</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════
           SECTION 2: PAIN POINTS
      ══════════════════════════════════ */}
      <section className="section-gap section-gap-x">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <span className="sub-title wow fadeInUp" data-wow-delay=".2s"><i className="tji-box"></i>The Problem</span>
              <h2 className="sec-title text-anim">Most Software Projects <span>Fail at the Data Layer.</span></h2>
              <p style={{ fontSize: '15px', color: 'var(--tj-text-2)', maxWidth: '540px', margin: '12px auto 0' }}>Slow delivery, brittle architecture, and compliance gaps. Here&apos;s why companies across Sri Lanka, the US, UK and Australia choose CODEONE-X instead.</p>
            </div>
          </div>

          <MobileCardSlider desktopColClass="col-lg-3 col-md-6">
            <div className="sa-pain-card h-100 d-flex flex-column">
              <div className="sa-pain-icon">🧱</div>
              <div className="sa-pain-title">Legacy, Unscalable Systems</div>
              <ExpandableText
                maxChars={110}
                className="sa-pain-text"
                style={{ textAlign: 'justify' }}
                text="On-premise monoliths break under load and cost a fortune to maintain or migrate."
              />
              <div className="sa-pain-fix mt-auto"><i className="tji-arrow-right"></i> We build on a modern, proven stack from day one</div>
            </div>

            <div className="sa-pain-card h-100 d-flex flex-column">
              <div className="sa-pain-icon">🗃️</div>
              <div className="sa-pain-title">Messy, Unstructured Data</div>
              <ExpandableText
                maxChars={110}
                className="sa-pain-text"
                style={{ textAlign: 'justify' }}
                text="Disconnected data sources and no clear data ownership slow every decision your team makes."
              />
              <div className="sa-pain-fix mt-auto"><i className="tji-arrow-right"></i> Clean pipelines, single source of truth</div>
            </div>

            <div className="sa-pain-card h-100 d-flex flex-column">
              <div className="sa-pain-icon">⚖️</div>
              <div className="sa-pain-title">Compliance Blind Spots</div>
              <ExpandableText
                maxChars={110}
                className="sa-pain-text"
                style={{ textAlign: 'justify' }}
                text="No clarity on who's the Data Controller vs Data Processor — a costly gap under GDPR and local data laws."
              />
              <div className="sa-pain-fix mt-auto"><i className="tji-arrow-right"></i> Compliance mapped before a line of code</div>
            </div>

            <div className="sa-pain-card h-100 d-flex flex-column">
              <div className="sa-pain-icon">🐢</div>
              <div className="sa-pain-title">Slow Release Cycles</div>
              <ExpandableText
                maxChars={110}
                className="sa-pain-text"
                style={{ textAlign: 'justify' }}
                text="Manual deployments and no CI/CD mean weeks between an idea and it reaching production."
              />
              <div className="sa-pain-fix mt-auto"><i className="tji-arrow-right"></i> Automated pipelines, ship daily</div>
            </div>
          </MobileCardSlider>
        </div>
      </section>

      {/* ══════════════════════════════════
           SECTION 3: SERVICES WE OFFER
      ══════════════════════════════════ */}
      <section className="section-gap section-gap-x" style={{ background: 'rgba(255,255,255,.02)' }}>
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <span className="sub-title wow fadeInUp" data-wow-delay=".2s"><i className="tji-box"></i>What We Offer</span>
              <h2 className="sec-title text-anim">Custom Software, <span>Cloud-First.</span></h2>
              <p style={{ fontSize: '15px', color: 'var(--tj-text-2)', maxWidth: '560px', margin: '12px auto 0' }}>From application code to the data layer behind it — built, hosted and governed end-to-end.</p>
            </div>
          </div>

          <MobileCardSlider desktopColClass="col-lg-4 col-md-6">
            <div className="sa-service-card h-100 d-flex flex-column">
              <div className="sa-svc-icon"><i className="tji-innovative"></i></div>
              <h4 className="sa-svc-title">Custom Web &amp; Application Development</h4>
              <ExpandableText
                maxChars={120}
                className="sa-svc-desc"
                style={{ textAlign: 'justify' }}
                text="Bespoke web applications and platforms built with PHP, React, Next.js and Node.js on MySQL — fast, maintainable code suited to growing Sri Lankan and global businesses."
              />
              <div className="sa-role-tags mt-auto">
                <span className="sa-role-tag">PHP</span><span className="sa-role-tag">React</span><span className="sa-role-tag">Next.js</span><span className="sa-role-tag">Node.js</span>
              </div>
            </div>

            <div className="sa-service-card h-100 d-flex flex-column">
              <div className="sa-svc-icon"><i className="tji-team"></i></div>
              <h4 className="sa-svc-title">Data Handling &amp; Data Processing</h4>
              <ExpandableText
                maxChars={120}
                className="sa-svc-desc"
                style={{ textAlign: 'justify' }}
                text="End-to-end data pipelines on MySQL — ingestion, transformation, storage and processing — designed for accuracy, auditability and low-latency access via Node.js & PHP services."
              />
              <div className="sa-role-tags mt-auto">
                <span className="sa-role-tag">MySQL</span><span className="sa-role-tag">ETL / ELT</span><span className="sa-role-tag">REST APIs</span>
              </div>
            </div>

            <div className="sa-service-card h-100 d-flex flex-column">
              <div className="sa-svc-icon"><i className="tji-growth"></i></div>
              <h4 className="sa-svc-title">Data Controller &amp; Compliance Engineering</h4>
              <ExpandableText
                maxChars={120}
                className="sa-svc-desc"
                style={{ textAlign: 'justify' }}
                text="We help you define and operate Data Controller / Data Processor responsibilities in code — consent management, retention rules, and access controls built in, not bolted on."
              />
              <div className="sa-role-tags mt-auto">
                <span className="sa-role-tag">GDPR</span><span className="sa-role-tag">DPA</span><span className="sa-role-tag">Access Control</span>
              </div>
            </div>

            <div className="sa-service-card h-100 d-flex flex-column">
              <div className="sa-svc-icon"><i className="tji-worldwide"></i></div>
              <h4 className="sa-svc-title">VPS Hosting &amp; Server Management</h4>
              <ExpandableText
                maxChars={120}
                className="sa-svc-desc"
                style={{ textAlign: 'justify' }}
                text="DigitalOcean VPS deployments with cPanel/WHM management, Nginx configuration, SSL, automated backups and Git-based deployment pipelines."
              />
              <div className="sa-role-tags mt-auto">
                <span className="sa-role-tag">DigitalOcean</span><span className="sa-role-tag">cPanel / WHM</span><span className="sa-role-tag">Nginx</span><span className="sa-role-tag">Git CI/CD</span>
              </div>
            </div>

            <div className="sa-service-card h-100 d-flex flex-column">
              <div className="sa-svc-icon"><i className="tji-plus"></i></div>
              <h4 className="sa-svc-title">API &amp; Systems Integration</h4>
              <ExpandableText
                maxChars={120}
                className="sa-svc-desc"
                style={{ textAlign: 'justify' }}
                text="Connect your CRM, ERP, payment gateways and third-party services through secure, well-documented APIs that keep your data layer consistent."
              />
              <div className="sa-role-tags mt-auto">
                <span className="sa-role-tag">REST</span><span className="sa-role-tag">GraphQL</span><span className="sa-role-tag">Webhooks</span>
              </div>
            </div>

            <div className="sa-service-card h-100 d-flex flex-column">
              <div className="sa-svc-icon"><i className="tji-complete"></i></div>
              <h4 className="sa-svc-title">Data Security &amp; Auditing</h4>
              <ExpandableText
                maxChars={120}
                className="sa-svc-desc"
                style={{ textAlign: 'justify' }}
                text="Encryption in transit and at rest, role-based access, and full audit trails — engineered to satisfy enterprise and regulator scrutiny."
              />
              <div className="sa-role-tags mt-auto">
                <span className="sa-role-tag">Encryption</span><span className="sa-role-tag">Audit Logs</span><span className="sa-role-tag">Pen Testing</span>
              </div>
            </div>
          </MobileCardSlider>
        </div>
      </section>

      {/* ══════════════════════════════════
           SECTION 3B: DATA HANDLING FLOW
      ══════════════════════════════════ */}
      <section className="section-gap section-gap-x">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <span className="sub-title wow fadeInUp" data-wow-delay=".2s"><i className="tji-box"></i>How We Handle Data</span>
              <h2 className="sec-title text-anim">From Raw Data to <span>Governed, Reliable Insight.</span></h2>
              <p style={{ fontSize: '15px', color: 'var(--tj-text-2)', maxWidth: '560px', margin: '12px auto 0' }}>Every CODEONE-X build follows a clear data lifecycle, with your business as the named Data Controller at every step.</p>
            </div>
          </div>
          <div className="row wow fadeInUp" data-wow-delay=".3s">
            <div className="col-12">
              <div className="sa-flow">
                <div className="sa-flow-node">
                  <div className="icon">📥</div>
                  <div className="label">Data Ingestion</div>
                  <div className="sub">Secure intake from apps, devices &amp; third parties</div>
                </div>
                <div className="sa-flow-arrow"><i className="tji-arrow-right"></i></div>
                <div className="sa-flow-node">
                  <div className="icon">🛡️</div>
                  <div className="label">Data Processing</div>
                  <div className="sub">Validation, transformation &amp; enrichment via Node.js/PHP services</div>
                </div>
                <div className="sa-flow-arrow"><i className="tji-arrow-right"></i></div>
                <div className="sa-flow-node">
                  <div className="icon">🗄️</div>
                  <div className="label">Storage &amp; Governance</div>
                  <div className="sub">MySQL, encrypted, access-controlled, retention-managed</div>
                </div>
                <div className="sa-flow-arrow"><i className="tji-arrow-right"></i></div>
                <div className="sa-flow-node">
                  <div className="icon">📊</div>
                  <div className="label">Insight &amp; Action</div>
                  <div className="sub">Dashboards, APIs &amp; downstream systems — under your control</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════
           SECTION 4: HOW IT WORKS
      ══════════════════════════════════ */}
      <section id="how-it-works" className="h10-process section-gap section-gap-x tj-sticky-panel-3-container" style={{ background: 'rgba(255,255,255,.02)' }}>
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <span className="sub-title wow fadeInUp" data-wow-delay=".2s"><i className="tji-box"></i>Our Process</span>
              <h2 className="sec-title text-anim">From Brief to Deployed <span>Software.</span></h2>
              <p style={{ fontSize: '15px', color: 'var(--tj-text-2)', maxWidth: '500px', margin: '12px auto 0' }}>A structured, transparent delivery process — built for cloud and data-heavy products.</p>
            </div>
          </div>

          <MobileCardSlider desktopColClass="col">
            <div className="sa-step h-100">
              <div className="sa-step-num">01</div>
              <div className="sa-step-time">Week 1</div>
              <div className="sa-step-title">Discovery &amp; Data Mapping</div>
              <div className="sa-step-desc">We map your data sources, flows and compliance obligations.</div>
            </div>

            <div className="sa-step h-100">
              <div className="sa-step-num">02</div>
              <div className="sa-step-time">Week 2</div>
              <div className="sa-step-title">Architecture &amp; Server Setup</div>
              <div className="sa-step-desc">Stack, database schema and VPS/hosting setup agreed upfront.</div>
            </div>

            <div className="sa-step h-100">
              <div className="sa-step-num">03</div>
              <div className="sa-step-time">Sprints</div>
              <div className="sa-step-title">Agile Development</div>
              <div className="sa-step-desc">2-week sprints with demos, full visibility into progress.</div>
            </div>

            <div className="sa-step h-100">
              <div className="sa-step-num">04</div>
              <div className="sa-step-time">Ongoing</div>
              <div className="sa-step-title">QA &amp; Security Testing</div>
              <div className="sa-step-desc">Automated tests, code review and penetration testing before release.</div>
            </div>

            <div className="sa-step h-100">
              <div className="sa-step-num">05</div>
              <div className="sa-step-time">Launch+</div>
              <div className="sa-step-title">Deploy &amp; Support</div>
              <div className="sa-step-desc">Deployment to DigitalOcean VPS/cPanel plus ongoing monitoring and support SLAs.</div>
            </div>
          </MobileCardSlider>
        </div>
      </section>

      {/* ══════════════════════════════════
           SECTION 5: TECH STACK
      ══════════════════════════════════ */}
      <section className="section-gap section-gap-x">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <span className="sub-title wow fadeInUp" data-wow-delay=".2s"><i className="tji-box"></i>Technologies</span>
              <h2 className="sec-title text-anim">Cloud &amp; Data Stack <span>We Build On.</span></h2>
            </div>
          </div>
          <div className="row">
            <div className="col-12 wow fadeInUp" data-wow-delay=".3s">
              <div className="sa-tech-grid">
                <span className="sa-tech-pill featured">🐘 PHP</span>
                <span className="sa-tech-pill featured">⚛ React</span>
                <span className="sa-tech-pill featured">▲ Next.js</span>
                <span className="sa-tech-pill featured">🟢 Node.js</span>
                <span className="sa-tech-pill featured">🗄 MySQL</span>
                <span className="sa-tech-pill featured">🌊 DigitalOcean VPS</span>
                <span className="sa-tech-pill featured">⚙ cPanel</span>
                <span className="sa-tech-pill">Laravel</span>
                <span className="sa-tech-pill">Express.js</span>
                <span className="sa-tech-pill">TypeScript</span>
                <span className="sa-tech-pill">REST APIs</span>
                <span className="sa-tech-pill">GraphQL</span>
                <span className="sa-tech-pill">Redis</span>
                <span className="sa-tech-pill">Docker</span>
                <span className="sa-tech-pill">Nginx</span>
                <span className="sa-tech-pill">WHM</span>
                <span className="sa-tech-pill">Let&apos;s Encrypt SSL</span>
                <span className="sa-tech-pill">PM2</span>
                <span className="sa-tech-pill">phpMyAdmin</span>
                <span className="sa-tech-pill">Git CI/CD</span>
                <span className="sa-tech-pill">WordPress</span>
                <span className="sa-tech-pill">Tailwind CSS</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════
           SECTION 6: VS COMPARISON
      ══════════════════════════════════ */}
      <section className="section-gap section-gap-x" style={{ background: 'rgba(255,255,255,.02)' }}>
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <span className="sub-title wow fadeInUp" data-wow-delay=".2s"><i className="tji-box"></i>Why CODEONE-X</span>
              <h2 className="sec-title text-anim">Not Every Software Partner <span>Handles Data Right.</span></h2>
            </div>
          </div>
          <div className="row justify-content-center wow fadeInUp" data-wow-delay=".3s">
            <div className="col-lg-10">
              <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
                <table className="vs-table">
                  <thead>
                    <tr>
                      <th>Feature</th>
                      <th style={{ color: 'var(--tj-brand-orange)' }}>CODEONE-X ✓</th>
                      <th>Generic Dev Agency</th>
                      <th>In-House Build</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td>Modern stack (PHP/React/Next/Node)</td><td className="yes">Default, every project</td><td>Often outdated stack</td><td>Depends on team</td></tr>
                    <tr><td>Data Controller / Processor clarity</td><td className="yes">Defined &amp; documented</td><td>Rarely addressed</td><td>Often undocumented</td></tr>
                    <tr><td>GDPR / data protection by design</td><td className="yes">Built into architecture</td><td>Add-on, if at all</td><td>Varies</td></tr>
                    <tr><td>Cost vs onshore agency</td><td className="yes">Up to 60% saving</td><td>Full onshore cost</td><td>Salaries + overhead</td></tr>
                    <tr><td>NDA &amp; Data Processing Agreement</td><td className="yes">Always included</td><td>Optional</td><td>N/A</td></tr>
                    <tr><td>ISO 27001 certified</td><td className="yes">Yes</td><td>No</td><td>N/A</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════
           SECTION 7: TESTIMONIALS
      ══════════════════════════════════ */}
      <section className="section-gap section-gap-x">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <span className="sub-title wow fadeInUp" data-wow-delay=".2s"><i className="tji-box"></i>Client Results</span>
              <h2 className="sec-title text-anim">What Our <span>Clients Say.</span></h2>
            </div>
          </div>

          <MobileCardSlider desktopColClass="col-lg-4 col-md-6">
            <div className="sa-testi-card h-100 d-flex flex-column">
              <div className="sa-testi-stars">★★★★★</div>
              <ExpandableText
                maxChars={130}
                className="sa-testi-text"
                style={{ textAlign: 'justify' }}
                text='"CODEONE-X rebuilt our data pipeline from scratch and finally gave us a clear answer on who controls what data. Our compliance audit passed without a single finding."'
              />
              <div className="sa-testi-author mt-auto">
                <div className="sa-avatar">JM</div>
                <div>
                  <div className="sa-author-name">James Mitchell</div>
                  <div className="sa-author-role">CTO, Acme SaaS — San Francisco</div>
                </div>
                <div className="sa-author-flag">🇺🇸</div>
              </div>
            </div>

            <div className="sa-testi-card h-100 d-flex flex-column">
              <div className="sa-testi-stars">★★★★★</div>
              <ExpandableText
                maxChars={130}
                className="sa-testi-text"
                style={{ textAlign: 'justify' }}
                text='"They rebuilt our platform on Next.js and Node.js, migrated our database to MySQL on a DigitalOcean VPS with zero downtime, and set up proper data governance around it. Genuinely the most thorough team we’ve worked with."'
              />
              <div className="sa-testi-author mt-auto">
                <div className="sa-avatar">SR</div>
                <div>
                  <div className="sa-author-name">Sarah Reynolds</div>
                  <div className="sa-author-role">VP Engineering, FinFlow — London</div>
                </div>
                <div className="sa-author-flag">🇬🇧</div>
              </div>
            </div>

            <div className="sa-testi-card h-100 d-flex flex-column">
              <div className="sa-testi-stars">★★★★★</div>
              <ExpandableText
                maxChars={130}
                className="sa-testi-text"
                style={{ textAlign: 'justify' }}
                text='"As a Colombo-based startup, finding a local team that understood cloud architecture and data compliance this well was a relief. Highly recommend CODEONE-X."'
              />
              <div className="sa-testi-author mt-auto">
                <div className="sa-avatar">NP</div>
                <div>
                  <div className="sa-author-name">Nadeesha Perera</div>
                  <div className="sa-author-role">Founder, LankaPay Tech — Colombo</div>
                </div>
                <div className="sa-author-flag">🇱🇰</div>
              </div>
            </div>
          </MobileCardSlider>
        </div>
      </section>

      {/* ══════════════════════════════════
           SECTION 8: PRICING
      ══════════════════════════════════ */}
      <section className="section-gap section-gap-x" style={{ background: 'rgba(255,255,255,.02)' }}>
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <span className="sub-title wow fadeInUp" data-wow-delay=".2s"><i className="tji-box"></i>Transparent Pricing</span>
              <h2 className="sec-title text-anim">No Hidden Fees. <span>No Surprises.</span></h2>
              <p style={{ fontSize: '15px', color: 'var(--tj-text-2)', maxWidth: '460px', margin: '12px auto 0' }}>Engagement models that scale with your project, from MVP to enterprise platform.</p>
            </div>
          </div>

          <MobileCardSlider desktopColClass="col-lg-4 col-md-6">
            <div className="sa-price-card h-100 d-flex flex-column">
              <div className="sa-price-tier">MVP Build</div>
              <div className="sa-price-val">$25</div>
              <div className="sa-price-unit">/ hr · single squad</div>
              <ul className="sa-price-list flex-grow-1">
                <li><i className="tji-check"></i> 1–2 developers</li>
                <li><i className="tji-check"></i> Cloud architecture included</li>
                <li><i className="tji-check"></i> Weekly progress reports</li>
                <li><i className="tji-check"></i> NDA &amp; DPA included</li>
                <li><i className="tji-check"></i> 14-day quality guarantee</li>
              </ul>
              <Link className="tj-primary-btn w-100 justify-content-center mt-auto" href="/contact">
                <span className="btn-text"><span>Get Started</span></span>
                <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
              </Link>
            </div>

            <div className="sa-price-card featured h-100 d-flex flex-column">
              <div className="sa-popular-tag">MOST POPULAR</div>
              <div className="sa-price-tier">Growth Platform</div>
              <div className="sa-price-val">$20</div>
              <div className="sa-price-unit">/ hr · 3–5 engineers</div>
              <ul className="sa-price-list flex-grow-1">
                <li><i className="tji-check"></i> Full-stack + data engineer</li>
                <li><i className="tji-check"></i> Dedicated tech lead</li>
                <li><i className="tji-check"></i> CI/CD pipeline setup</li>
                <li><i className="tji-check"></i> Data governance design</li>
                <li><i className="tji-check"></i> Dedicated account manager</li>
              </ul>
              <Link className="tj-primary-btn w-100 justify-content-center mt-auto" href="/contact">
                <span className="btn-text"><span>Get Started</span></span>
                <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
              </Link>
            </div>

            <div className="sa-price-card h-100 d-flex flex-column">
              <div className="sa-price-tier">Enterprise</div>
              <div className="sa-price-val" style={{ fontSize: '28px', paddingTop: '6px' }}>Custom</div>
              <div className="sa-price-unit">Full engineering pod</div>
              <ul className="sa-price-list flex-grow-1">
                <li><i className="tji-check"></i> 10+ engineers</li>
                <li><i className="tji-check"></i> Data Controller advisory</li>
                <li><i className="tji-check"></i> SLA guaranteed</li>
                <li><i className="tji-check"></i> Dedicated security audits</li>
                <li><i className="tji-check"></i> White-label option</li>
              </ul>
              <Link className="tj-primary-btn w-100 justify-content-center mt-auto" href="/contact">
                <span className="btn-text"><span>Let&apos;s Talk</span></span>
                <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
              </Link>
            </div>
          </MobileCardSlider>
        </div>
      </section>

      {/* ══════════════════════════════════
           SECTION 9: FAQ
      ══════════════════════════════════ */}
      <section className="section-gap section-gap-x">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <span className="sub-title wow fadeInUp" data-wow-delay=".2s"><i className="tji-box"></i>FAQ</span>
              <h2 className="sec-title text-anim">Common Questions, <span>Honest Answers.</span></h2>
            </div>
          </div>
          <div className="row justify-content-center">
            <div className="col-lg-8 wow fadeInUp" data-wow-delay=".3s">
              {[
                { q: "What is a Data Controller and does CODEONE-X act as one?", a: "A Data Controller decides why and how personal data is processed. A Data Processor acts on the controller's instructions. CODEONE-X typically operates as your Data Processor, building systems to your specification under a signed Data Processing Agreement — you remain the Data Controller and retain full ownership and decision-making authority over the data." },
                { q: "Can CODEONE-X build GDPR-compliant systems for international clients?", a: "Yes. We design data pipelines and applications around data minimisation, encryption at rest and in transit, role-based access, audit logging, and regional data residency to support GDPR, CCPA, and Sri Lanka's Personal Data Protection Act." },
                { q: "What hosting and infrastructure does CODEONE-X use?", a: "We deploy on DigitalOcean VPS infrastructure, managed through cPanel/WHM for straightforward server administration, SSL, backups and email — paired with Nginx and Git-based deployment pipelines for our PHP, React, Next.js and Node.js applications." },
                { q: "Do you work with companies based in Sri Lanka as well as overseas?", a: "Absolutely. We're headquartered in Colombo and work with local Sri Lankan businesses as well as clients across the US, UK, Australia, Canada and Germany — all built and supported from the same Colombo engineering team." },
                { q: "How is data processed and stored to keep it secure?", a: "All data is encrypted in transit and at rest, access is role-based and logged, and processing pipelines are built with clear retention and deletion rules from the outset — not added after launch." },
                { q: "What if I already have an existing system that needs rebuilding?", a: "We regularly modernise legacy systems — migrating them to the cloud, restructuring the data layer, and introducing proper data governance without disrupting your live operations." }
              ].map((faq, idx) => (
                <div
                  key={idx}
                  className={`sa-faq-item ${openFaq === idx ? 'open' : ''}`}
                  onClick={() => toggleFaq(idx)}
                >
                  <div className="sa-faq-q">
                    {faq.q}
                    <span className="faq-toggle">+</span>
                  </div>
                  <div className="sa-faq-a">{faq.a}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════
           SECTION 10: CXO QUOTE
      ══════════════════════════════════ */}
      <section className="cxo-quote section-gap-x">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-10">
              <div className="cxo-quote-inner">
                <ExpandableText
                  maxChars={220}
                  className="cxo-quote-text-justify"
                  style={{ textAlign: 'justify' }}
                  text='"At CodeOne-X, software is never just code — it’s the data behind it that determines whether a system is trustworthy. Every project we build in Colombo is engineered around clear data ownership, secure processing, and a proven stack of PHP, React, Next.js and Node.js on MySQL, hosted reliably on DigitalOcean VPS with cPanel. Our team’s technical depth, combined with strong English proficiency, means our clients in Sri Lanka and abroad get the same level of rigour, wherever they are."'
                />
                <div className="cxo-quote-author">
                  <div className="name">Madhushan Raigamage</div>
                  <div className="role">CXO, CodeOne-X</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════
           SECTION 11: FINAL CTA
      ══════════════════════════════════ */}
      <section className="section-gap section-gap-x">
        <div className="container">
          <div className="row">
            <div className="col-12 wow fadeInUp" data-wow-delay=".2s">
              <div className="sa-cta-box">
                <span className="sub-title" style={{ display: 'inline-flex', marginBottom: '16px' }}><i className="tji-box"></i>Get Started Today</span>
                <h2>Ready to Build Reliable <span>Software?</span></h2>
                <p>Talk to our Colombo-based engineering team — get a free architecture &amp; data review within 24 hours.</p>
                <div className="sa-cta-form">
                  <input className="sa-cta-input" type="email" placeholder="Your work email address" />
                  <Link className="tj-primary-btn" href="/contact">
                    <span className="btn-text"><span>Book a Call →</span></span>
                  </Link>
                </div>
                <p className="sa-cta-note">🔒 No spam · No credit card required · NDA available on request</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
