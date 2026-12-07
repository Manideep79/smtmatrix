import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Markets from './components/Markets';
import HowItWorks from './components/HowItWorks';
import Technology from './components/Technology';
import BuiltForTraders from './components/BuiltForTraders';
import DemoCTA from './components/DemoCTA';
import FAQ from './components/FAQ';
import ImportantInfo from './components/ImportantInfo';
import Contact from './components/Contact';
import Footer from './components/Footer';
import {
  AboutPage,
  NotFoundPage,
  PageCallout,
  PageIntro,
  PrivacyPolicyPage,
  RiskDisclaimerPage,
  TermsOfServicePage,
  ThankYouPage,
} from './components/Pages';

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const routePages = {
    '/features': {
      title: 'Features',
      description: 'Explore the software capabilities that support transparent, rule-based trading automation.',
      Component: Features,
    },
    '/markets': {
      title: 'Markets',
      description: 'Explore Forex, Crypto, NIFTY, BANKNIFTY, and custom strategy integration possibilities.',
      Component: Markets,
    },
    '/how-it-works': {
      title: 'How It Works',
      description: 'A practical five-step path from strategy requirements to a tested software workflow.',
      Component: HowItWorks,
    },
    '/technology': {
      title: 'Technology',
      description: 'Learn about the web, backend, database, API, and deployment technologies used by SMTMATRIX.',
      Component: Technology,
    },
    '/faq': {
      title: 'Frequently Asked Questions',
      description: 'Answers about software capabilities, supported integrations, and trading risk.',
      Component: FAQ,
    },
  };
  const page = routePages[path];

  return (
    <div className="min-h-screen bg-[#050b18] text-slate-100">
      <Navbar />
      <main>
        {path === '/' && (
          <>
            <Hero />
            <Features />
            <Markets />
            <HowItWorks />
            <Technology />
            <BuiltForTraders />
            <DemoCTA />
            <FAQ />
            <ImportantInfo />
            <Contact />
          </>
        )}
        {page && (
          <>
            <PageIntro title={page.title} description={page.description} />
            <page.Component />
            <PageCallout />
          </>
        )}
        {path === '/demo' && <DemoCTA headingLevel="h1" />}
        {path === '/contact' && <Contact headingLevel="h1" />}
        {path === '/about' && <AboutPage />}
        {path === '/privacy-policy' && <PrivacyPolicyPage />}
        {path === '/terms-of-service' && <TermsOfServicePage />}
        {path === '/risk-disclaimer' && <RiskDisclaimerPage />}
        {path === '/thank-you' && <ThankYouPage />}
        {!page &&
          ![
            '/',
            '/demo',
            '/contact',
            '/about',
            '/privacy-policy',
            '/terms-of-service',
            '/risk-disclaimer',
            '/thank-you',
          ].includes(path) && <NotFoundPage />}
      </main>
      <Footer />
    </div>
  );
}
