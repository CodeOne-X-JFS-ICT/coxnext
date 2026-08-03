'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function FAQ() {
  const [openFaqTwo, setOpenFaqTwo] = useState(0);
  const [openFaqOne, setOpenFaqOne] = useState(0);

  const faqsTwo = [
    {
      q: "What services does CODEONE-X offer to clients?",
      a: "CODEONE-X specializes in IT Staff Augmentation, Employer of Record (EOR), Dedicated Development Pods, and Custom Software Development across web, mobile, AI/ML, and cloud technologies."
    },
    {
      q: "How do I get started with CODEONE-X?",
      a: "Getting started is simple! Reach out through our contact form or call us directly. We'll schedule a 30-minute discovery call, understand your requirements, and deliver matched candidate profiles within 24–48 hours."
    },
    {
      q: "How do you ensure the success of a project?",
      a: "We combine pre-vetted senior talent, daily standups, ISO/IEC 27001:2022 certified security practices, transparent reporting via Slack/Jira, and a 14-day risk-free trial guarantee."
    },
    {
      q: "How long will it take to complete my project?",
      a: "For staff augmentation, developers join your team in 48 hours. Dedicated pods start in 5–7 days. For custom software builds, we deliver working software increments every 2 weeks using Agile sprints."
    },
    {
      q: "Can I track the progress of my project?",
      a: "Absolutely! You get full access to Jira/Linear boards, GitHub repositories, daily communication channels, and weekly status reviews for 100% visibility."
    }
  ];

  const faqsOne = [
    {
      q: "What time zone do your remote developers operate in?",
      a: "Our core team is based in Sri Lanka (GMT+5:30). We offer flexible working hours with up to 4–5 hours of direct overlap with US East Coast, UK, and Australian business hours."
    },
    {
      q: "Is my intellectual property (IP) protected?",
      a: "Yes, 100%. Every engagement includes strict NDAs and IP assignment contracts before work begins. All code, designs, and intellectual assets belong entirely to you."
    },
    {
      q: "What is your developer vetting process?",
      a: "Every engineer undergoes a 4-stage vetting process: English proficiency assessment, technical algorithm challenge, live coding exercise with a senior architect, and a soft skills evaluation."
    },
    {
      q: "What happens if a developer is not a good fit?",
      a: "We provide a 14-day risk-free replacement guarantee. If a developer doesn't meet your expectations, we replace them immediately at zero additional cost."
    },
    {
      q: "How does billing work?",
      a: "We offer simple hourly rates starting at $20–$25/hr or fixed monthly retainers for dedicated pods. Invoicing occurs bi-weekly or monthly with transparent time logs."
    }
  ];

  return (
    <main id="primary" className="site-main">
      <div className="space-for-header"></div>

      {/* BREADCRUMB */}
      <section className="tj-page-header section-gap-x" style={{ background: 'var(--tj-color-theme-bg)' }}>
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="tj-page-header-content text-center">
                <h1 className="tj-page-title">FAQ</h1>
                <div className="tj-page-link">
                  <span><i className="tji-home"></i></span>
                  <span><Link href="/">Home</Link></span>
                  <span><i className="tji-arrow-right"></i></span>
                  <span><span>Faq</span></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION 1 (SIDE BY SIDE WITH IMAGE & CALL BOX) */}
      <section className="tj-faq-section section-gap">
        <div className="container">
          <div className="row justify-content-between row-gap-4">
            <div className="col-lg-6">
              <div className="faq-img-area wow fadeInLeft" data-wow-delay=".1s">
                <div className="faq-img" style={{ position: 'relative', borderRadius: '16px', overflow: 'hidden' }}>
                  <img src="/assets/images/faq/faq.webp" alt="CODEONE-X FAQ" style={{ width: '100%', display: 'block' }} />
                  <h2 className="title title-anim" style={{ position: 'absolute', bottom: '20px', left: '20px', color: '#fff', fontSize: '24px', fontWeight: 800 }}>Need Help? Start Here...</h2>
                </div>
                <div className="box-area mt-4">
                  <div className="call-box wow fadeInUp" data-wow-delay=".3s">
                    <h4 className="title">Get Started Free Call</h4>
                    <span className="call-icon"><i className="tji-phone"></i></span>
                    <a className="number" href="tel:94112746010"><span>+94 11 274 6010</span></a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="accordion tj-faq style-2" id="faqTwo">
                {faqsTwo.map((faq, idx) => (
                  <div key={idx} className={`accordion-item ${openFaqTwo === idx ? 'active' : ''}`}>
                    <button
                      className={`faq-title ${openFaqTwo === idx ? '' : 'collapsed'}`}
                      type="button"
                      onClick={() => setOpenFaqTwo(openFaqTwo === idx ? null : idx)}
                    >
                      {faq.q}
                    </button>
                    <div className={`collapse ${openFaqTwo === idx ? 'show' : ''}`}>
                      <div className="accordion-body faq-text">
                        <p>{faq.a}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION 2 (CENTERED ACCORDION) */}
      <section className="tj-faq-section section-gap section-separator" style={{ background: 'rgba(255,255,255,.02)' }}>
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="sec-heading text-center mb-5">
                <span className="sub-title wow fadeInUp" data-wow-delay=".1s"><i className="tji-box"></i>Common Questions</span>
                <h2 className="sec-title title-anim">Need <span>Help?</span> Start Here...</h2>
              </div>
            </div>
          </div>
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="accordion tj-faq" id="faqOne">
                {faqsOne.map((faq, idx) => (
                  <div key={idx} className={`accordion-item ${openFaqOne === idx ? 'active' : ''}`}>
                    <button
                      className={`faq-title ${openFaqOne === idx ? '' : 'collapsed'}`}
                      type="button"
                      onClick={() => setOpenFaqOne(openFaqOne === idx ? null : idx)}
                    >
                      {faq.q}
                    </button>
                    <div className={`collapse ${openFaqOne === idx ? 'show' : ''}`}>
                      <div className="accordion-body faq-text">
                        <p>{faq.a}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="tj-cta-section">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="cta-area">
                <div className="cta-content">
                  <h2 className="title title-anim">Let’s Build Future Together.</h2>
                  <div className="cta-btn wow fadeInUp" data-wow-delay=".6s">
                    <Link className="tj-primary-btn btn-dark" href="/contact">
                      <span className="btn-text"><span>Get Started Now</span></span>
                      <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                    </Link>
                  </div>
                </div>
                <div className="cta-img">
                  <img src="/assets/images/cta/cta-bg.webp" alt="CTA Background" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
