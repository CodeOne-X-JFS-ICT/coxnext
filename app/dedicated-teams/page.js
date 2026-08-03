'use client';

import './styles.css';
import Link from 'next/link';
import { useState } from 'react';
import MobileCardSlider from '@/components/MobileCardSlider';
import ExpandableText from '@/components/ExpandableText';

export default function DedicatedTeams() {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <main className="site-main" id="primary">
      {/* SECTION 1: HERO / PAGE BANNER */}
      <section className="dt-page-banner section-gap-x">
        <div className="banner-bg" style={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0 }}>
          <video autoPlay muted loop playsInline style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.12 }}>
            <source src="/assets/video/ai4.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="row align-items-center">
            <div className="col-lg-7">
              <div className="dt-breadcrumb wow fadeInUp" data-wow-delay=".2s">
                <Link href="/">Home</Link>
                <i className="tji-arrow-right" style={{ fontSize: '10px' }}></i>
                <Link href="/service">Services</Link>
                <i className="tji-arrow-right" style={{ fontSize: '10px' }}></i>
                <span>Employer of Record</span>
              </div>

              <div className="dt-hero-badge wow fadeInUp" data-wow-delay=".3s">
                <i className="fa-solid fa-shield-check"></i>
                ISO/IEC 27001:2022 Certified &nbsp;·&nbsp; Your Team. Your Vision. Exclusively.
              </div>

              <h1 className="dt-hero-h1 text-anim wow fadeInUp" data-wow-delay=".4s">
                Your Own Engineering Pod.<br />
                <span>Fully Managed. Exclusively Yours.</span>
              </h1>

              <p className="dt-hero-sub wow fadeInUp" style={{ textAlign: 'justify' }} data-wow-delay=".5s">
                CODEONE-X builds and manages complete, dedicated development teams that work exclusively on your product — developers, QA, and a tech lead — seamlessly integrated into your workflow.
              </p>

              <div className="dt-hero-ctas wow fadeInUp" data-wow-delay=".6s">
                <Link className="tj-primary-btn" href="/contact">
                  <span className="btn-text"><span>Build My Team</span></span>
                  <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                </Link>
                <a className="tj-outline-btn" href="#how-it-works">
                  <i className="tji-play-circle"></i> How It Works
                </a>
              </div>
            </div>

            <div className="col-lg-5 wow fadeInRight" data-wow-delay=".5s">
              {/* Stats panel (2x2 Grid on Mobile) */}
              <div className="dt-stats mt-4 mt-lg-0">
                <div className="dt-stat-item">
                  <div className="dt-stat-num odometer" data-count="7">7</div>
                  <div className="dt-stat-unit">days</div>
                  <div className="dt-stat-label">Team Ready In</div>
                </div>
                <div className="dt-stat-item">
                  <div className="dt-stat-num odometer" data-count="100">100</div>
                  <div className="dt-stat-unit">%</div>
                  <div className="dt-stat-label">Exclusive Focus</div>
                </div>
                <div className="dt-stat-item">
                  <div className="dt-stat-num odometer" data-count="95">95</div>
                  <div className="dt-stat-unit">%</div>
                  <div className="dt-stat-label">Retention Rate</div>
                </div>
                <div className="dt-stat-item">
                  <div className="dt-stat-num odometer" data-count="40">40</div>
                  <div className="dt-stat-unit">%</div>
                  <div className="dt-stat-label">Cost Saving</div>
                </div>
              </div>
            </div>
          </div>

          {/* Trust Bar (Centered on Mobile) */}
          <div className="row mt-5 wow fadeInUp" data-wow-delay=".7s">
            <div className="col-12">
              <div className="dt-trust-bar">
                <div className="dt-trust-label">Teams built for</div>
                <div className="dt-trust-logos">
                  <div className="dt-logo-pill">SaaS Startups 🇺🇸</div>
                  <div className="dt-logo-pill">Fintech Firms 🇬🇧</div>
                  <div className="dt-logo-pill">E-commerce 🇦🇺</div>
                  <div className="dt-logo-pill">Education MNCs 🌏</div>
                </div>
                <div className="dt-trust-badges">
                  <div className="dt-badge"><i className="fa-solid fa-star"></i> Clutch 4.9</div>
                  <div className="dt-badge"><i className="fa-solid fa-users"></i> 50+ Teams Built</div>
                  <div className="dt-badge"><i className="fa-solid fa-shield-check"></i> ISO 27001</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: WHAT IS A DEDICATED TEAM */}
      <section className="section-gap section-gap-x">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 wow fadeInLeft" data-wow-delay=".2s">
              <span className="sub-title"><i className="tji-box"></i>What It Means</span>
              <h2 className="sec-title text-anim">Not Freelancers. Not a Vendor.<br /><span>Your Team.</span></h2>
              <p style={{ fontSize: '14px', color: 'var(--tj-text-2)', lineHeight: 1.8, margin: '16px 0 24px', textAlign: 'justify' }}>A dedicated team from CODEONE-X is an exclusive engineering pod assigned solely to your business. They attend your standups, work in your tools, follow your processes, and are accountable to your goals — just like an in-house team, without the overhead.</p>
              <p style={{ fontSize: '14px', color: 'var(--tj-text-2)', lineHeight: 1.8, margin: '0 0 32px', textAlign: 'justify' }}>This is similar to subcontracting your product engineering to CODEONE-X — but we maintain a bench of talent to ensure we always deliver on the commitments we make to you.</p>
              <Link className="tj-primary-btn" href="/contact">
                <span className="btn-text"><span>Talk to Us</span></span>
                <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
              </Link>
            </div>
            <div className="col-lg-6 mt-4 mt-lg-0 wow fadeInRight" data-wow-delay=".3s">
              <div style={{ background: 'var(--tj-color-theme-bg)', border: '1px solid var(--tj-color-border-1)', borderRadius: '12px', padding: '28px' }}>
                <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--tj-brand-orange)', letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '16px' }}>Typical Dedicated Pod Structure</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', background: 'rgba(245,161,40,.06)', border: '1px solid rgba(245,161,40,.2)', borderRadius: '8px' }}>
                    <i className="tji-growth" style={{ color: 'var(--tj-brand-orange)', fontSize: '18px' }}></i>
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: 700 }}>Tech Lead</div>
                      <div style={{ fontSize: '11px', color: 'var(--tj-text-2)' }}>Architecture decisions · Sprint planning · Client sync</div>
                    </div>
                    <div style={{ marginLeft: 'auto', fontSize: '10px', color: 'var(--tj-brand-orange)', fontWeight: 700, border: '1px solid rgba(245,161,40,.3)', padding: '2px 8px', borderRadius: '4px' }}>×1</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', background: 'var(--tj-color-theme-bg)', border: '1px solid var(--tj-color-border-1)', borderRadius: '8px' }}>
                    <i className="tji-innovative" style={{ color: 'var(--tj-brand-orange)', fontSize: '18px' }}></i>
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: 700 }}>Senior / Mid Developers</div>
                      <div style={{ fontSize: '11px', color: 'var(--tj-text-2)' }}>Feature development · Code reviews · Mentoring</div>
                    </div>
                    <div style={{ marginLeft: 'auto', fontSize: '10px', color: 'var(--tj-brand-orange)', fontWeight: 700, border: '1px solid rgba(245,161,40,.3)', padding: '2px 8px', borderRadius: '4px' }}>×2–6</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', background: 'var(--tj-color-theme-bg)', border: '1px solid var(--tj-color-border-1)', borderRadius: '8px' }}>
                    <i className="tji-complete" style={{ color: 'var(--tj-brand-orange)', fontSize: '18px' }}></i>
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: 700 }}>QA Engineer</div>
                      <div style={{ fontSize: '11px', color: 'var(--tj-text-2)' }}>Test automation · Manual testing · Bug reporting</div>
                    </div>
                    <div style={{ marginLeft: 'auto', fontSize: '10px', color: 'var(--tj-brand-orange)', fontWeight: 700, border: '1px solid rgba(245,161,40,.3)', padding: '2px 8px', borderRadius: '4px' }}>×1</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', background: 'var(--tj-color-theme-bg)', border: '1px solid var(--tj-color-border-1)', borderRadius: '8px' }}>
                    <i className="tji-worldwide" style={{ color: 'var(--tj-brand-orange)', fontSize: '18px' }}></i>
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: 700 }}>DevOps / Cloud (optional)</div>
                      <div style={{ fontSize: '11px', color: 'var(--tj-text-2)' }}>CI/CD · Infrastructure · Deployment pipelines</div>
                    </div>
                    <div style={{ marginLeft: 'auto', fontSize: '10px', color: 'var(--tj-brand-orange)', fontWeight: 700, border: '1px solid rgba(245,161,40,.3)', padding: '2px 8px', borderRadius: '4px' }}>×1</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', background: 'var(--tj-color-theme-bg)', border: '1px solid var(--tj-color-border-1)', borderRadius: '8px' }}>
                    <i className="tji-plus" style={{ color: 'var(--tj-brand-orange)', fontSize: '18px' }}></i>
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: 700 }}>UI/UX Designer (optional)</div>
                      <div style={{ fontSize: '11px', color: 'var(--tj-text-2)' }}>Figma design · Prototyping · Design system</div>
                    </div>
                    <div style={{ marginLeft: 'auto', fontSize: '10px', color: 'var(--tj-brand-orange)', fontWeight: 700, border: '1px solid rgba(245,161,40,.3)', padding: '2px 8px', borderRadius: '4px' }}>×1</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: WHO IS IT FOR */}
      <section className="section-gap section-gap-x" style={{ background: 'rgba(255,255,255,.02)' }}>
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <span className="sub-title wow fadeInUp" data-wow-delay=".2s"><i className="tji-box"></i>Perfect For</span>
              <h2 className="sec-title text-anim">Is a Dedicated Team <span>Right for You?</span></h2>
              <p style={{ fontSize: '15px', color: 'var(--tj-text-2)', maxWidth: '520px', margin: '12px auto 0' }}>A dedicated team works best when you need long-term, focused execution — not just extra hands.</p>
            </div>
          </div>

          <MobileCardSlider desktopColClass="col-lg-4 col-md-6">
            <div className="dt-for-card h-100">
              <div className="dt-for-icon">🚀</div>
              <div>
                <div className="dt-for-title">Startups Scaling Fast</div>
                <ExpandableText
                  maxChars={110}
                  className="dt-for-text"
                  style={{ textAlign: 'justify' }}
                  text="You've found product-market fit and need to ship features rapidly without the overhead of hiring in-house."
                />
              </div>
            </div>

            <div className="dt-for-card h-100">
              <div className="dt-for-icon">🏢</div>
              <div>
                <div className="dt-for-title">Enterprises with Overflow</div>
                <ExpandableText
                  maxChars={110}
                  className="dt-for-text"
                  style={{ textAlign: 'justify' }}
                  text="Your internal team is stretched. You need a dedicated external pod to take on a full module or product line."
                />
              </div>
            </div>

            <div className="dt-for-card h-100">
              <div className="dt-for-icon">🔁</div>
              <div>
                <div className="dt-for-title">Long-Term Projects (6+ months)</div>
                <ExpandableText
                  maxChars={110}
                  className="dt-for-text"
                  style={{ textAlign: 'justify' }}
                  text="You have ongoing development needs that require deep product context, consistency, and institutional knowledge."
                />
              </div>
            </div>

            <div className="dt-for-card h-100">
              <div className="dt-for-icon">💡</div>
              <div>
                <div className="dt-for-title">CTOs Without Local Talent</div>
                <ExpandableText
                  maxChars={110}
                  className="dt-for-text"
                  style={{ textAlign: 'justify' }}
                  text="You need senior engineers in niche technologies (AI/ML, DevOps, mobile) that are hard to source locally."
                />
              </div>
            </div>

            <div className="dt-for-card h-100">
              <div className="dt-for-icon">📊</div>
              <div>
                <div className="dt-for-title">SaaS Product Companies</div>
                <ExpandableText
                  maxChars={110}
                  className="dt-for-text"
                  style={{ textAlign: 'justify' }}
                  text="You build software as your core business and need a reliable, always-on engineering capability at scale."
                />
              </div>
            </div>

            <div className="dt-for-card h-100">
              <div className="dt-for-icon">🌏</div>
              <div>
                <div className="dt-for-title">Companies Going Global</div>
                <ExpandableText
                  maxChars={110}
                  className="dt-for-text"
                  style={{ textAlign: 'justify' }}
                  text="You're expanding into new markets and need an engineering team that can work across time zones seamlessly."
                />
              </div>
            </div>
          </MobileCardSlider>
        </div>
      </section>

      {/* SECTION 4: TEAM PODS */}
      <section className="section-gap section-gap-x">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <span className="sub-title wow fadeInUp" data-wow-delay=".2s"><i className="tji-box"></i>Team Packages</span>
              <h2 className="sec-title text-anim">Choose Your <span>Engineering Pod.</span></h2>
              <p style={{ fontSize: '15px', color: 'var(--tj-text-2)', maxWidth: '500px', margin: '12px auto 0' }}>All pods are fully managed by CODEONE-X. Scale up or down as your needs evolve.</p>
            </div>
          </div>

          <MobileCardSlider desktopColClass="col-lg-4 col-md-6">
            {/* Starter Pod */}
            <div className="dt-pod-card h-100 d-flex flex-column">
              <div className="dt-pod-icon"><i className="tji-innovative"></i></div>
              <div className="dt-pod-name">Starter Pod</div>
              <div className="dt-pod-size">3 Members · MVP &amp; Early Stage</div>
              <p className="dt-pod-desc">Perfect for startups building an MVP or validating a new product. A lean, focused team that moves fast.</p>
              <div className="dt-pod-members flex-grow-1">
                <div className="dt-pod-member">
                  <i className="tji-growth dt-pod-member-icon"></i>
                  <span className="dt-pod-member-name">Tech Lead</span>
                  <span className="dt-pod-member-role">×1</span>
                </div>
                <div className="dt-pod-member">
                  <i className="tji-innovative dt-pod-member-icon"></i>
                  <span className="dt-pod-member-name">Full-Stack Developer</span>
                  <span className="dt-pod-member-role">×1</span>
                </div>
                <div className="dt-pod-member">
                  <i className="tji-complete dt-pod-member-icon"></i>
                  <span className="dt-pod-member-name">QA Engineer</span>
                  <span className="dt-pod-member-role">×1</span>
                </div>
              </div>
              <Link className="tj-primary-btn w-100 justify-content-center mt-auto" href="/contact">
                <span className="btn-text"><span>Get This Pod</span></span>
                <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
              </Link>
            </div>

            {/* Growth Pod */}
            <div className="dt-pod-card featured h-100 d-flex flex-column">
              <div className="dt-pod-popular">MOST POPULAR</div>
              <div className="dt-pod-icon"><i className="tji-team"></i></div>
              <div className="dt-pod-name">Growth Pod</div>
              <div className="dt-pod-size">5–6 Members · Scaling Products</div>
              <p className="dt-pod-desc">For companies scaling an existing product. A complete team with frontend, backend, DevOps, and QA coverage.</p>
              <div className="dt-pod-members flex-grow-1">
                <div className="dt-pod-member">
                  <i className="tji-growth dt-pod-member-icon"></i>
                  <span className="dt-pod-member-name">Tech Lead</span>
                  <span className="dt-pod-member-role">×1</span>
                </div>
                <div className="dt-pod-member">
                  <i className="tji-innovative dt-pod-member-icon"></i>
                  <span className="dt-pod-member-name">Senior Developers</span>
                  <span className="dt-pod-member-role">×2</span>
                </div>
                <div className="dt-pod-member">
                  <i className="tji-innovative dt-pod-member-icon"></i>
                  <span className="dt-pod-member-name">Mid Developer</span>
                  <span className="dt-pod-member-role">×1</span>
                </div>
                <div className="dt-pod-member">
                  <i className="tji-worldwide dt-pod-member-icon"></i>
                  <span className="dt-pod-member-name">DevOps Engineer</span>
                  <span className="dt-pod-member-role">×1</span>
                </div>
                <div className="dt-pod-member">
                  <i className="tji-complete dt-pod-member-icon"></i>
                  <span className="dt-pod-member-name">QA Engineer</span>
                  <span className="dt-pod-member-role">×1</span>
                </div>
              </div>
              <Link className="tj-primary-btn w-100 justify-content-center mt-auto" href="/contact">
                <span className="btn-text"><span>Get This Pod</span></span>
                <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
              </Link>
            </div>

            {/* Enterprise Pod */}
            <div className="dt-pod-card h-100 d-flex flex-column">
              <div className="dt-pod-icon"><i className="tji-plus"></i></div>
              <div className="dt-pod-name">Enterprise Pod</div>
              <div className="dt-pod-size">8–15 Members · Full Product Engineering</div>
              <p className="dt-pod-desc">A full engineering department. Multiple squads, a dedicated PM, designers, and everything needed to run a product at scale.</p>
              <div className="dt-pod-members flex-grow-1">
                <div className="dt-pod-member">
                  <i className="tji-growth dt-pod-member-icon"></i>
                  <span className="dt-pod-member-name">Engineering Manager</span>
                  <span className="dt-pod-member-role">×1</span>
                </div>
                <div className="dt-pod-member">
                  <i className="tji-innovative dt-pod-member-icon"></i>
                  <span className="dt-pod-member-name">Developers (Sr + Mid)</span>
                  <span className="dt-pod-member-role">×6–10</span>
                </div>
                <div className="dt-pod-member">
                  <i className="tji-plus dt-pod-member-icon"></i>
                  <span className="dt-pod-member-name">UI/UX Designer</span>
                  <span className="dt-pod-member-role">×1</span>
                </div>
                <div className="dt-pod-member">
                  <i className="tji-worldwide dt-pod-member-icon"></i>
                  <span className="dt-pod-member-name">DevOps + QA</span>
                  <span className="dt-pod-member-role">×2</span>
                </div>
              </div>
              <Link className="tj-primary-btn w-100 justify-content-center mt-auto" href="/contact">
                <span className="btn-text"><span>Let&apos;s Talk</span></span>
                <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
              </Link>
            </div>
          </MobileCardSlider>
        </div>
      </section>

      {/* SECTION 5: KEY BENEFITS */}
      <section className="section-gap section-gap-x" style={{ background: 'rgba(255,255,255,.02)' }}>
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <span className="sub-title wow fadeInUp" data-wow-delay=".2s"><i className="tji-box"></i>Benefits</span>
              <h2 className="sec-title text-anim">Why a Dedicated Team <span>Changes Everything.</span></h2>
            </div>
          </div>

          <MobileCardSlider desktopColClass="col-lg-4 col-md-6">
            <div className="dt-benefit-card h-100 d-flex flex-column">
              <div className="dt-benefit-icon"><i className="tji-growth"></i></div>
              <h4 className="dt-benefit-title">100% Exclusive Focus</h4>
              <ExpandableText
                maxChars={120}
                className="dt-benefit-text"
                style={{ textAlign: 'justify' }}
                text="Your team works on your product only — no context switching between multiple clients. Every hour billed is an hour of pure output on your goals."
              />
            </div>

            <div className="dt-benefit-card h-100 d-flex flex-column">
              <div className="dt-benefit-icon"><i className="tji-worldwide"></i></div>
              <h4 className="dt-benefit-title">Deep Product Context</h4>
              <ExpandableText
                maxChars={120}
                className="dt-benefit-text"
                style={{ textAlign: 'justify' }}
                text="Long-term team members accumulate institutional knowledge about your codebase, architecture, and business logic — just like in-house engineers."
              />
            </div>

            <div className="dt-benefit-card h-100 d-flex flex-column">
              <div className="dt-benefit-icon"><i className="tji-innovative"></i></div>
              <h4 className="dt-benefit-title">Fully Managed by CODEONE-X</h4>
              <ExpandableText
                maxChars={120}
                className="dt-benefit-text"
                style={{ textAlign: 'justify' }}
                text="We handle HR, payroll, performance management, and bench replacement — so you never deal with team overhead. You just lead the product."
              />
            </div>

            <div className="dt-benefit-card h-100 d-flex flex-column">
              <div className="dt-benefit-icon"><i className="tji-complete"></i></div>
              <h4 className="dt-benefit-title">Bench Guarantee</h4>
              <ExpandableText
                maxChars={120}
                className="dt-benefit-text"
                style={{ textAlign: 'justify' }}
                text="We maintain a bench of pre-vetted engineers so that if anyone leaves, we replace them without disrupting your sprint — a promise traditional agencies can't make."
              />
            </div>

            <div className="dt-benefit-card h-100 d-flex flex-column">
              <div className="dt-benefit-icon"><i className="tji-team"></i></div>
              <h4 className="dt-benefit-title">Agile-Ready from Day One</h4>
              <ExpandableText
                maxChars={120}
                className="dt-benefit-text"
                style={{ textAlign: 'justify' }}
                text="Our teams are trained in Scrum and Kanban. They plug into your existing sprint cycles, attend your standups, and use your tools — Jira, Linear, GitHub, Slack."
              />
            </div>

            <div className="dt-benefit-card h-100 d-flex flex-column">
              <div className="dt-benefit-icon"><i className="tji-plus"></i></div>
              <h4 className="dt-benefit-title">Scale Up or Down Freely</h4>
              <ExpandableText
                maxChars={120}
                className="dt-benefit-text"
                style={{ textAlign: 'justify' }}
                text="Add or remove team members with 2 weeks notice. No redundancy costs, no HR drama. Scale engineering capacity exactly when the business needs it."
              />
            </div>
          </MobileCardSlider>
        </div>
      </section>

      {/* SECTION 6: HOW IT WORKS */}
      <section id="how-it-works" className="h10-process section-gap section-gap-x">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <span className="sub-title wow fadeInUp" data-wow-delay=".2s"><i className="tji-box"></i>Our Process</span>
              <h2 className="sec-title text-anim">Your Team is Ready <span>in 7 Days.</span></h2>
              <p style={{ fontSize: '15px', color: 'var(--tj-text-2)', maxWidth: '500px', margin: '12px auto 0' }}>A structured onboarding process designed to get your dedicated pod operational — fast.</p>
            </div>
          </div>

          <MobileCardSlider desktopColClass="col">
            <div className="dt-step h-100">
              <div className="dt-step-num">01</div>
              <div className="dt-step-time">Day 1</div>
              <div className="dt-step-title">Requirements Workshop</div>
              <div className="dt-step-desc">We understand your tech stack, culture, team size, and goals in a 60-min call.</div>
            </div>

            <div className="dt-step h-100">
              <div className="dt-step-num">02</div>
              <div className="dt-step-time">Day 2–3</div>
              <div className="dt-step-title">Team Assembly</div>
              <div className="dt-step-desc">We match and shortlist candidates from our talent pool and bench engineers.</div>
            </div>

            <div className="dt-step h-100">
              <div className="dt-step-num">03</div>
              <div className="dt-step-time">Day 4</div>
              <div className="dt-step-title">Interviews &amp; Selection</div>
              <div className="dt-step-desc">You meet the candidates. Technical interviews, culture checks, final decisions.</div>
            </div>

            <div className="dt-step h-100">
              <div className="dt-step-num">04</div>
              <div className="dt-step-time">Day 5</div>
              <div className="dt-step-title">Contracts &amp; NDA</div>
              <div className="dt-step-desc">IP protection, SLA, flexible terms. No lock-in. Simple, transparent agreements.</div>
            </div>

            <div className="dt-step h-100">
              <div className="dt-step-num">05</div>
              <div className="dt-step-time">Day 6–7</div>
              <div className="dt-step-title">Full Onboarding</div>
              <div className="dt-step-desc">Your pod joins your tools, attends sprint planning, and starts shipping. Day 7 ready.</div>
            </div>
          </MobileCardSlider>
        </div>
      </section>

      {/* SECTION 7: MANAGEMENT MODEL */}
      <section className="section-gap section-gap-x" style={{ background: 'rgba(255,255,255,.02)' }}>
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <span className="sub-title wow fadeInUp" data-wow-delay=".2s"><i className="tji-box"></i>Management Model</span>
              <h2 className="sec-title text-anim">You Lead the Product. <span>We Handle the Rest.</span></h2>
            </div>
          </div>

          <MobileCardSlider desktopColClass="col-lg-4 col-md-6">
            <div className="dt-mgmt-card h-100 d-flex flex-column">
              <div className="dt-mgmt-icon"><i className="tji-growth"></i></div>
              <div className="dt-mgmt-title">You Manage</div>
              <ul className="dt-mgmt-list mt-auto">
                <li><i className="tji-check"></i> Product roadmap &amp; priorities</li>
                <li><i className="tji-check"></i> Daily standups &amp; sprint reviews</li>
                <li><i className="tji-check"></i> Feature specifications</li>
                <li><i className="tji-check"></i> Code review &amp; acceptance</li>
                <li><i className="tji-check"></i> Technical direction</li>
              </ul>
            </div>

            <div className="dt-mgmt-card h-100 d-flex flex-column" style={{ borderColor: 'var(--tj-brand-orange)' }}>
              <div className="dt-mgmt-icon"><i className="tji-team"></i></div>
              <div className="dt-mgmt-title" style={{ color: 'var(--tj-brand-orange)' }}>CODEONE-X Manages</div>
              <ul className="dt-mgmt-list mt-auto">
                <li><i className="tji-check"></i> HR, payroll &amp; contracts</li>
                <li><i className="tji-check"></i> Performance reviews</li>
                <li><i className="tji-check"></i> Bench replacement guarantee</li>
                <li><i className="tji-check"></i> Team motivation &amp; culture</li>
                <li><i className="tji-check"></i> Security &amp; compliance (ISO 27001)</li>
              </ul>
            </div>

            <div className="dt-mgmt-card h-100 d-flex flex-column">
              <div className="dt-mgmt-icon"><i className="tji-worldwide"></i></div>
              <div className="dt-mgmt-title">Your Team Delivers</div>
              <ul className="dt-mgmt-list mt-auto">
                <li><i className="tji-check"></i> Daily code commits</li>
                <li><i className="tji-check"></i> Sprint velocity reporting</li>
                <li><i className="tji-check"></i> Technical documentation</li>
                <li><i className="tji-check"></i> Automated test coverage</li>
                <li><i className="tji-check"></i> On-time feature delivery</li>
              </ul>
            </div>
          </MobileCardSlider>
        </div>
      </section>

      {/* SECTION 8: VS COMPARISON */}
      <section className="section-gap section-gap-x">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <span className="sub-title wow fadeInUp" data-wow-delay=".2s"><i className="tji-box"></i>Comparison</span>
              <h2 className="sec-title text-anim">Dedicated Team vs <span>Other Models.</span></h2>
            </div>
          </div>
          <div className="row justify-content-center wow fadeInUp" data-wow-delay=".3s">
            <div className="col-lg-10">
              <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
                <table className="vs-table">
                  <thead>
                    <tr>
                      <th>Feature</th>
                      <th style={{ color: 'var(--tj-brand-orange)' }}>Dedicated Team ✓</th>
                      <th>Staff Augmentation</th>
                      <th>Full Outsourcing</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td>Exclusive to your product</td><td className="yes">Yes — 100%</td><td>Partially</td><td>No</td></tr>
                    <tr><td>You control the work</td><td className="yes">Yes — full control</td><td>Yes</td><td>Limited</td></tr>
                    <tr><td>Deep product context</td><td className="yes">Builds over time</td><td>Individual only</td><td>Vendor-managed</td></tr>
                    <tr><td>Managed HR &amp; payroll</td><td className="yes">CODEONE-X handles it</td><td>CODEONE-X handles it</td><td>Vendor handles it</td></tr>
                    <tr><td>Bench replacement</td><td className="yes">Guaranteed</td><td>Case by case</td><td>Vendor&apos;s problem</td></tr>
                    <tr><td>Flexibility to scale</td><td className="yes">2 weeks notice</td><td>Immediate</td><td>Contract-bound</td></tr>
                    <tr><td>Best for</td><td className="yes">Long-term products</td><td>Skill gaps</td><td>Fixed-scope projects</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: TESTIMONIALS */}
      <section className="section-gap section-gap-x" style={{ background: 'rgba(255,255,255,.02)' }}>
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <span className="sub-title wow fadeInUp" data-wow-delay=".2s"><i className="tji-box"></i>Client Stories</span>
              <h2 className="sec-title text-anim">Real Teams. <span>Real Results.</span></h2>
            </div>
          </div>

          <MobileCardSlider desktopColClass="col-lg-4 col-md-6">
            <div className="dt-testi-card h-100 d-flex flex-column">
              <div className="dt-testi-stars">★★★★★</div>
              <ExpandableText
                maxChars={130}
                className="dt-testi-text"
                style={{ textAlign: 'justify' }}
                text='"We handed CODEONE-X the entire backend of our SaaS platform. 6 months later, they’ve shipped 3 major releases. The team feels completely in-house — zero difference."'
              />
              <div className="dt-testi-author mt-auto">
                <div className="dt-avatar">AL</div>
                <div>
                  <div className="dt-author-name">Alex Liu</div>
                  <div className="dt-author-role">CEO, CloudMetrics — San Francisco</div>
                </div>
                <div className="dt-author-flag">🇺🇸</div>
              </div>
            </div>

            <div className="dt-testi-card h-100 d-flex flex-column">
              <div className="dt-testi-stars">★★★★★</div>
              <ExpandableText
                maxChars={130}
                className="dt-testi-text"
                style={{ textAlign: 'justify' }}
                text='"The bench replacement guarantee sold us. When our lead dev had a family emergency, CODEONE-X had a replacement onboarded in 3 days. No sprint was missed."'
              />
              <div className="dt-testi-author mt-auto">
                <div className="dt-avatar">PM</div>
                <div>
                  <div className="dt-author-name">Priya Mehta</div>
                  <div className="dt-author-role">CTO, LendFlow — London</div>
                </div>
                <div className="dt-author-flag">🇬🇧</div>
              </div>
            </div>

            <div className="dt-testi-card h-100 d-flex flex-column">
              <div className="dt-testi-stars">★★★★★</div>
              <ExpandableText
                maxChars={130}
                className="dt-testi-text"
                style={{ textAlign: 'justify' }}
                text='"We started with a 3-person pod and scaled to 8 within 4 months. CODEONE-X handled every transition seamlessly. The team is brilliant and genuinely cares."'
              />
              <div className="dt-testi-author mt-auto">
                <div className="dt-avatar">NC</div>
                <div>
                  <div className="dt-author-name">Nathan Cole</div>
                  <div className="dt-author-role">Founder, ShopEngine — Melbourne</div>
                </div>
                <div className="dt-author-flag">🇦🇺</div>
              </div>
            </div>
          </MobileCardSlider>
        </div>
      </section>

      {/* SECTION 10: BUSINESS CASES */}
      <section className="section-gap section-gap-x">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="sec-heading-wrap style-3">
                <span className="sub-title wow fadeInUp" data-wow-delay=".2s"><i className="tji-box"></i>Business Cases</span>
                <div className="heading-wrap-content">
                  <div className="sec-heading style-3">
                    <h2 className="sec-title text-anim">See How We&apos;ve Built <span>Dedicated Teams.</span></h2>
                  </div>
                  <div className="btn-area wow fadeInUp" data-wow-delay=".4s">
                    <Link className="tj-primary-btn" href="/portfolio">
                      <span className="btn-text"><span>All Business Cases</span></span>
                      <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <MobileCardSlider desktopColClass="col-lg-4 col-md-6" className="mt-4">
            <div className="dt-case-card h-100 d-flex flex-column">
              <img className="dt-case-img" src="/assets/images/cs/7.jpg" alt="MNC Education Domain Case Study" />
              <div className="dt-case-body d-flex flex-column flex-grow-1">
                <div className="dt-case-tag">Business Case · Education</div>
                <div className="dt-case-title">How CODEONE-X Became an MNC&apos;s Top Augmentation Partner in the Education Domain</div>
                <ExpandableText
                  maxChars={120}
                  className="dt-case-desc"
                  style={{ textAlign: 'justify' }}
                  text="A multinational company in the education domain approached CODEONE-X in 2018 for dedicated team support — and has never looked back."
                />
                <Link className="tj-primary-btn mt-auto" href="/portfolio">
                  <span className="btn-text"><span>Read More</span></span>
                  <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                </Link>
              </div>
            </div>

            <div className="dt-case-card h-100 d-flex flex-column">
              <img className="dt-case-img" src="/assets/images/cs/1.jpg" alt="Cross-Project Deployment Case Study" />
              <div className="dt-case-body d-flex flex-column flex-grow-1">
                <div className="dt-case-tag">Business Case · Risk Management</div>
                <div className="dt-case-title">Mitigating Risk through Cross-Project Deployment</div>
                <ExpandableText
                  maxChars={120}
                  className="dt-case-desc"
                  style={{ textAlign: 'justify' }}
                  text="How CODEONE-X managed bench engineers across client projects to eliminate downtime and protect revenue during unexpected closures."
                />
                <Link className="tj-primary-btn mt-auto" href="/portfolio">
                  <span className="btn-text"><span>Read More</span></span>
                  <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                </Link>
              </div>
            </div>

            <div className="dt-case-card h-100 d-flex flex-column">
              <img className="dt-case-img" src="/assets/images/cs/3.jpg" alt="JobFactory Case Study" />
              <div className="dt-case-body d-flex flex-column flex-grow-1">
                <div className="dt-case-tag">Business Case · Web Platform</div>
                <div className="dt-case-title">JobFactory.lk &amp; CODEONE-X&apos;s Transformative Collaboration</div>
                <ExpandableText
                  maxChars={120}
                  className="dt-case-desc"
                  style={{ textAlign: 'justify' }}
                  text="A dedicated web development team built an innovative job search platform and advanced applicant tracking system for Sri Lankan job seekers."
                />
                <Link className="tj-primary-btn mt-auto" href="/portfolio">
                  <span className="btn-text"><span>Read More</span></span>
                  <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                </Link>
              </div>
            </div>
          </MobileCardSlider>
        </div>
      </section>

      {/* SECTION 11: FAQ */}
      <section className="section-gap section-gap-x" style={{ background: 'rgba(255,255,255,.02)' }}>
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <span className="sub-title wow fadeInUp" data-wow-delay=".2s"><i className="tji-box"></i>FAQ</span>
              <h2 className="sec-title text-anim">Your Questions, <span>Answered.</span></h2>
            </div>
          </div>
          <div className="row justify-content-center">
            <div className="col-lg-8 wow fadeInUp" data-wow-delay=".3s">
              {[
                { q: "What is the difference between a dedicated team and staff augmentation?", a: "Staff augmentation adds individual engineers to your existing team to fill specific skill gaps. A dedicated team is a complete, self-managed engineering pod assigned exclusively to your product — including a tech lead and QA — that operates like a fully integrated in-house team." },
                { q: "How long does it take to set up a dedicated team?", a: "A typical 3-person Starter Pod can be assembled and onboarded within 7 business days. Larger Growth or Enterprise Pods of 5+ members may take 2–3 weeks to fully staff, interview, and onboard according to your requirements." },
                { q: "What happens if a team member leaves or underperforms?", a: "CODEONE-X maintains a bench of pre-vetted engineers at all times. If anyone leaves or isn't meeting expectations, we replace them within 3–5 business days at no additional cost. Your sprint never stops." },
                { q: "Do I have full control over the team's work?", a: "Yes — completely. You own the product roadmap, sprint priorities, technical decisions, and daily direction. CODEONE-X handles the HR, payroll, performance management, and compliance side. Think of it as having your own engineering team without the administrative overhead." },
                { q: "Can I scale the team up or down?", a: "Yes. You can add or remove team members with 2 weeks notice. There are no long-term lock-ins or redundancy costs. Scale up during product launches, scale down during quieter periods — the team flexes with your business." },
                { q: "What tools and processes does the team use?", a: "Our teams are Agile-ready and adapt to your existing tools. We work with Jira, Linear, Trello, GitHub, GitLab, Slack, Teams, Notion, Confluence — whatever your team already uses. No tool migration required on your end." }
              ].map((faq, idx) => (
                <div 
                  key={idx} 
                  className={`dt-faq-item ${openFaq === idx ? 'open' : ''}`}
                  onClick={() => toggleFaq(idx)}
                >
                  <div className="dt-faq-q">
                    {faq.q} 
                    <span className="faq-toggle">{openFaq === idx ? '−' : '+'}</span>
                  </div>
                  {openFaq === idx && (
                    <div className="dt-faq-a" style={{ display: 'block' }}>{faq.a}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12: CXO QUOTE */}
      <section className="cxo-quote section-gap-x">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-10">
              <div className="cxo-quote-inner">
                <ExpandableText
                  maxChars={220}
                  className="cxo-quote-text-justify"
                  style={{ textAlign: 'justify' }}
                  text='"Our dedicated team model is built on a simple belief: when engineers are 100% focused on one product, they stop being service providers and start being genuine owners. We maintain a strong bench, enforce rigorous quality standards, and take personal accountability for every team we build — because our clients’ success is our success."'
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

      {/* SECTION 13: FINAL CTA */}
      <section className="section-gap section-gap-x">
        <div className="container">
          <div className="row">
            <div className="col-12 wow fadeInUp" data-wow-delay=".2s">
              <div className="dt-cta-box">
                <span className="sub-title" style={{ display: 'inline-flex', marginBottom: '16px' }}><i className="tji-box"></i>Start Today</span>
                <h2>Ready to Build Your <span>Dedicated Team?</span></h2>
                <p>Tell us what you need — we&apos;ll have 3 shortlisted team compositions ready within 24 hours. No commitment.</p>
                <div className="dt-cta-form">
                  <input className="dt-cta-input" type="email" placeholder="Your work email address" />
                  <Link className="tj-primary-btn" href="/contact">
                    <span className="btn-text"><span>Build My Team →</span></span>
                  </Link>
                </div>
                <p className="dt-cta-note">🔒 No spam · No credit card · NDA &amp; IP protection included · ISO 27001 certified</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}