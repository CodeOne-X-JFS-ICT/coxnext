import Link from 'next/link';
import MobileCardSlider from '@/components/MobileCardSlider';
import ExpandableText from '@/components/ExpandableText';
import ExpandableBlock from '@/components/ExpandableBlock';

export const metadata = {
  title: "About Us — Sri Lanka's IT Talent Powerhouse | CODEONE-X",
  description: "About CODEONE-X — a JFS ICT Services (Pvt) Ltd brand and one of Sri Lanka's leading IT staff augmentation, dedicated teams & software development companies, delivering for clients since 2013.",
};

export default function About() {
  return (
    <main className="site-main" id="primary">
      {/* ══════════════════════════════════
           SECTION 1: PAGE BANNER / HERO
      ══════════════════════════════════ */}
      <section className="au-page-banner au-hero section-gap-x">
        <div className="banner-bg" style={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0 }}>
          <video autoPlay muted loop playsInline style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.12 }}>
            <source src="/assets/video/ai4.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="container">
          <div className="row">
            <div className="col-lg-9">
              <div className="au-breadcrumb wow fadeInUp" data-wow-delay=".2s">
                <Link href="/">Home</Link>
                <i className="tji-arrow-right" style={{ fontSize: '10px' }}></i>
                <span>About Us</span>
              </div>

              <div className="au-hero-badge wow fadeInUp" data-wow-delay=".3s">
                <i className="fa-solid fa-shield-check"></i>
                A JFS ICT Services (Pvt) Ltd Brand &nbsp;·&nbsp; Serving Clients Since 2013
              </div>

              <h1 className="text-anim wow fadeInUp" data-wow-delay=".4s">
                Sri Lanka&apos;s Talent Powerhouse<br />
                <span>for Global Tech Teams.</span>
              </h1>

              <p className="hero-sub wow fadeInUp" style={{ textAlign: 'justify' }} data-wow-delay=".5s">
                CODEONE-X provides exceptional IT talent and scalable staffing solutions that enable clients across education, insurance, hospitality and beyond to be more agile and productive — through IT staff augmentation, dedicated teams, and software development.
              </p>
            </div>
          </div>

          {/* Stats 2x2 on Mobile */}
          <div className="row mt-5 wow fadeInUp" data-wow-delay=".6s">
            <div className="col-12">
              <div className="au-stats">
                <div className="au-stat-item">
                  <div className="au-stat-num odometer" data-count="2013">0</div>
                  <div className="au-stat-label">Founded</div>
                </div>
                <div className="au-stat-item">
                  <div className="au-stat-num odometer" data-count="50">0</div>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--tj-brand-orange)' }}>+</div>
                  <div className="au-stat-label">Clients Served</div>
                </div>
                <div className="au-stat-item">
                  <div className="au-stat-num odometer" data-count="98">0</div>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--tj-brand-orange)' }}>%</div>
                  <div className="au-stat-label">Client Retention</div>
                </div>
                <div className="au-stat-item">
                  <div className="au-stat-num odometer" data-count="3">0</div>
                  <div className="au-stat-label">Core Service Pillars</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════
           SECTION 2: OUR STORY
      ══════════════════════════════════ */}
      <section className="section-gap section-gap-x">
        <div className="container">
          <div className="row align-items-center row-gap-4">
            <div className="col-lg-4 wow fadeInUp" data-wow-delay=".2s">
              <div className="au-logo-frame">
                <img className="au-logo-mark" alt="CodeOne-X Logo" src="/assets/images/cs/codeone-x_logo.png" />
              </div>
            </div>
            <div className="col-lg-8 wow fadeInUp" data-wow-delay=".3s">
              <span className="sub-title"><i className="tji-box"></i>Our Story</span>
              <h2 className="sec-title text-anim" style={{ marginBottom: '18px' }}>Built on Trust, <span>Grown Through Talent.</span></h2>
              <div className="au-story-card" style={{ textAlign: 'justify' }}>
                <ExpandableBlock previewLines={6}>
                  <p>CodeOne-X is one of the prominent brands operating under JFS ICT Services (Pvt) Ltd, one of the leading business entities in Sri Lanka&apos;s ICT service sector. CodeOne-X has specialized in providing IT solutions — including IT staff augmentation, dedicated teams, and software development services — designed to meet the unique needs of our clients since 2013.</p>
                  <p>As a client-centric BPO company, we take pride in providing personalized attention and tailored solutions to each client across various domains, including education, insurance, hospitality, fintech and more.</p>
                  <p>We understand the importance of having a skilled and reliable team of professionals in achieving business goals. That&apos;s why we&apos;ve carefully assembled a team of experts experienced in their respective fields, who possess the skills and knowledge to deliver outstanding results for our clients — wherever in the world they&apos;re based.</p>
                </ExpandableBlock>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════
           SECTION 3: AWARDS
      ══════════════════════════════════ */}
      <section className="section-gap section-gap-x" style={{ background: 'rgba(255,255,255,.02)', paddingTop: '50px', paddingBottom: '50px' }}>
        <div className="container">
          <MobileCardSlider desktopColClass="col-lg-4 col-md-6">
            <div className="au-award-card h-100">
              <div className="au-award-icon"><i className="fa-solid fa-trophy"></i></div>
              <div>
                <div className="au-award-title">Silver Award Winner</div>
                <div className="au-award-sub">NCE Export Awards, National Chamber of Exporters — 2022</div>
              </div>
            </div>

            <div className="au-award-card h-100">
              <div className="au-award-icon"><i className="fa-solid fa-building-columns"></i></div>
              <div>
                <div className="au-award-title">Member, National Chamber of Exporters</div>
                <div className="au-award-sub">Recognised exporter of IT &amp; BPO services from Sri Lanka</div>
              </div>
            </div>

            <div className="au-award-card h-100">
              <div className="au-award-icon"><i className="fa-solid fa-shield-check"></i></div>
              <div>
                <div className="au-award-title">ISO/IEC 27001:2022 Certified</div>
                <div className="au-award-sub">Independently audited information security management</div>
              </div>
            </div>
          </MobileCardSlider>
        </div>
      </section>

      {/* ══════════════════════════════════
           SECTION 4: WORLDWIDE DELIVERY / VALUES
      ══════════════════════════════════ */}
      <section className="section-gap section-gap-x">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <span className="sub-title wow fadeInUp" data-wow-delay=".2s"><i className="tji-box"></i>Worldwide Delivery</span>
              <h2 className="sec-title text-anim">Quality, Speed and <span>Scale — Together.</span></h2>
              <p style={{ fontSize: '15px', color: 'var(--tj-text-2)', maxWidth: '600px', margin: '12px auto 0' }}>We pride ourselves on exceptional customer service, delivering quality, customized solutions that meet our clients&apos; needs while staying within their budget and timeline.</p>
            </div>
          </div>

          <MobileCardSlider desktopColClass="col-lg-3 col-md-6">
            <div className="au-value-card h-100">
              <div className="au-value-icon">🌍</div>
              <div className="au-value-title">Worldwide Reach</div>
              <ExpandableText
                maxChars={110}
                className="au-value-text"
                style={{ textAlign: 'justify' }}
                text="Delivering for clients across Sri Lanka, the US, UK, Australia, Canada and Germany from our Colombo base."
              />
            </div>

            <div className="au-value-card h-100">
              <div className="au-value-icon">🧩</div>
              <div className="au-value-title">Skills Gap, Solved</div>
              <ExpandableText
                maxChars={110}
                className="au-value-text"
                style={{ textAlign: 'justify' }}
                text="We eliminate skills gaps and capacity issues with the best IT resources, delivered at speed and scale."
              />
            </div>

            <div className="au-value-card h-100">
              <div className="au-value-icon">💰</div>
              <div className="au-value-title">Flexible, Competitive Pricing</div>
              <ExpandableText
                maxChars={110}
                className="au-value-text"
                style={{ textAlign: 'justify' }}
                text="Models built to flex with your budget and timeline — without compromising on quality."
              />
            </div>

            <div className="au-value-card h-100">
              <div className="au-value-icon">🤝</div>
              <div className="au-value-title">Self-Sufficient or Augmented</div>
              <ExpandableText
                maxChars={110}
                className="au-value-text"
                style={{ textAlign: 'justify' }}
                text="We can work self-sufficiently or augment your in-house team — either way, you get the right resource for your business."
              />
            </div>
          </MobileCardSlider>
        </div>
      </section>

      {/* ══════════════════════════════════
           SECTION 5: THE TALENT POWERHOUSE (3 PILLARS)
      ══════════════════════════════════ */}
      <section className="section-gap section-gap-x" style={{ background: 'rgba(255,255,255,.02)' }}>
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <span className="sub-title wow fadeInUp" data-wow-delay=".2s"><i className="tji-box"></i>What We Do</span>
              <h2 className="sec-title text-anim">The Talent Powerhouse <span>of Sri Lanka.</span></h2>
            </div>
          </div>

          <MobileCardSlider desktopColClass="col-lg-4 col-md-6">
            <div className="au-pillar-card h-100 d-flex flex-column">
              <div className="au-pillar-num">01</div>
              <div className="au-pillar-icon"><i className="tji-team"></i></div>
              <h4 className="au-pillar-title">Dedicated Teams</h4>
              <ExpandableText
                maxChars={140}
                className="au-pillar-desc"
                style={{ textAlign: 'justify' }}
                text="Personal teams who work exclusively on your project. Understanding that every business has unique requirements, we provide customized teams that fit your specific needs — much like subcontracting your projects to CodeOne-X. We maintain bench staff to stay committed to the outcomes we promise, with professionals carrying specific expertise in your industry."
              />
              <Link className="au-pillar-link mt-auto" href="/dedicated-teams">Explore Dedicated Teams <i className="tji-arrow-right"></i></Link>
            </div>

            <div className="au-pillar-card h-100 d-flex flex-column">
              <div className="au-pillar-num">02</div>
              <div className="au-pillar-icon"><i className="tji-innovative"></i></div>
              <h4 className="au-pillar-title">Software Development</h4>
              <ExpandableText
                maxChars={140}
                className="au-pillar-desc"
                style={{ textAlign: 'justify' }}
                text="Our professional team of programmers, testers, developers and admins are experts in their scope — building websites, e-commerce platforms, automated testing and custom software with PHP, React, Next.js and Node.js. We also offer content management systems and ongoing subcontracted development."
              />
              <Link className="au-pillar-link mt-auto" href="/software-development">Explore Software Development <i className="tji-arrow-right"></i></Link>
            </div>

            <div className="au-pillar-card h-100 d-flex flex-column">
              <div className="au-pillar-num">03</div>
              <div className="au-pillar-icon"><i className="tji-worldwide"></i></div>
              <h4 className="au-pillar-title">IT Staff Augmentation</h4>
              <ExpandableText
                maxChars={140}
                className="au-pillar-desc"
                style={{ textAlign: 'justify' }}
                text="Qualified resources who work on-site or remotely, scaling your business operations quickly and efficiently. Our augmentation service is designed around your unique needs — whatever staff your project requires to hit timely, quality deliverables."
              />
              <Link className="au-pillar-link mt-auto" href="/it-staff-augmentation">Explore IT Staff Augmentation <i className="tji-arrow-right"></i></Link>
            </div>
          </MobileCardSlider>
        </div>
      </section>

      {/* ══════════════════════════════════
           SECTION 6: TIMELINE / JOURNEY
      ══════════════════════════════════ */}
      <section className="section-gap section-gap-x">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <span className="sub-title wow fadeInUp" data-wow-delay=".2s"><i className="tji-box"></i>Our Journey</span>
              <h2 className="sec-title text-anim">More Than a Decade <span>of Delivery.</span></h2>
            </div>
          </div>
          <div className="row justify-content-center">
            <div className="col-lg-8 wow fadeInUp" data-wow-delay=".3s">
              <div className="au-timeline">
                <div className="au-timeline-item">
                  <div className="au-timeline-dot"></div>
                  <div className="au-timeline-year">2013</div>
                  <div className="au-timeline-title">CodeOne-X Founded</div>
                  <div className="au-timeline-text" style={{ textAlign: 'justify' }}>Launched under JFS ICT Services (Pvt) Ltd to deliver specialized IT staff augmentation and development services from Colombo.</div>
                </div>
                <div className="au-timeline-item">
                  <div className="au-timeline-dot"></div>
                  <div className="au-timeline-year">Growth Years</div>
                  <div className="au-timeline-title">Expanding Into Dedicated Teams</div>
                  <div className="au-timeline-text" style={{ textAlign: 'justify' }}>Built out a bench of skilled professionals across education, insurance, hospitality and fintech domains, formalising our Dedicated Teams offering.</div>
                </div>
                <div className="au-timeline-item">
                  <div className="au-timeline-dot"></div>
                  <div className="au-timeline-year">2022</div>
                  <div className="au-timeline-title">NCE Export Awards — Silver</div>
                  <div className="au-timeline-text" style={{ textAlign: 'justify' }}>Recognised by the National Chamber of Exporters with a Silver Award for our contribution to Sri Lanka&apos;s IT export sector.</div>
                </div>
                <div className="au-timeline-item">
                  <div className="au-timeline-dot"></div>
                  <div className="au-timeline-year">Today</div>
                  <div className="au-timeline-title">ISO 27001 Certified, Global Delivery</div>
                  <div className="au-timeline-text" style={{ textAlign: 'justify' }}>Now serving 50+ clients across the US, UK, Australia, Canada and Germany with ISO/IEC 27001:2022 certified security practices.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════
           SECTION 7: INDUSTRIES WE SERVE
      ══════════════════════════════════ */}
      <section className="section-gap section-gap-x" style={{ background: 'rgba(255,255,255,.02)' }}>
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <span className="sub-title wow fadeInUp" data-wow-delay=".2s"><i className="tji-box"></i>Who We Work With</span>
              <h2 className="sec-title text-anim">Industries We&apos;ve <span>Delivered For.</span></h2>
            </div>
          </div>
          <div className="row wow fadeInUp" data-wow-delay=".3s">
            <div className="col-12">
              <div className="au-industry-grid">
                <span className="au-industry-pill">🎓 Education</span>
                <span className="au-industry-pill">🛡️ Insurance</span>
                <span className="au-industry-pill">🏨 Hospitality</span>
                <span className="au-industry-pill">💳 Fintech</span>
                <span className="au-industry-pill">🛒 E-commerce</span>
                <span className="au-industry-pill">🏥 Healthcare</span>
                <span className="au-industry-pill">📦 Logistics</span>
                <span className="au-industry-pill">🏗️ SaaS &amp; Startups</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════
           SECTION 8: FINAL CTA
      ══════════════════════════════════ */}
      <section className="section-gap section-gap-x">
        <div className="container">
          <div className="row">
            <div className="col-12 wow fadeInUp" data-wow-delay=".2s">
              <div className="au-cta-box">
                <span className="sub-title" style={{ display: 'inline-flex', marginBottom: '16px' }}><i className="tji-box"></i>Get in Touch</span>
                <h2>Let&apos;s Build Something <span>Great Together.</span></h2>
                <p>We love engaging with our clients and community. If you have an inquiry or any questions, get in touch — we&apos;d love to hear from you.</p>
                <div className="au-cta-actions">
                  <Link className="tj-primary-btn" href="/contact">
                    <span className="btn-text"><span>Contact Us</span></span>
                    <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                  </Link>
                  <a className="tj-outline-btn" href="mailto:hello@codeone-x.com" style={{ display: 'inline-flex', label: 'Email Us', alignItems: 'center', gap: '8px', padding: '14px 28px', border: '1px solid var(--tj-color-border-1)', borderRadius: '6px', fontSize: '13px', fontWeight: 600, color: 'var(--tj-text-1)', textDecoration: 'none' }}>
                    <i className="fa-regular fa-envelope"></i> hello@codeone-x.com
                  </a>
                </div>
                <p style={{ fontSize: '11px', color: 'var(--tj-text-2)', marginTop: '24px', marginBottom: 0 }}>Tel: +94 70 6400 357 &nbsp;·&nbsp; +94 11 274 6010 &nbsp;·&nbsp; +94 70 325 6356</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
