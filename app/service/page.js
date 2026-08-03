import Link from 'next/link';

export const metadata = {
  title: 'CodeOne-X - IT Services',
  description: 'Explore CodeOne-X services: IT Staff Augmentation, Dedicated Teams, and Custom Software Development.',
};

export default function ServicePage() {
  return (
    <main id="primary" className="site-main">
      <div className="space-for-header"></div>
      
      {/* Breadcrumb Section */}
      <section className="tj-page-header section-gap-x">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="tj-page-header-content text-center">
                <h1 className="tj-page-title">Service</h1>
                <div className="tj-page-link">
                  <span><i className="tji-home"></i></span>
                  <span><Link href="/">Home</Link></span>
                  <span><i className="tji-arrow-right"></i></span>
                  <span><span>Service</span></span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="page-header-overlay" data-bg-image="/assets/images/shape/pheader-overlay.webp"></div>
      </section>

      {/* Service Section */}
      <section className="h5-service-section overflow-hidden section-gap">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="sec-heading-wrap style-3">
                <span className="sub-title wow fadeInUp" data-wow-delay=".3s"><i className="tji-box"></i>Our Services</span>
                <div className="heading-wrap-content">
                  <div className="sec-heading style-3">
                    <h2 className="sec-title text-anim">Our Services</h2>
                  </div>
                  <div className="btn-area wow fadeInUp" data-wow-delay=".8s">
                    <Link className="tj-primary-btn" href="/contact">
                      <span className="btn-text"><span>Explore More</span></span>
                      <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="container">
          <div className="row row-gap-4">
            <div className="col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".4s">
              <div className="service-item style-6" style={{ background: 'var(--tj-color-theme-bg)', padding: '30px', borderRadius: '12px', border: '1px solid var(--tj-color-border-1)' }}>
                <h4 className="title"><Link href="/it-staff-augmentation">IT Staff Augmentation</Link></h4>
                <div className="service-icon" style={{ fontSize: '36px', color: 'var(--tj-brand-orange)', margin: '16px 0' }}>
                  <i className="tji-service-1"></i>
                </div>
                <div className="service-content">
                  <p className="desc" style={{ textAlign: 'justify' }}>Through our IT staffing services, we provide your organization with additional resources to work on-site or remotely to scale your business operations quickly and efficiently. Our augmentation service is designed to meet the unique needs of your business.</p>
                  <Link className="text-btn" href="/it-staff-augmentation">
                    <span className="btn-text"><span>Learn More</span></span>
                    <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".6s">
              <div className="service-item style-6" style={{ background: 'var(--tj-color-theme-bg)', padding: '30px', borderRadius: '12px', border: '1px solid var(--tj-color-border-1)' }}>
                <h4 className="title"><Link href="/dedicated-teams">Dedicated Teams</Link></h4>
                <div className="service-icon" style={{ fontSize: '36px', color: 'var(--tj-brand-orange)', margin: '16px 0' }}>
                  <i className="tji-service-2"></i>
                </div>
                <div className="service-content">
                  <p className="desc" style={{ textAlign: 'justify' }}>We offer dedicated personal teams who can work exclusively on clients particular projects. Understanding that every business has unique requirements, we maintain bench staff to ensure committed outcomes.</p>
                  <Link className="text-btn" href="/dedicated-teams">
                    <span className="btn-text"><span>Learn More</span></span>
                    <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Investors Section */}
      <section className="tj-pricing-section-2 section-top-gap section-gap">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="sec-heading text-center wow fadeInUp" data-wow-delay=".3s">
                <span className="sub-title"><i className="tji-box"></i>Our People</span>
                <h2 className="sec-title">We Are Investors in <span>People.</span></h2>
                <p className="mt-3" style={{ color: 'var(--tj-text-2)', maxWidth: '650px', margin: '0 auto' }}>We invest in our people by providing them with the best training and development opportunities. Our goal is to create a culture of learning and development where our employees can thrive.</p>
              </div>
            </div>
          </div>
          <div className="row row-gap-4 mt-4">
            <div className="col-xl-4 col-md-6">
              <div className="pricing-box wow fadeInUp" data-wow-delay=".5s" style={{ background: 'var(--tj-color-theme-bg)', padding: '30px', borderRadius: '12px', border: '1px solid var(--tj-color-border-1)', height: '100%' }}>
                <div className="pricing-header">
                  <h4 className="package-name">Training and Development</h4>
                  <div className="package-desc mt-3">
                    <p style={{ color: 'var(--tj-text-2)', fontSize: '13px' }}>We offer online courses and on-the-job training to help our employees grow and develop their skills, providing access to the latest tools and technologies.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-md-6">
              <div className="pricing-box active wow fadeInUp" data-wow-delay=".7s" style={{ background: 'var(--tj-color-theme-bg)', padding: '30px', borderRadius: '12px', border: '1px solid var(--tj-brand-orange)', height: '100%' }}>
                <div className="pricing-header">
                  <h4 className="package-name">Employee Engagement</h4>
                  <div className="package-desc mt-3">
                    <p style={{ color: 'var(--tj-text-2)', fontSize: '13px' }}>We encourage open communication, collaboration, and offer employee benefits and perks to keep our teams motivated and engaged.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-4 col-md-6">
              <div className="pricing-box wow fadeInUp" data-wow-delay=".9s" style={{ background: 'var(--tj-color-theme-bg)', padding: '30px', borderRadius: '12px', border: '1px solid var(--tj-color-border-1)', height: '100%' }}>
                <div className="pricing-header">
                  <h4 className="package-name">Career Growth</h4>
                  <div className="package-desc mt-3">
                    <p style={{ color: 'var(--tj-text-2)', fontSize: '13px' }}>We provide opportunities for taking on new challenges, responsibilities, and ongoing coaching to advance long-term careers.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
