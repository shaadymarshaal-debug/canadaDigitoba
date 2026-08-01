import { Container, Row, Col, Accordion } from 'react-bootstrap';
import SectionHeader from '../ui/SectionHeader';

/* FAQ data doubles as JSON-LD FAQPage schema — exported for reuse */
export const FAQ_ITEMS = [
  {
    q: 'How can I immigrate to Canada in 2026?',
    a: 'The fastest route to Canada immigration in 2026 is Express Entry — a points-based system managing the Federal Skilled Worker Program (FSWP), Federal Skilled Trades Program (FSTP), and Canadian Experience Class (CEC). Provincial Nominee Programs (PNPs) and Family Sponsorship are also popular pathways. Book a free consultation with CanadaDigitoba to identify your best route.',
  },
  {
    q: 'What is a PSW and how do PSW courses help with Canada immigration?',
    a: 'A Personal Support Worker (PSW) provides personal care to elderly and disabled individuals in homes, hospitals, and long-term care homes. Completing an accredited PSW course in Canada (typically 6–12 months at an Ontario college) earns you a Post-Graduation Work Permit (PGWP), after which you can gain Canadian work experience and apply for permanent residency through Express Entry or the OINP Health Care stream.',
  },
  {
    q: 'Can I visit Canada and then apply to stay permanently?',
    a: 'Yes. Visitors to Canada can switch to a study or work permit status from within Canada in many cases, though this depends on your country of citizenship and the specific program. Our experts help you map the right Visit Canada → Study/Work → PR pathway without risking your status.',
  },
  {
    q: 'How do I get a Canada study permit?',
    a: 'To get a Canada study permit you need an acceptance letter from a Designated Learning Institution (DLI), proof of funds, a clean criminal record, and language test results. Processing takes 4–12 weeks. CanadaDigitoba prepares a complete, error-free application to maximise your approval chances.',
  },
  {
    q: 'What are the language requirements for Canada immigration?',
    a: 'Most Canadian immigration programs require language test results — IELTS or CELPIP for English, TEF Canada or TCF Canada for French. Express Entry requires a minimum CLB 7 for FSWP and CLB 5 for FSTP. PSW applicants typically need CLB 4+. We help you prepare and select the right test.',
  },
  {
    q: 'How long does it take to get Canada permanent residency?',
    a: 'Express Entry draws happen every two weeks and IRCC targets a 6-month processing time for complete applications. Provincial Nominee Programs (PNPs) may take 12–18 months end-to-end. PSW workers typically reach PR within 18–24 months of starting a PSW course in Canada.',
  },
  {
    q: 'What is the PSW work permit pathway for healthcare workers in Canada?',
    a: 'International healthcare workers can obtain a Canada work permit through an LMIA (Labour Market Impact Assessment) supported by a Canadian employer, or by completing a PSW course at a Canadian college and receiving a Post-Graduation Work Permit (PGWP). Both pathways lead to Canadian PR through Express Entry or the OINP Health Care stream.',
  },
];

export default function FAQSection({ items = FAQ_ITEMS }) {
  return (
    <section className="cd-section cd-section-gray" id="faq" aria-label="Frequently Asked Questions">
      <Container>
        <Row className="justify-content-center">
          <Col lg={9}>
            <SectionHeader
              badge="FAQ"
              title="Frequently Asked Questions About Canada Immigration"
              subtitle="Answers to the most common questions about immigrating to Canada, PSW courses, study permits, and work permits."
              center
            />
            <Accordion className="cd-accordion">
              {items.map((item, i) => (
                <Accordion.Item key={i} eventKey={String(i)}>
                  <Accordion.Header>{item.q}</Accordion.Header>
                  <Accordion.Body>{item.a}</Accordion.Body>
                </Accordion.Item>
              ))}
            </Accordion>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
