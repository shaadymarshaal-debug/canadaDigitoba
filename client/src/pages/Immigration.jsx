import { Link } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import SEOMeta             from '../components/ui/SEOMeta';
import SectionHeader       from '../components/ui/SectionHeader';
import ImmigrationPrograms from '../components/sections/ImmigrationPrograms';
import PSWSection          from '../components/sections/PSWSection';
import RequirementsSection from '../components/sections/RequirementsSection';
import FAQSection          from '../components/sections/FAQSection';
import CtaBanner           from '../components/sections/CtaBanner';

const PAGE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Canada Immigration Programs | Express Entry, PSW, Study Permit, Work Permit',
  description: 'Complete guide to Canada immigration programs in 2026 — Express Entry, PSW courses, Provincial Nominee Programs, Family Sponsorship, Study Permit, and Work Permit. Expert guidance by CanadaDigitoba.',
  url: 'https://www.canadadigitoba.com/immigration',
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home',        item: 'https://www.canadadigitoba.com/' },
      { '@type': 'ListItem', position: 2, name: 'Immigration', item: 'https://www.canadadigitoba.com/immigration' },
    ],
  },
};

const HIGHLIGHTS = [
  { icon: '🌍', label: '80+ Programs',     sub: 'Federal & Provincial pathways'     },
  { icon: '⚡', label: 'Fast Processing',  sub: 'Express Entry draws every 2 weeks' },
  { icon: '🛡️', label: 'CICC Licensed',   sub: 'Regulated immigration consultants' },
  { icon: '🏥', label: 'PSW Specialists',  sub: 'Healthcare worker immigration'     },
];

const PSW_FAQ = [
  {
    q: 'What is a PSW course in Canada and how long does it take?',
    a: 'A Personal Support Worker (PSW) course in Canada is an accredited program offered by Ontario colleges and private career colleges. Full-time programs run 6–8 months; accelerated options can be completed in as few as 4 months. The curriculum covers personal care, dementia care, palliative care, and medication management. Graduates receive a PSW certificate recognised province-wide.',
  },
  {
    q: 'Which provinces have the best PSW immigration programs?',
    a: 'Ontario leads Canada in PSW demand, with the OINP Health Care stream specifically targeting PSWs. British Columbia (BC PNP Health Authority stream), Alberta (AINP), and Nova Scotia (NSNP) also actively recruit PSWs. Our consultants match you to the province with the best fit for your profile.',
  },
  {
    q: 'Can I immigrate to Canada with a PSW certificate from my home country?',
    a: 'A foreign PSW certificate alone is not sufficient for Canadian immigration — you will need an Educational Credential Assessment (ECA) and, in most cases, will be required to complete (or bridge into) a Canadian PSW course to meet regulatory requirements. CanadaDigitoba guides you through the bridging process and work permit application.',
  },
  {
    q: 'How do I get a study permit to study PSW in Canada?',
    a: 'To study PSW in Canada, you need a study permit. Requirements include an acceptance letter from a Designated Learning Institution (DLI) offering a PSW program, proof of tuition funds, a clean criminal record, and language test results (IELTS/CELPIP). CanadaDigitoba prepares the complete study permit application to maximise approval.',
  },
];

export default function Immigration() {
  return (
    <>
      <SEOMeta
        title="Canada Immigration Programs 2026 | Express Entry, PSW Courses, Study &amp; Work Permit"
        description="Explore all Canada immigration programs in 2026 — Express Entry, PSW courses Canada, Provincial Nominee Programs (PNP), Family Sponsorship, Study Permit, Work Permit, and Visitor Visa. Free expert assessment by CanadaDigitoba."
        keywords="canada immigration programs, express entry canada, PSW courses canada, personal support worker immigration canada, study permit canada, work permit canada, visit canada visa, provincial nominee program, canada permanent residency 2026, PSW jobs canada immigrants"
        canonical="/immigration"
        schema={PAGE_SCHEMA}
      />
      <main>

        {/* ── Page Hero ── */}
        <section className="cd-page-hero" aria-label="Canada Immigration Programs">
          <Container>
            <nav className="cd-breadcrumb mb-3" aria-label="breadcrumb">
              <Link to="/">Home</Link><span>›</span><span>Immigration</span>
            </nav>
            <h1 style={{ fontSize: 'clamp(1.8rem,5vw,3rem)' }}>
              Canada Immigration Programs 2026:<br />
              Express Entry, PSW, Study &amp; Work Permits
            </h1>
            <p className="mt-3" style={{ color: 'rgba(255,255,255,.78)', maxWidth: 660, lineHeight: 1.8 }}>
              Explore every pathway to live, work, study, or visit Canada. From PSW courses and Express Entry to Provincial Nominee Programs — our CICC-regulated experts find the route that fits your profile.
            </p>
          </Container>
        </section>

        {/* ── Intro ── */}
        <section className="cd-section" aria-label="What is Canada Permanent Residency">
          <Container>
            <Row className="g-5 align-items-start">
              <Col lg={7}>
                <SectionHeader badge="Permanent Residency" title="What is Canada's Permanent Residency?" />
                <p className="cd-section-sub mb-3">
                  Canada permanent residency (PR) gives you the right to live, work, and study anywhere in Canada and enjoy most rights of a Canadian citizen. The Canadian government grants PR through the <strong>Economic Class</strong> (skilled workers, PSW healthcare workers, business immigrants) and the <strong>Family Class</strong> (sponsorship).
                </p>
                <p className="cd-section-sub mb-3">
                  Whether you want to <strong>immigrate to Canada as a PSW</strong>, a skilled worker through <strong>Express Entry</strong>, or as an <strong>international student</strong>, Canada offers more than 80 immigration pathways.
                </p>
                <p className="cd-section-sub mb-0">
                  Canada also welcomes millions of temporary residents each year to <strong>visit Canada</strong> as tourists, <strong>study in Canada</strong> on study permits, and <strong>work in Canada</strong> through employer-specific or open work permits.
                </p>
              </Col>
              <Col lg={5}>
                <Row className="g-3">
                  {HIGHLIGHTS.map(h => (
                    <Col key={h.label} xs={6}>
                      <div className="cd-highlight">
                        <div className="cd-highlight-icon mb-2">{h.icon}</div>
                        <strong>{h.label}</strong>
                        <span>{h.sub}</span>
                      </div>
                    </Col>
                  ))}
                </Row>
              </Col>
            </Row>
          </Container>
        </section>

        {/* ── Programs accordion ── */}
        <ImmigrationPrograms />

        {/* ── PSW dedicated section ── */}
        <PSWSection />

        {/* ── Requirements ── */}
        <RequirementsSection />

        {/* ── PSW-specific FAQ ── */}
        <FAQSection items={PSW_FAQ} />

        {/* ── Bottom CTA ── */}
        <CtaBanner
          title="Start Your Canada Immigration Journey Today"
          sub="Get a free expert assessment — whether you're applying through Express Entry, a PSW course pathway, study permit, or family sponsorship."
          btnLabel="Book Free Consultation"
        />

      </main>
    </>
  );
}
