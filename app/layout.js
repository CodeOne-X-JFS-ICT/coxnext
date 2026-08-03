import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Preloader from '@/components/Preloader';
import ScriptsLoader from '@/components/ScriptsLoader';
import OdometerInit from '@/components/OdometerInit';

export const metadata = {
  title: 'CODEONE-X — IT Staff Augmentation, Dedicated Teams & Software Development',
  description: "CODEONE-X — Sri Lanka's IT Staff Augmentation, Dedicated Teams & Software Development partner. Scale your tech team in 48 hours with PHP, React, Next.js & Node.js engineers.",
  keywords: 'IT staff augmentation Sri Lanka, dedicated development team Sri Lanka, software development company Colombo, hire developers Sri Lanka, PHP React Next.js Node.js development',
  icons: {
    icon: '/assets/images/fav.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="no-js">
      <head>
        <link href="/assets/css/bootstrap.min.css" rel="stylesheet" />
        <link href="/assets/css/font-awesome-pro.min.css" rel="stylesheet" />
        <link href="/assets/css/animate.min.css" rel="stylesheet" />
        <link href="/assets/css/bexon-icons.css" rel="stylesheet" />
        <link href="/assets/css/nice-select.css" rel="stylesheet" />
        <link href="/assets/css/swiper.min.css" rel="stylesheet" />
        <link href="/assets/css/venobox.min.css" rel="stylesheet" />
        <link href="/assets/css/odometer-theme-default.css" rel="stylesheet" />
        <link href="/assets/css/meanmenu.css" rel="stylesheet" />
        <link href="/assets/css/main.css?v2" rel="stylesheet" />
        <link href="/assets/css/theme-dark.css?v3" rel="stylesheet" />
        <link href="/assets/css/custom-pages.css" rel="stylesheet" />
      </head>
      <body>
        <div className="body-overlay"></div>
        <Preloader />
        <OdometerInit />
        <div id="smooth-wrapper">
          <div id="smooth-content">
            <Header />
            <main>{children}</main>
            <Footer />
          </div>
        </div>
        <ScriptsLoader />
      </body>
    </html>
  );
}
