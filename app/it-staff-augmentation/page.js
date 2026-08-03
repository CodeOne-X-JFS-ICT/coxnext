'use client';
import './styles.css';
import Link from 'next/link';
import { useState } from 'react';
import MobileCardSlider from '@/components/MobileCardSlider';
import ExpandableText from '@/components/ExpandableText';

export default function ITStaffAugmentation() {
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
                <span>IT Staff Augmentation</span>
              </div>

              <div className="sa-hero-badge wow fadeInUp" data-wow-delay=".3s">
                <i className="fa-solid fa-shield-check"></i>
                ISO/IEC 27001:2022 Certified &nbsp;·&nbsp; Sri Lanka&apos;s #1 Augmentation Partner
              </div>

              <h1 className="text-anim wow fadeInUp" data-wow-delay=".4s">
                IT Staff Augmentation<br />
                <span>That Scales in 48 Hours.</span>
              </h1>

              <p className="hero-sub wow fadeInUp" style={{ textAlign: 'justify' }} data-wow-delay=".5s">
                CODEONE-X connects US, UK &amp; Australian startups and enterprises with pre-vetted Sri Lankan engineers — senior talent, English-fluent, at 60% less than onshore rates.
              </p>

              <div className="sa-hero-ctas wow fadeInUp" data-wow-delay=".6s">
                <Link className="tj-primary-btn" href="/contact">
                  <span className="btn-text"><span>Get 3 Profiles Free</span></span>
                  <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                </Link>
                <a className="tj-outline-btn" href="#how-it-works">
                  <i className="tji-play-circle"></i> See How It Works
                </a>
              </div>
            </div>

            <div className="col-lg-5 wow fadeInRight" data-wow-delay=".5s">
              {/* Stats panel (2x2 Grid on Mobile) */}
              <div className="sa-stats mt-4 mt-lg-0">
                <div className="sa-stat-item">
                  <div className="sa-stat-num odometer" data-count="48">48</div>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--tj-brand-orange)' }}>hrs</div>
                  <div className="sa-stat-label">Avg. Onboarding</div>
                </div>
                <div className="sa-stat-item">
                  <div className="sa-stat-num odometer" data-count="60">60</div>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--tj-brand-orange)' }}>%</div>
                  <div className="sa-stat-label">Cost Saving</div>
                </div>
                <div className="sa-stat-item">
                  <div className="sa-stat-num odometer" data-count="98">98</div>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--tj-brand-orange)' }}>%</div>
                  <div className="sa-stat-label">Client Retention</div>
                </div>
                <div className="sa-stat-item">
                  <div className="sa-stat-num odometer" data-count="50">50</div>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--tj-brand-orange)' }}>+</div>
                  <div className="sa-stat-label">Teams Scaled</div>
                </div>
              </div>
            </div>
          </div>

          {/* Trust Bar */}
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
              <h2 className="sec-title text-anim">Traditional Hiring is <span>Broken.</span></h2>
              <p style={{ fontSize: '15px', color: 'var(--tj-text-2)', maxWidth: '520px', margin: '12px auto 0' }}>Slow cycles, high costs, skill gaps. Here&apos;s why 50+ companies chose CODEONE-X instead.</p>
            </div>
          </div>

          <MobileCardSlider desktopColClass="col-lg-3 col-md-6">
            <div className="sa-pain-card h-100 d-flex flex-column">
              <div className="sa-pain-icon">⏳</div>
              <div className="sa-pain-title">88-Day Hiring Cycles</div>
              <ExpandableText
                maxChars={110}
                className="sa-pain-text"
                style={{ textAlign: 'justify' }}
                text="The average time to fill a senior dev role is 88 days. That's an entire quarter lost while competitors ship."
              />
              <div className="sa-pain-fix mt-auto"><i className="tji-arrow-right"></i> CODEONE-X delivers in 48 hours</div>
            </div>

            <div className="sa-pain-card h-100 d-flex flex-column">
              <div className="sa-pain-icon">💸</div>
              <div className="sa-pain-title">High Onshore Costs</div>
              <ExpandableText
                maxChars={110}
                className="sa-pain-text"
                style={{ textAlign: 'justify' }}
                text="US senior devs cost $120–$150/hr. Benefits and overhead add another 30% on top of that."
              />
              <div className="sa-pain-fix mt-auto"><i className="tji-arrow-right"></i> 60% cost reduction, same quality</div>
            </div>

            <div className="sa-pain-card h-100 d-flex flex-column">
              <div className="sa-pain-icon">🎯</div>
              <div className="sa-pain-title">Niche Skill Gaps</div>
              <ExpandableText
                maxChars={110}
                className="sa-pain-text"
                style={{ textAlign: 'justify' }}
                text="Need an AI/ML or DevOps engineer for 3 months? Traditional hiring can't flex like that."
              />
              <div className="sa-pain-fix mt-auto"><i className="tji-arrow-right"></i> Hire exactly what you need</div>
            </div>

            <div className="sa-pain-card h-100 d-flex flex-column">
              <div className="sa-pain-icon">🔄</div>
              <div className="sa-pain-title">Freelancer Unreliability</div>
              <ExpandableText
                maxChars={110}
                className="sa-pain-text"
                style={{ textAlign: 'justify' }}
                text="Freelancers from platforms disappear mid-project. No accountability, no continuity, no support."
              />
              <div className="sa-pain-fix mt-auto"><i className="tji-arrow-right"></i> Dedicated, vetted team members only</div>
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
              <h2 className="sec-title text-anim">Engineering Talent for <span>Every Layer.</span></h2>
              <p style={{ fontSize: '15px', color: 'var(--tj-text-2)', maxWidth: '520px', margin: '12px auto 0' }}>From individual contributors to full dedicated pods — we cover the full stack.</p>
            </div>
          </div>

          <MobileCardSlider desktopColClass="col-lg-4 col-md-6">
            <div className="sa-service-card h-100 d-flex flex-column">
              <div className="sa-svc-icon"><i className="tji-innovative"></i></div>
              <h4 className="sa-svc-title">Individual Developer Augmentation</h4>
              <ExpandableText
                maxChars={120}
                className="sa-svc-desc"
                style={{ textAlign: 'justify' }}
                text="Add one or more pre-vetted engineers to your existing team. Full-time, part-time, or project-based engagements with seamless Slack & Jira integration."
              />
              <div className="sa-role-tags mt-auto">
                <span className="sa-role-tag">React</span><span className="sa-role-tag">Node.js</span><span className="sa-role-tag">Python</span><span className="sa-role-tag">iOS</span><span className="sa-role-tag">Android</span>
              </div>
            </div>

            <div className="sa-service-card h-100 d-flex flex-column">
              <div className="sa-svc-icon"><i className="tji-team"></i></div>
              <h4 className="sa-svc-title">Dedicated Development Team</h4>
              <ExpandableText
                maxChars={120}
                className="sa-svc-desc"
                style={{ textAlign: 'justify' }}
                text="A complete, managed engineering pod — developers, QA, and a tech lead — working exclusively on your product with daily standups and sprint planning."
              />
              <div className="sa-role-tags mt-auto">
                <span className="sa-role-tag">Full-Stack</span><span className="sa-role-tag">QA</span><span className="sa-role-tag">Tech Lead</span><span className="sa-role-tag">DevOps</span>
              </div>
            </div>

            <div className="sa-service-card h-100 d-flex flex-column">
              <div className="sa-svc-icon"><i className="tji-growth"></i></div>
              <h4 className="sa-svc-title">AI &amp; Machine Learning Engineering</h4>
              <ExpandableText
                maxChars={120}
                className="sa-svc-desc"
                style={{ textAlign: 'justify' }}
                text="Specialized AI engineers for LLM integration, computer vision, data pipelines, and ML model deployment at production scale."
              />
              <div className="sa-role-tags mt-auto">
                <span className="sa-role-tag">LLM / RAG</span><span className="sa-role-tag">TensorFlow</span><span className="sa-role-tag">PyTorch</span><span className="sa-role-tag">MLOps</span>
              </div>
            </div>

            <div className="sa-service-card h-100 d-flex flex-column">
              <div className="sa-svc-icon"><i className="tji-worldwide"></i></div>
              <h4 className="sa-svc-title">DevOps &amp; Cloud Engineering</h4>
              <ExpandableText
                maxChars={120}
                className="sa-svc-desc"
                style={{ textAlign: 'justify' }}
                text="CI/CD pipelines, Kubernetes clusters, AWS/Azure/GCP infrastructure, and site reliability engineering for modern cloud-native products."
              />
              <div className="sa-role-tags mt-auto">
                <span className="sa-role-tag">AWS</span><span className="sa-role-tag">Kubernetes</span><span className="sa-role-tag">Terraform</span><span className="sa-role-tag">GCP</span>
              </div>
            </div>

            <div className="sa-service-card h-100 d-flex flex-column">
              <div className="sa-svc-icon"><i className="tji-plus"></i></div>
              <h4 className="sa-svc-title">UI/UX Design Augmentation</h4>
              <ExpandableText
                maxChars={120}
                className="sa-svc-desc"
                style={{ textAlign: 'justify' }}
                text="Product designers fluent in Figma, design systems, and user research — to complement your engineering team and ship pixel-perfect interfaces."
              />
              <div className="sa-role-tags mt-auto">
                <span className="sa-role-tag">Figma</span><span className="sa-role-tag">Design Systems</span><span className="sa-role-tag">UX Research</span>
              </div>
            </div>

            <div className="sa-service-card h-100 d-flex flex-column">
              <div className="sa-svc-icon"><i className="tji-complete"></i></div>
              <h4 className="sa-svc-title">QA &amp; Security Testing</h4>
              <ExpandableText
                maxChars={120}
                className="sa-svc-desc"
                style={{ textAlign: 'justify' }}
                text="Manual and automated QA engineers plus security auditors to ship with confidence. Selenium, Cypress, Playwright, and penetration testing."
              />
              <div className="sa-role-tags mt-auto">
                <span className="sa-role-tag">Selenium</span><span className="sa-role-tag">Cypress</span><span className="sa-role-tag">Pen Testing</span>
              </div>
            </div>
          </MobileCardSlider>
        </div>
      </section>

      {/* ══════════════════════════════════
           SECTION 4: HOW IT WORKS
      ══════════════════════════════════ */}
      <section id="how-it-works" className="h10-process section-gap section-gap-x tj-sticky-panel-3-container">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <span className="sub-title wow fadeInUp" data-wow-delay=".2s"><i className="tji-box"></i>Our Process</span>
              <h2 className="sec-title text-anim">From Brief to Billable <span>in 5 Days.</span></h2>
              <p style={{ fontSize: '15px', color: 'var(--tj-text-2)', maxWidth: '500px', margin: '12px auto 0' }}>No lengthy procurement. No 3-month waits. A repeatable process built for speed.</p>
            </div>
          </div>

          <MobileCardSlider desktopColClass="col">
            <div className="sa-step h-100">
              <div className="sa-step-num">01</div>
              <div className="sa-step-time">Day 1</div>
              <div className="sa-step-title">Discovery Call</div>
              <div className="sa-step-desc">Tell us your stack, team size, and hiring need. 30 mins.</div>
            </div>

            <div className="sa-step h-100">
              <div className="sa-step-num">02</div>
              <div className="sa-step-time">Day 2</div>
              <div className="sa-step-title">Talent Matching</div>
              <div className="sa-step-desc">We shortlist 3 pre-vetted candidates from our talent pool.</div>
            </div>

            <div className="sa-step h-100">
              <div className="sa-step-num">03</div>
              <div className="sa-step-time">Day 3</div>
              <div className="sa-step-title">You Interview</div>
              <div className="sa-step-desc">Meet candidates. Technical interview, culture-fit check.</div>
            </div>

            <div className="sa-step h-100">
              <div className="sa-step-num">04</div>
              <div className="sa-step-time">Day 4</div>
              <div className="sa-step-title">Contract &amp; NDA</div>
              <div className="sa-step-desc">Simple agreement, IP protection, flexible terms. No lock-in.</div>
            </div>

            <div className="sa-step h-100">
              <div className="sa-step-num">05</div>
              <div className="sa-step-time">Day 5</div>
              <div className="sa-step-title">Developer Onboards</div>
              <div className="sa-step-desc">Your engineer joins Slack, Jira &amp; standups. Day-1 ready.</div>
            </div>
          </MobileCardSlider>
        </div>
      </section>

      {/* ══════════════════════════════════
           SECTION 5: TECH STACK
      ══════════════════════════════════ */}
      <section className="section-gap section-gap-x" style={{ background: 'rgba(255,255,255,.02)' }}>
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <span className="sub-title wow fadeInUp" data-wow-delay=".2s"><i className="tji-box"></i>Technologies</span>
              <h2 className="sec-title text-anim">Whatever Your Stack, <span>We&apos;ve Got You.</span></h2>
            </div>
          </div>
          <div className="row">
            <div className="col-12 wow fadeInUp" data-wow-delay=".3s">
              <div className="sa-tech-grid">
                <span className="sa-tech-pill featured">⚛ React</span>
                <span className="sa-tech-pill featured">🟢 Node.js</span>
                <span className="sa-tech-pill featured">🐍 Python</span>
                <span className="sa-tech-pill featured">🤖 AI / LLM</span>
                <span className="sa-tech-pill">Vue.js</span>
                <span className="sa-tech-pill">Angular</span>
                <span className="sa-tech-pill">Next.js</span>
                <span className="sa-tech-pill">Laravel / PHP</span>
                <span className="sa-tech-pill">Django</span>
                <span className="sa-tech-pill">FastAPI</span>
                <span className="sa-tech-pill">AWS</span>
                <span className="sa-tech-pill">Google Cloud</span>
                <span className="sa-tech-pill">Azure</span>
                <span className="sa-tech-pill">Kubernetes</span>
                <span className="sa-tech-pill">Terraform</span>
                <span className="sa-tech-pill">PostgreSQL</span>
                <span className="sa-tech-pill">MongoDB</span>
                <span className="sa-tech-pill">Redis</span>
                <span className="sa-tech-pill">Flutter</span>
                <span className="sa-tech-pill">React Native</span>
                <span className="sa-tech-pill">Swift / iOS</span>
                <span className="sa-tech-pill">Kotlin / Android</span>
                <span className="sa-tech-pill">TensorFlow</span>
                <span className="sa-tech-pill">PyTorch</span>
                <span className="sa-tech-pill">Figma</span>
                <span className="sa-tech-pill">Selenium</span>
                <span className="sa-tech-pill">Cypress</span>
                <span className="sa-tech-pill">Docker</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════
           SECTION 6: VS COMPARISON TABLE
      ══════════════════════════════════ */}
      <section className="section-gap section-gap-x">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <span className="sub-title wow fadeInUp" data-wow-delay=".2s"><i className="tji-box"></i>Why CODEONE-X</span>
              <h2 className="sec-title text-anim">Not All Augmentation <span>Is Equal.</span></h2>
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
                      <th>Upwork / Freelancers</th>
                      <th>Local Hiring</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td>Time to hire</td><td className="yes">48 hours</td><td>Days to weeks</td><td>60–88 days</td></tr>
                    <tr><td>Pre-vetted talent</td><td className="yes">Yes — technical + soft skills</td><td>Self-reported only</td><td>Depends on recruiter</td></tr>
                    <tr><td>Cost vs US rates</td><td className="yes">60% saving</td><td>Varies widely</td><td>Full onshore cost</td></tr>
                    <tr><td>NDA &amp; IP protection</td><td className="yes">Always included</td><td>Optional</td><td>Standard</td></tr>
                    <tr><td>Dedicated account manager</td><td className="yes">Yes</td><td>No</td><td>N/A</td></tr>
                    <tr><td>Replacement guarantee</td><td className="yes">14-day risk-free trial</td><td>No</td><td>No</td></tr>
                    <tr><td>ISO 27001 certified</td><td className="yes">Yes</td><td>No</td><td>No</td></tr>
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
      <section className="section-gap section-gap-x" style={{ background: 'rgba(255,255,255,.02)' }}>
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
                text='"We needed 2 senior React devs in 2 weeks. CODEONE-X delivered in 4 days. They’ve been with us 8 months — couldn’t imagine the team without them."'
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
                text='"Quality surprised me. Honest communication, clean code, and they genuinely care about the product. Not just bodies filling seats."'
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
                text='"40% cost saving vs hiring locally in Sydney. The time zone overlap with Sri Lanka works better than I expected. Highly recommend CODEONE-X."'
              />
              <div className="sa-testi-author mt-auto">
                <div className="sa-avatar">TP</div>
                <div>
                  <div className="sa-author-name">Tom Parker</div>
                  <div className="sa-author-role">Founder, DevScale — Sydney</div>
                </div>
                <div className="sa-author-flag">🇦🇺</div>
              </div>
            </div>
          </MobileCardSlider>
        </div>
      </section>

      {/* ══════════════════════════════════
           SECTION 8: PRICING
      ══════════════════════════════════ */}
      <section className="section-gap section-gap-x">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <span className="sub-title wow fadeInUp" data-wow-delay=".2s"><i className="tji-box"></i>Transparent Pricing</span>
              <h2 className="sec-title text-anim">No Hidden Fees. <span>No Surprises.</span></h2>
              <p style={{ fontSize: '15px', color: 'var(--tj-text-2)', maxWidth: '460px', margin: '12px auto 0' }}>Simple pricing that scales with your team. Cancel or adjust any time.</p>
            </div>
          </div>

          <MobileCardSlider desktopColClass="col-lg-4 col-md-6">
            <div className="sa-price-card h-100 d-flex flex-column">
              <div className="sa-price-tier">Starter</div>
              <div className="sa-price-val">$25</div>
              <div className="sa-price-unit">/ hr · 1 developer</div>
              <ul className="sa-price-list flex-grow-1">
                <li><i className="tji-check"></i> 1 pre-vetted developer</li>
                <li><i className="tji-check"></i> Weekly progress reports</li>
                <li><i className="tji-check"></i> Slack &amp; Jira integration</li>
                <li><i className="tji-check"></i> 14-day trial period</li>
                <li><i className="tji-check"></i> NDA included</li>
              </ul>
              <Link className="tj-primary-btn w-100 justify-content-center mt-auto" href="/contact">
                <span className="btn-text"><span>Get Started</span></span>
                <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
              </Link>
            </div>

            <div className="sa-price-card featured h-100 d-flex flex-column">
              <div className="sa-popular-tag">MOST POPULAR</div>
              <div className="sa-price-tier">Growth</div>
              <div className="sa-price-val">$20</div>
              <div className="sa-price-unit">/ hr · 3–5 developers</div>
              <ul className="sa-price-list flex-grow-1">
                <li><i className="tji-check"></i> 3–5 dedicated developers</li>
                <li><i className="tji-check"></i> Dedicated tech lead included</li>
                <li><i className="tji-check"></i> Daily standups</li>
                <li><i className="tji-check"></i> Priority talent matching</li>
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
              <div className="sa-price-unit">Full dedicated team</div>
              <ul className="sa-price-list flex-grow-1">
                <li><i className="tji-check"></i> 10+ engineers</li>
                <li><i className="tji-check"></i> Full engineering pod</li>
                <li><i className="tji-check"></i> SLA guaranteed</li>
                <li><i className="tji-check"></i> On-site visits available</li>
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
      <section className="section-gap section-gap-x" style={{ background: 'rgba(255,255,255,.02)' }}>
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
                { q: "How quickly can CODEONE-X provide a developer?", a: "We typically match and onboard within 48–72 hours. For specialized roles (AI/ML, niche frameworks), allow 5–7 business days to find the best fit from our global talent network." },
                { q: "What time zone do your developers work in?", a: "Sri Lanka is GMT+5:30. Our developers are flexible — many work US East Coast overlap hours (9am–1pm EST = 7:30pm–11:30pm SL). We discuss and agree a schedule upfront to fit your team." },
                { q: "Is my IP and code protected?", a: "Yes. Every engagement includes a signed NDA and IP assignment agreement from day one. All code written belongs entirely to you. CODEONE-X is also ISO/IEC 27001:2022 certified for information security." },
                { q: "What if the developer isn't a good fit?", a: "We offer a 14-day risk-free trial. If you're not satisfied for any reason, we replace the developer at no additional cost — no questions asked." },
                { q: "How is CODEONE-X different from Upwork or Toptal?", a: "We're not a marketplace — we're a managed augmentation partner. We handle vetting, onboarding, HR, payroll, and performance management. You get a dedicated team member fully integrated into your workflow, not a random freelancer from a platform." },
                { q: "What countries do you serve?", a: "We primarily serve clients in the United States, United Kingdom, Australia, Canada, and Germany. Our team operates across multiple time zones to ensure seamless collaboration regardless of your location." }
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
                  text='"At CodeOne-X, we broaden our recruitment scope to include countries like Nepal, the Philippines, and Jamaica, tapping into a diverse talent pool for a truly global perspective. Our team have extensive expertise in all of the leading platforms, frameworks, and programming languages. We are proud of our team’s English proficiency, ensuring seamless communication with clients. Operating in different time zones, we effortlessly align with client schedules — with fast hiring, top talent, significant cost advantages, and comprehensive onboarding support."'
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
                <h2>Ready to Scale Your <span>Dev Team?</span></h2>
                <p>Get 3 matched developer profiles — free, no commitment, within 24 hours.</p>
                <div className="sa-cta-form">
                  <input className="sa-cta-input" type="email" placeholder="Your work email address" />
                  <Link className="tj-primary-btn" href="/contact">
                    <span className="btn-text"><span>Get Profiles →</span></span>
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
