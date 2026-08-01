import SEOMeta            from '../components/ui/SEOMeta';
import HeroSection        from '../components/sections/HeroSection';
import ServicesSection    from '../components/sections/ServicesSection';
import AboutSection       from '../components/sections/AboutSection';
import PSWSection         from '../components/sections/PSWSection';
import TestimonialsSection from '../components/sections/TestimonialsSection';
import BlogSection        from '../components/sections/BlogSection';
import FAQSection         from '../components/sections/FAQSection';
import CtaBanner          from '../components/sections/CtaBanner';
import { FAQ_ITEMS }      from '../components/sections/FAQSection';

const ORG_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'CanadaDigitoba',
  url: 'https://www.canadadigitoba.com',
  logo: 'https://www.canadadigitoba.com/logo.png',
  description: 'Top-rated Canada immigration consultancy specialising in Express Entry, PSW courses, study permits, work permits and permanent residency.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '2980 Drew Rd',
    addressLocality: 'Mississauga',
    addressRegion: 'ON',
    postalCode: 'L4T 4E5',
    addressCountry: 'CA',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+1-647-490-6993',
    contactType: 'customer service',
    areaServed: 'CA',
    availableLanguage: 'English',
  },
  sameAs: ['https://www.instagram.com/canadadigitoba/'],
};

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ITEMS.map(f => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

export default function Home() {
  return (
    <>
      <SEOMeta
        title="Canada Immigration Experts | PSW Courses, Study &amp; Work Permits"
        description="CanadaDigitoba — top-rated Canada immigration consultancy. Expert guidance on Express Entry, PSW courses Canada, study permits, work permits, visit Canada visas, and permanent residency. Free consultation."
        keywords="canada immigration, canada immigration consultant, PSW courses Canada, personal support worker Canada, study in Canada, visit Canada, work permit Canada, express entry Canada, canada permanent residency, PSW immigration Canada"
        canonical="/"
        schema={[ORG_SCHEMA, FAQ_SCHEMA]}
      />
      <main>
        <HeroSection />
        <ServicesSection />
        <PSWSection />
        <AboutSection />
        <TestimonialsSection />
        <FAQSection />
        <BlogSection />
        <CtaBanner />
      </main>
    </>
  );
}
