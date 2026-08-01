import { Link } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import SEOMeta       from '../components/ui/SEOMeta';
import ContactMain   from '../components/sections/ContactMain';
import ReviewsSection from '../components/sections/ReviewsSection';
import TeamSection   from '../components/sections/TeamSection';

const PAGE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contact CanadaDigitoba – Canada Immigration Experts',
  description: 'Book a free consultation with CanadaDigitoba\'s CICC-regulated Canada immigration experts. Get personalised advice on Express Entry, PSW courses, study permits, work permits, and permanent residency.',
  url: 'https://www.canadadigitoba.com/contact-us',
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home',       item: 'https://www.canadadigitoba.com/' },
      { '@type': 'ListItem', position: 2, name: 'Contact Us', item: 'https://www.canadadigitoba.com/contact-us' },
    ],
  },
};

export default function ContactUs() {
  return (
    <>
      <SEOMeta
        title="Contact Canada Immigration Experts | Free Consultation"
        description="Contact CanadaDigitoba for a free Canada immigration consultation. Our CICC-regulated experts advise on Express Entry, PSW courses Canada, study permits, work permits, visit Canada visas, and permanent residency. Offices in Canada and India."
        keywords="canada immigration consultant contact, free canada immigration consultation, PSW immigration expert canada, study in canada consultant, work permit canada expert, visit canada visa help, canadadigitoba contact"
        canonical="/contact-us"
        schema={PAGE_SCHEMA}
      />
      <main>

        {/* ── Page Hero ── */}
        <section className="cd-page-hero" aria-label="Contact CanadaDigitoba">
          <Container>
            <nav className="cd-breadcrumb mb-3" aria-label="breadcrumb">
              <Link to="/">Home</Link><span>›</span><span>Contact Us</span>
            </nav>
            <h1 style={{ fontSize: 'clamp(2rem,6vw,3.8rem)' }}>Contact Us</h1>
            <p className="mt-3" style={{ color: 'rgba(255,255,255,.78)', maxWidth: 560, lineHeight: 1.8 }}>
              Speak with a CICC-regulated Canada immigration expert about Express Entry, PSW courses, study permits, work permits, or a visitor visa. First consultation is always free.
            </p>
          </Container>
        </section>

        <ContactMain />
        <ReviewsSection />
        <TeamSection />

      </main>
    </>
  );
}
