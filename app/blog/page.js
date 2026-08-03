'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Blog() {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const posts = [
    {
      id: 1,
      category: 'software',
      title: 'Why PHP is Still a Smart Choice for Business Applications in 2025',
      desc: 'Despite the rise of JavaScript-first stacks, PHP continues to power a significant portion of the web. Here\'s why modern PHP with Laravel remains a pragmatic choice for business applications built in Sri Lanka.',
      date: 'May 28, 2025',
      time: '5 min',
      author: 'CODEONE-X Team',
      authorAvatar: 'CX',
      img: '/assets/images/cs/1.jpg',
      tag: 'Software Dev'
    },
    {
      id: 2,
      category: 'data',
      title: 'Data Controller vs Data Processor — What Every Tech Client Needs to Know',
      desc: 'If you\'re building a product that handles personal data, you need to understand who controls what. We explain the distinction clearly and what it means when you work with an offshore development partner like CODEONE-X.',
      date: 'May 14, 2025',
      time: '6 min',
      author: 'CODEONE-X Team',
      authorAvatar: 'CX',
      img: '/assets/images/cs/3.jpg',
      tag: 'Data & Security'
    },
    {
      id: 3,
      category: 'augmentation',
      title: 'How to Onboard an Offshore Developer in 48 Hours Without Chaos',
      desc: 'Onboarding speed matters — but so does doing it right. This checklist covers everything from Slack access and repo permissions to first-week sprint planning when adding a remote developer from Sri Lanka.',
      date: 'Apr 30, 2025',
      time: '4 min',
      author: 'Madhushan Raigamage',
      authorAvatar: 'MR',
      img: '/assets/images/cs/7.jpg',
      tag: 'Staff Augmentation'
    },
    {
      id: 4,
      category: 'software',
      title: 'Next.js vs React — When to Use Each for Your Web Application',
      desc: 'Both Next.js and React are in our daily stack at CODEONE-X. We break down the practical decision: when a pure React SPA makes sense, when you need Next.js for SSR or SEO, and how to choose for your specific use case.',
      date: 'Apr 15, 2025',
      time: '5 min',
      author: 'CODEONE-X Team',
      authorAvatar: 'CX',
      img: '/assets/images/cs/1.jpg',
      tag: 'Software Dev'
    },
    {
      id: 5,
      category: 'dedicated',
      title: '5 Signs You Need a Dedicated Dev Team, Not Just Freelancers',
      desc: 'Freelancers work for one-off tasks. But if you\'re building a product that needs continuity, ownership and sprint velocity, a dedicated team changes the outcome. Here are the five signals that tell you it\'s time to switch.',
      date: 'Apr 02, 2025',
      time: '5 min',
      author: 'CODEONE-X Team',
      authorAvatar: 'CX',
      img: '/assets/images/cs/3.jpg',
      tag: 'Dedicated Teams'
    },
    {
      id: 6,
      category: 'industry',
      title: 'Why Sri Lanka is Emerging as Asia\'s Top Tech Outsourcing Hub',
      desc: 'English proficiency, a strong university pipeline, competitive salaries, and GMT+5:30 timezone overlap with both Europe and the US make Sri Lanka an increasingly attractive destination for offshore tech talent. Here\'s the data behind the trend.',
      date: 'Mar 20, 2025',
      time: '6 min',
      author: 'Madhushan Raigamage',
      authorAvatar: 'MR',
      img: '/assets/images/cs/7.jpg',
      tag: 'Industry Tips'
    },
    {
      id: 7,
      category: 'data',
      title: 'DigitalOcean VPS vs Shared Hosting — What We Use and Why',
      desc: 'For almost every client project we deploy, we choose DigitalOcean VPS over shared hosting. We break down why — performance, security, cPanel manageability and cost — and when shared hosting actually makes sense.',
      date: 'Mar 05, 2025',
      time: '4 min',
      author: 'CODEONE-X Team',
      authorAvatar: 'CX',
      img: '/assets/images/cs/1.jpg',
      tag: 'Data & Security'
    },
    {
      id: 8,
      category: 'industry',
      title: 'The Real Cost of Hiring a Developer in the US, UK and Australia vs Sri Lanka',
      desc: 'Side-by-side salary benchmarks, overhead costs, and total cost of employment across three markets — with a clear picture of what a CODEONE-X engagement actually saves you.',
      date: 'Feb 18, 2025',
      time: '5 min',
      author: 'CODEONE-X Team',
      authorAvatar: 'CX',
      img: '/assets/images/cs/3.jpg',
      tag: 'Industry Tips'
    }
  ];

  const filteredPosts = posts.filter(p => {
    const matchesFilter = filter === 'all' || p.category === filter;
    const matchesSearch = search === '' || p.title.toLowerCase().includes(search.toLowerCase()) || p.desc.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <main className="site-main" id="primary">
      {/* ══════════════════════════════
           SECTION 1: HERO BANNER
      ══════════════════════════════ */}
      <section className="bl-page-banner section-gap-x">
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0 }}>
          <video autoPlay muted loop playsInline style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.11 }}>
            <source src="/assets/video/ai4.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="row">
            <div className="col-lg-7">
              <div className="bl-breadcrumb wow fadeInUp" data-wow-delay=".2s">
                <Link href="/">Home</Link>
                <i className="tji-arrow-right" style={{ fontSize: '10px' }}></i>
                <span>Blog</span>
              </div>
              <div className="bl-hero-badge wow fadeInUp" data-wow-delay=".3s">
                <i className="fa-solid fa-pen-nib"></i>
                Insights · Tutorials · Industry News
              </div>
              <h1 className="text-anim wow fadeInUp" data-wow-delay=".4s">
                Tech Insights from<br /><span>Sri Lanka&apos;s IT Team.</span>
              </h1>
              <p className="hero-sub wow fadeInUp" style={{ textAlign: 'justify' }} data-wow-delay=".5s">
                Practical advice on IT staff augmentation, software development, data handling, offshore outsourcing, and building remote tech teams — straight from the CODEONE-X team in Colombo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════
           SECTION 2: POSTS + SIDEBAR
      ══════════════════════════════ */}
      <section className="section-gap section-gap-x">
        <div className="container">

          {/* Search + Filter */}
          <div className="row wow fadeInUp" data-wow-delay=".2s">
            <div className="col-lg-8">
              <div className="bl-search-bar">
                <div className="bl-search-input-wrap">
                  <i className="tji-search"></i>
                  <input
                    className="bl-search-input"
                    id="bl-search"
                    placeholder="Search articles…"
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
              </div>
              <div className="bl-filter-wrap">
                <button className={`bl-filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>All Posts</button>
                <button className={`bl-filter-btn ${filter === 'augmentation' ? 'active' : ''}`} onClick={() => setFilter('augmentation')}>Staff Augmentation</button>
                <button className={`bl-filter-btn ${filter === 'software' ? 'active' : ''}`} onClick={() => setFilter('software')}>Software Dev</button>
                <button className={`bl-filter-btn ${filter === 'dedicated' ? 'active' : ''}`} onClick={() => setFilter('dedicated')}>Dedicated Teams</button>
                <button className={`bl-filter-btn ${filter === 'data' ? 'active' : ''}`} onClick={() => setFilter('data')}>Data &amp; Security</button>
                <button className={`bl-filter-btn ${filter === 'industry' ? 'active' : ''}`} onClick={() => setFilter('industry')}>Industry Tips</button>
              </div>
            </div>
          </div>

          <div className="row row-gap-4">
            {/* LEFT: Posts */}
            <div className="col-lg-8">

              {/* FEATURED POST */}
              {(filter === 'all' || filter === 'augmentation') && search === '' && (
                <div className="bl-featured wow fadeInUp" data-wow-delay=".2s">
                  <div className="bl-featured-img">
                    <img alt="IT Staff Augmentation vs Dedicated Teams — Which is Right for Your Business?" src="/assets/images/cs/7.jpg" />
                    <span className="bl-featured-tag">Featured · Staff Augmentation</span>
                  </div>
                  <div className="bl-featured-body">
                    <div className="bl-post-meta">
                      <span className="bl-post-date"><i className="fa-regular fa-calendar"></i> June 10, 2025</span>
                      <span className="bl-post-read"><i className="fa-regular fa-clock"></i> 7 min read</span>
                      <span className="bl-post-author">
                        <div className="bl-post-avatar">MR</div>
                        <span className="bl-post-author-name">Madhushan Raigamage</span>
                      </span>
                    </div>
                    <h2>IT Staff Augmentation vs Dedicated Teams — Which Model is Right for Your Business?</h2>
                    <p style={{ textAlign: 'justify' }}>Choosing between adding individual developers to your team or spinning up a fully managed dedicated pod is one of the most important decisions when scaling your tech capability offshore. We break down both models with real numbers, use cases, and a decision framework you can apply today.</p>
                    <Link className="bl-read-link" href="/blog">Read Full Article <i className="tji-arrow-right"></i></Link>
                  </div>
                </div>
              )}

              {/* POST GRID */}
              <div className="row row-gap-4" id="bl-posts-grid">
                {filteredPosts.map(p => (
                  <div key={p.id} className="col-md-6 bl-post-item wow fadeInUp" data-wow-delay=".2s">
                    <div className="bl-card">
                      <div className="bl-card-img">
                        <img alt={p.title} src={p.img} />
                        <span className="bl-card-tag">{p.tag}</span>
                      </div>
                      <div className="bl-card-body">
                        <div className="bl-card-meta">
                          <span className="bl-card-date"><i className="fa-regular fa-calendar"></i> {p.date}</span>
                          <span className="bl-card-time"><i className="fa-regular fa-clock"></i> {p.time}</span>
                        </div>
                        <h3 className="bl-card-title">{p.title}</h3>
                        <p className="bl-card-desc" style={{ textAlign: 'justify' }}>{p.desc}</p>
                        <div className="bl-card-footer">
                          <div className="bl-card-author">
                            <div className="bl-card-avatar">{p.authorAvatar}</div>
                            <span className="bl-card-author-name">{p.author}</span>
                          </div>
                          <Link className="bl-card-read-link" href="/blog">Read <i className="tji-arrow-right"></i></Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              <div className="bl-pagination">
                <a className="bl-page-btn active">1</a>
                <a className="bl-page-btn">2</a>
                <a className="bl-page-btn">3</a>
                <a className="bl-page-btn wide">Next <i className="tji-arrow-right"></i></a>
              </div>

            </div>{/* /col-lg-8 */}

            {/* RIGHT: Sidebar */}
            <div className="col-lg-4 wow fadeInUp" data-wow-delay=".3s">

              {/* Newsletter */}
              <div className="bl-sidebar-card">
                <div className="bl-sidebar-title">Get <span>Updates</span> in Your Inbox</div>
                <p style={{ fontSize: '13px', color: 'var(--tj-text-2)', marginBottom: '16px', lineHeight: 1.6 }}>New articles every two weeks. No spam. Unsubscribe anytime.</p>
                <input className="bl-newsletter-input" placeholder="your@email.com" type="email" />
                <button className="tj-primary-btn w-100 justify-content-center" type="button">
                  <span className="btn-text"><span>Subscribe</span></span>
                  <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                </button>
              </div>

              {/* Popular Posts */}
              <div className="bl-sidebar-card">
                <div className="bl-sidebar-title">Popular <span>Posts</span></div>
                <div className="bl-pop-item">
                  <div className="bl-pop-img"><img alt="IT Staff Augmentation vs Dedicated Teams" src="/assets/images/cs/7.jpg" /></div>
                  <div>
                    <div className="bl-pop-title"><Link href="/blog">IT Staff Augmentation vs Dedicated Teams — Which is Right?</Link></div>
                    <div className="bl-pop-date">June 10, 2025 · 7 min</div>
                  </div>
                </div>
                <div className="bl-pop-item">
                  <div className="bl-pop-img"><img alt="Data Controller vs Data Processor" src="/assets/images/cs/3.jpg" /></div>
                  <div>
                    <div className="bl-pop-title"><Link href="/blog">Data Controller vs Data Processor — What You Need to Know</Link></div>
                    <div className="bl-pop-date">May 14, 2025 · 6 min</div>
                  </div>
                </div>
                <div className="bl-pop-item">
                  <div className="bl-pop-img"><img alt="Sri Lanka Tech Outsourcing" src="/assets/images/cs/1.jpg" /></div>
                  <div>
                    <div className="bl-pop-title"><Link href="/blog">Why Sri Lanka is Emerging as Asia&apos;s Top Tech Outsourcing Hub</Link></div>
                    <div className="bl-pop-date">Mar 20, 2025 · 6 min</div>
                  </div>
                </div>
              </div>

              {/* Categories */}
              <div className="bl-sidebar-card">
                <div className="bl-sidebar-title">Browse by <span>Category</span></div>
                <div className="bl-cat-row" onClick={() => setFilter('augmentation')}>
                  <span>IT Staff Augmentation</span><span className="bl-cat-count">3</span>
                </div>
                <div className="bl-cat-row" onClick={() => setFilter('software')}>
                  <span>Software Development</span><span className="bl-cat-count">2</span>
                </div>
                <div className="bl-cat-row" onClick={() => setFilter('dedicated')}>
                  <span>Dedicated Teams</span><span className="bl-cat-count">1</span>
                </div>
                <div className="bl-cat-row" onClick={() => setFilter('data')}>
                  <span>Data &amp; Security</span><span className="bl-cat-count">2</span>
                </div>
                <div className="bl-cat-row" onClick={() => setFilter('industry')}>
                  <span>Industry Tips</span><span className="bl-cat-count">2</span>
                </div>
              </div>

              {/* Tags */}
              <div className="bl-sidebar-card">
                <div className="bl-sidebar-title">Popular <span>Tags</span></div>
                <div className="bl-tag-cloud">
                  <span className="bl-tag" onClick={() => setSearch('PHP')}>PHP</span>
                  <span className="bl-tag" onClick={() => setSearch('React')}>React</span>
                  <span className="bl-tag" onClick={() => setSearch('Next.js')}>Next.js</span>
                  <span className="bl-tag" onClick={() => setSearch('Node.js')}>Node.js</span>
                  <span className="bl-tag" onClick={() => setSearch('MySQL')}>MySQL</span>
                  <span className="bl-tag" onClick={() => setSearch('DigitalOcean')}>DigitalOcean</span>
                  <span className="bl-tag" onClick={() => setSearch('cPanel')}>cPanel</span>
                  <span className="bl-tag" onClick={() => setSearch('GDPR')}>GDPR</span>
                  <span className="bl-tag" onClick={() => setSearch('Data Controller')}>Data Controller</span>
                  <span className="bl-tag" onClick={() => setSearch('Staff Augmentation')}>Staff Augmentation</span>
                  <span className="bl-tag" onClick={() => setSearch('Offshore Hiring')}>Offshore Hiring</span>
                  <span className="bl-tag" onClick={() => setSearch('Sri Lanka IT')}>Sri Lanka IT</span>
                  <span className="bl-tag" onClick={() => setSearch('ISO 27001')}>ISO 27001</span>
                  <span className="bl-tag" onClick={() => setSearch('Remote Teams')}>Remote Teams</span>
                </div>
              </div>

              {/* CTA */}
              <div className="bl-cta-strip">
                <h3>Ready to <span>Scale?</span></h3>
                <p>Tell us what you need and get 3 matched developer profiles in 24 hours.</p>
                <div className="bl-cta-actions">
                  <Link className="tj-primary-btn" href="/contact">
                    <span className="btn-text"><span>Get in Touch</span></span>
                    <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                  </Link>
                </div>
              </div>

            </div>{/* /sidebar */}

          </div>{/* /row */}
        </div>
      </section>
    </main>
  );
}
