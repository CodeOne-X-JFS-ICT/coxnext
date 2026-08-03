import Link from 'next/link';
import MobileCardSlider from '@/components/MobileCardSlider';
import ExpandableText from '@/components/ExpandableText';

export const metadata = {
  title: 'CODEONE-X — IT Staff Augmentation, Dedicated Teams & Software Development',
  description: "CODEONE-X — Sri Lanka's IT Staff Augmentation, Dedicated Teams & Software Development partner. Scale your tech team in 48 hours with PHP, React, Next.js & Node.js engineers.",
};

export default function Home() {
  return (
    <main className="site-main" id="primary">

      {/* SECTION 1: HERO */}
      <section className="hm-hero section-gap-x">
        <div className="banner-bg">
          <video autoPlay muted loop playsInline>
            <source src="/assets/video/ai4.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
        <div className="container">
          <div className="row">
            <div className="col-lg-9">
              <div className="hm-hero-badge wow fadeInUp" data-wow-delay=".2s">
                <i className="fa-solid fa-shield-check"></i>
                ISO/IEC 27001:2022 Certified &nbsp;·&nbsp; Sri Lanka&apos;s Talent Powerhouse Since 2013
              </div>

              <h1 className="text-anim wow fadeInUp" data-wow-delay=".3s">
                Scale Your Tech Team with <span>CODEONE-X.</span>
              </h1>

              <p className="hero-sub wow fadeInUp" style={{ textAlign: 'justify' }} data-wow-delay=".4s">
                World-class tech talent through effective offshore remote team building. IT staff augmentation, dedicated teams, and software development — built with PHP, React, Next.js &amp; Node.js, delivered from Colombo.
              </p>

              <div className="hm-hero-ctas wow fadeInUp" data-wow-delay=".5s">
                <Link className="tj-primary-btn" href="/contact">
                  <span className="btn-text"><span>Let&apos;s Talk</span></span>
                  <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                </Link>
                <a className="hm-outline-btn" href="#choose">
                  <i className="tji-play-circle"></i> Explore Our Services
                </a>
              </div>
            </div>
          </div>

          {/* Stats Slider / Grid */}
          <div className="row wow fadeInUp" data-wow-delay=".6s">
            <div className="col-12">
              <div className="hm-stats">
                <div className="hm-stat-item">
                  <div className="hm-stat-num odometer" data-count="48">0</div>
                  <div className="hm-stat-label">Hrs Avg. Onboarding</div>
                </div>
                <div className="hm-stat-item">
                  <div className="hm-stat-num odometer" data-count="60">0</div>
                  <div className="hm-stat-label">% Cost Saving</div>
                </div>
                <div className="hm-stat-item">
                  <div className="hm-stat-num odometer" data-count="98">0</div>
                  <div className="hm-stat-label">% Client Retention</div>
                </div>
                <div className="hm-stat-item">
                  <div className="hm-stat-num odometer" data-count="50">0</div>
                  <div className="hm-stat-label">+ Teams Scaled</div>
                </div>
              </div>
            </div>
          </div>

          {/* Trust Bar */}
          <div className="row wow fadeInUp" data-wow-delay=".7s">
            <div className="col-12">
              <div className="hm-trust-bar">
                <div className="hm-trust-label">Trusted by</div>
                <div className="hm-trust-logos">
                  <div className="hm-logo-pill">Acme Corp 🇺🇸</div>
                  <div className="hm-logo-pill">TechStart UK 🇬🇧</div>
                  <div className="hm-logo-pill">FinFlow AU 🇦🇺</div>
                  <div className="hm-logo-pill">+ 46 more</div>
                </div>
                <div className="hm-trust-badges">
                  <div className="hm-badge"><i className="fa-solid fa-star"></i> Clutch 4.9</div>
                  <div className="hm-badge"><i className="fa-solid fa-trophy"></i> NCE Export Award</div>
                  <div className="hm-badge"><i className="fa-solid fa-shield-check"></i> ISO 27001</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: SERVICES OVERVIEW */}
      <section id="choose" className="section-gap section-gap-x">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <span className="sub-title wow fadeInUp" data-wow-delay=".2s"><i className="tji-box"></i>Choose the Best</span>
              <h2 className="sec-title text-anim">Empowering Business with <span>Expertise.</span></h2>
              <p style={{ fontSize: '15px', color: 'var(--tj-text-2)', maxWidth: '560px', margin: '12px auto 0' }}>Three core service pillars, one Colombo-based engineering team you can rely on.</p>
            </div>
          </div>

          <MobileCardSlider desktopColClass="col-lg-4 col-md-6">
            <div className="hm-service-card h-100">
              <div className="hm-svc-num">01</div>
              <div className="hm-svc-icon"><i className="tji-innovative"></i></div>
              <h4 className="hm-svc-title">IT Staff Augmentation</h4>
              <ExpandableText
                maxChars={130}
                className="hm-svc-desc"
                style={{ textAlign: 'justify' }}
                text="Add qualified developers to your team — on-site or remote — and scale your operations in as little as 48 hours, at up to 60% less than onshore rates."
              />
              <Link className="hm-svc-link mt-auto" href="/it-staff-augmentation">Explore More <i className="tji-arrow-right"></i></Link>
            </div>

            <div className="hm-service-card h-100">
              <div className="hm-svc-num">02</div>
              <div className="hm-svc-icon"><i className="tji-plus"></i></div>
              <h4 className="hm-svc-title">Software Development</h4>
              <ExpandableText
                maxChars={130}
                className="hm-svc-desc"
                style={{ textAlign: 'justify' }}
                text="Custom software built with PHP, React, Next.js, Node.js and MySQL — hosted on DigitalOcean VPS with cPanel — designed around secure data handling and compliance."
              />
              <Link className="hm-svc-link mt-auto" href="/software-development">Explore More <i className="tji-arrow-right"></i></Link>
            </div>

            <div className="hm-service-card h-100">
              <div className="hm-svc-num">03</div>
              <div className="hm-svc-icon"><i className="tji-team"></i></div>
              <h4 className="hm-svc-title">Dedicated Teams</h4>
              <ExpandableText
                maxChars={130}
                className="hm-svc-desc"
                style={{ textAlign: 'justify' }}
                text="A complete, managed engineering pod working exclusively on your product — like subcontracting your project to CODEONE-X, with bench staff ready to step in."
              />
              <Link className="hm-svc-link mt-auto" href="/dedicated-teams">Explore More <i className="tji-arrow-right"></i></Link>
            </div>
          </MobileCardSlider>
        </div>
      </section>

      {/* SECTION 3: WHY CODEONE-X */}
      <section className="section-gap section-gap-x" style={{ background: 'rgba(255,255,255,.02)' }}>
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <span className="sub-title wow fadeInUp" data-wow-delay=".2s"><i className="tji-box"></i>Why CODEONE-X</span>
              <h2 className="sec-title text-anim">Worldwide Delivery, <span>Sri Lankan Roots.</span></h2>
            </div>
          </div>

          <MobileCardSlider desktopColClass="col-lg-3 col-md-6">
            <div className="hm-value-card h-100">
              <div className="hm-value-icon">🌍</div>
              <div className="hm-value-title">Global Reach</div>
              <ExpandableText
                maxChars={110}
                className="hm-value-text"
                style={{ textAlign: 'justify' }}
                text="Serving clients across the US, UK, Australia, Canada & Germany from our Colombo HQ."
              />
            </div>

            <div className="hm-value-card h-100">
              <div className="hm-value-icon">🛡️</div>
              <div className="hm-value-title">ISO 27001 Certified</div>
              <ExpandableText
                maxChars={110}
                className="hm-value-text"
                style={{ textAlign: 'justify' }}
                text="Independently audited information security so your data and IP stay protected."
              />
            </div>

            <div className="hm-value-card h-100">
              <div className="hm-value-icon">🏆</div>
              <div className="hm-value-title">Award-Winning</div>
              <ExpandableText
                maxChars={110}
                className="hm-value-text"
                style={{ textAlign: 'justify' }}
                text="Silver Award winner, NCE Export Awards 2022, National Chamber of Exporters."
              />
            </div>

            <div className="hm-value-card h-100">
              <div className="hm-value-icon">⚡</div>
              <div className="hm-value-title">Fast Onboarding</div>
              <ExpandableText
                maxChars={110}
                className="hm-value-text"
                style={{ textAlign: 'justify' }}
                text="Matched, interviewed and onboarded engineers in as little as 48 hours."
              />
            </div>
          </MobileCardSlider>
        </div>
      </section>

      {/* SECTION 4: PROCESS */}
      <section className="section-gap section-gap-x">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <span className="sub-title wow fadeInUp" data-wow-delay=".2s"><i className="tji-box"></i>Our Process</span>
              <h2 className="sec-title text-anim">Seamless Process, <span>Great Results.</span></h2>
              <p style={{ fontSize: '15px', color: 'var(--tj-text-2)', maxWidth: '500px', margin: '12px auto 0' }}>A simple, repeatable engagement model from first call to delivery.</p>
            </div>
          </div>

          <MobileCardSlider desktopColClass="col-lg-4">
            <div className="hm-step h-100">
              <div className="hm-step-num">01</div>
              <div className="hm-step-title">Discovery &amp; Planning</div>
              <ExpandableText
                maxChars={120}
                className="hm-step-desc"
                text="We start by understanding your business needs, objectives and challenges in detail."
              />
            </div>

            <div className="hm-step h-100">
              <div className="hm-step-num">02</div>
              <div className="hm-step-title">Execution &amp; Delivery</div>
              <ExpandableText
                maxChars={120}
                className="hm-step-desc"
                text="Matched talent or a dedicated team starts work fast, with full visibility into progress."
              />
            </div>

            <div className="hm-step h-100">
              <div className="hm-step-num">03</div>
              <div className="hm-step-title">Review &amp; Support</div>
              <ExpandableText
                maxChars={120}
                className="hm-step-desc"
                text="Ongoing reviews, support and flexibility to scale up or down as your needs change."
              />
            </div>
          </MobileCardSlider>

          <div className="row mt-5 wow fadeInUp" data-wow-delay=".5s">
            <div className="col-12 text-center">
              <Link className="tj-primary-btn" href="/contact">
                <span className="btn-text"><span>Explore More</span></span>
                <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: BUSINESS CASES */}
      <section className="section-gap section-gap-x" style={{ background: 'rgba(255,255,255,.02)' }}>
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <span className="sub-title wow fadeInUp" data-wow-delay=".2s"><i className="tji-box"></i>Business Cases</span>
              <h2 className="sec-title text-anim">Explore How We&apos;ve Helped <span>Clients Solve Complex Problems.</span></h2>
            </div>
          </div>

          <MobileCardSlider desktopColClass="col-lg-4 col-md-6">
            <div className="hm-case-card h-100">
              <div className="hm-case-img"><img alt="Case Study: Mitigating Risk through Cross-Project Deployment" src="/assets/images/cs/1.jpg" /></div>
              <div className="hm-case-body d-flex flex-column">
                <span className="hm-case-tag">Business Case</span>
                <h3 className="hm-case-title">Mitigating Risk through Cross-Project Deployment</h3>
                <ExpandableText
                  maxChars={120}
                  className="hm-case-desc"
                  style={{ textAlign: 'justify' }}
                  text="How CODEONE-X solved candidate retention, unexpected role closures, and contractor stand-down management for an IT staff augmentation client."
                />
                <Link className="hm-case-link mt-auto" href="/portfolio">Read More <i className="tji-arrow-right"></i></Link>
              </div>
            </div>

            <div className="hm-case-card h-100">
              <div className="hm-case-img"><img alt="How CODEONE-X Became an MNC's Top Augmentation Partner in Education" src="/assets/images/cs/7.jpg" /></div>
              <div className="hm-case-body d-flex flex-column">
                <span className="hm-case-tag">Business Case</span>
                <h3 className="hm-case-title">Top Augmentation Partner in the Education Domain</h3>
                <ExpandableText
                  maxChars={120}
                  className="hm-case-desc"
                  style={{ textAlign: 'justify' }}
                  text="An MNC's regional hub approached CODEONE-X in 2018 after years with other providers — here's how we became their long-term partner."
                />
                <Link className="hm-case-link mt-auto" href="/portfolio">Read More <i className="tji-arrow-right"></i></Link>
              </div>
            </div>

            <div className="hm-case-card h-100">
              <div className="hm-case-img"><img alt="Revolutionizing Job Searches: JobFactory.lk &amp; CODEONE-X" src="/assets/images/cs/3.jpg" /></div>
              <div className="hm-case-body d-flex flex-column">
                <span className="hm-case-tag">Business Case</span>
                <h3 className="hm-case-title">Revolutionizing Job Searches with JobFactory.lk</h3>
                <ExpandableText
                  maxChars={120}
                  className="hm-case-desc"
                  style={{ textAlign: 'justify' }}
                  text="We built an innovative web application with an advanced applicant tracking system, streamlining job searching for Sri Lankans."
                />
                <Link className="hm-case-link mt-auto" href="/portfolio">Read More <i className="tji-arrow-right"></i></Link>
              </div>
            </div>
          </MobileCardSlider>

          <div className="row mt-5 wow fadeInUp" data-wow-delay=".5s">
            <div className="col-12 text-center">
              <Link className="tj-primary-btn" href="/portfolio">
                <span className="btn-text"><span>Explore More</span></span>
                <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: TESTIMONIALS */}
      <section className="section-gap section-gap-x">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <span className="sub-title wow fadeInUp" data-wow-delay=".2s"><i className="tji-box"></i>Client Results</span>
              <h2 className="sec-title text-anim">What Our <span>Clients Say.</span></h2>
            </div>
          </div>

          <MobileCardSlider desktopColClass="col-lg-4 col-md-6">
            <div className="hm-testi-card h-100">
              <div className="hm-testi-stars">★★★★★</div>
              <ExpandableText
                maxChars={130}
                className="hm-testi-text"
                style={{ textAlign: 'justify' }}
                text='"We needed 2 senior React devs in 2 weeks. CODEONE-X delivered in 4 days. They’ve been with us 8 months — couldn’t imagine the team without them."'
              />
              <div className="hm-testi-author mt-auto">
                <div className="hm-avatar">JM</div>
                <div>
                  <div className="hm-author-name">James Mitchell</div>
                  <div className="hm-author-role">CTO, Acme SaaS — San Francisco</div>
                </div>
                <div className="hm-author-flag">🇺🇸</div>
              </div>
            </div>

            <div className="hm-testi-card h-100">
              <div className="hm-testi-stars">★★★★★</div>
              <ExpandableText
                maxChars={130}
                className="hm-testi-text"
                style={{ textAlign: 'justify' }}
                text='"Quality surprised me. Honest communication, clean code, and they genuinely care about the product. Not just bodies filling seats."'
              />
              <div className="hm-testi-author mt-auto">
                <div className="hm-avatar">SR</div>
                <div>
                  <div className="hm-author-name">Sarah Reynolds</div>
                  <div className="hm-author-role">VP Engineering, FinFlow — London</div>
                </div>
                <div className="hm-author-flag">🇬🇧</div>
              </div>
            </div>

            <div className="hm-testi-card h-100">
              <div className="hm-testi-stars">★★★★★</div>
              <ExpandableText
                maxChars={130}
                className="hm-testi-text"
                style={{ textAlign: 'justify' }}
                text='"As a Colombo-based startup, finding a local team that understood our stack and could move fast was a relief. Highly recommend CODEONE-X."'
              />
              <div className="hm-testi-author mt-auto">
                <div className="hm-avatar">NP</div>
                <div>
                  <div className="hm-author-name">Nadeesha Perera</div>
                  <div className="hm-author-role">Founder, LankaPay Tech — Colombo</div>
                </div>
                <div className="hm-author-flag">🇱🇰</div>
              </div>
            </div>
          </MobileCardSlider>
        </div>
      </section>

      {/* SECTION 7: TECH STACK */}
      <section className="section-gap section-gap-x" style={{ background: 'rgba(255,255,255,.02)' }}>
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <span className="sub-title wow fadeInUp" data-wow-delay=".2s"><i className="tji-box"></i>Technologies</span>
              <h2 className="sec-title text-anim">The Stack We <span>Build With.</span></h2>
            </div>
          </div>
          <div className="row">
            <div className="col-12 wow fadeInUp" data-wow-delay=".3s">
              <div className="hm-tech-grid">
                <span className="hm-tech-pill featured">🐘 PHP</span>
                <span className="hm-tech-pill featured">⚛ React</span>
                <span className="hm-tech-pill featured">▲ Next.js</span>
                <span className="hm-tech-pill featured">🟢 Node.js</span>
                <span className="hm-tech-pill featured">🗄 MySQL</span>
                <span className="hm-tech-pill featured">🌊 DigitalOcean VPS</span>
                <span className="hm-tech-pill featured">⚙ cPanel</span>
                <span className="hm-tech-pill">Laravel</span>
                <span className="hm-tech-pill">Express.js</span>
                <span className="hm-tech-pill">WordPress</span>
                <span className="hm-tech-pill">TypeScript</span>
                <span className="hm-tech-pill">REST APIs</span>
                <span className="hm-tech-pill">Tailwind CSS</span>
                <span className="hm-tech-pill">Docker</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: FINAL CTA */}
      <section className="section-gap section-gap-x">
        <div className="container">
          <div className="row">
            <div className="col-12 wow fadeInUp" data-wow-delay=".2s">
              <div className="hm-cta-box">
                <span className="sub-title" style={{ display: 'inline-flex', marginBottom: '16px' }}><i className="tji-box"></i>Get Started Today</span>
                <h2>Ready to Scale Your <span>Tech Team?</span></h2>
                <p>Tell us what you need — get 3 matched developer profiles or a dedicated team proposal within 24 hours.</p>
                <div className="hm-cta-form">
                  <input className="hm-cta-input" type="email" placeholder="Your work email address" />
                  <Link className="tj-primary-btn" href="/contact">
                    <span className="btn-text"><span>Let&apos;s Talk →</span></span>
                  </Link>
                </div>
                <p className="hm-cta-note">🔒 No spam · No credit card required · NDA available on request</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CXO Quote */}
      <section className="cxo-quote section-gap-x">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-10">
              <div className="cxo-quote-inner">
                <ExpandableText
                  maxChars={200}
                  className="cxo-quote-text-justify"
                  style={{ textAlign: 'justify' }}
                  text='"At CodeOne-X, we broaden our recruitment scope to include countries like Nepal, the Philippines, Jamaica, and Australia tapping into a diverse talent pool for a truly global perspective. Our team have extensive expertise in all of the leading platforms, frameworks, and programming languages. We are proud of our team’s English proficiency, ensuring seamless communication with clients. Operating in different time zones, we effortlessly align with client schedules — with fast hiring, top talent, significant cost advantages, and comprehensive onboarding support."'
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

    </main>
  );
}
