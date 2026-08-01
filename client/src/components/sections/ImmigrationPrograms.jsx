import { Container, Row, Col, Accordion } from 'react-bootstrap';
import SectionHeader from '../ui/SectionHeader';

/* ── data ── */
const MAIN = [
  {
    id: 'express-entry',
    title: 'Immigrate Through Express Entry',
    body: (
      <>
        <p>Express Entry is the flagship pathway to Canadian permanent residence for skilled workers, managing three federal programs:</p>
        <ul>
          <li>Federal Skilled Worker Program (FSWP)</li>
          <li>Federal Skilled Trades Program (FSTP)</li>
          <li>Canadian Experience Class (CEC)</li>
        </ul>
        <p className="mt-2 mb-0">Candidates are ranked by the Comprehensive Ranking System (CRS) and the highest-scoring candidates receive Invitations to Apply (ITA) in periodic draws.</p>
      </>
    ),
  },
  {
    id: 'business',
    title: 'Business Immigration Program',
    body: (
      <>
        <p>Designed for entrepreneurs, investors, and self-employed individuals who wish to contribute to the Canadian economy:</p>
        <ul>
          <li>Start-Up Visa Program</li>
          <li>Self-Employed Persons Program</li>
          <li>Provincial Business Streams</li>
        </ul>
      </>
    ),
  },
  {
    id: 'family',
    title: 'Family Sponsorship Program',
    body: (
      <>
        <p>Canadian citizens and permanent residents can sponsor eligible family members to come to Canada as permanent residents:</p>
        <ul>
          <li>Spousal or common-law partner sponsorship</li>
          <li>Parents and Grandparents Program (PGP)</li>
          <li>Dependent children sponsorship</li>
        </ul>
      </>
    ),
  },
  {
    id: 'study',
    title: 'Study In Canada as an International Student',
    body: (
      <>
        <p>A Canadian study permit allows international students to study at Designated Learning Institutions (DLIs):</p>
        <ul>
          <li>Post-Graduation Work Permit (PGWP) after graduation</li>
          <li>Pathway to PR via Canadian Experience Class</li>
          <li>On-campus or off-campus work while studying</li>
        </ul>
      </>
    ),
  },
];

const QUEBEC = [
  {
    id: 'quebec',
    title: 'The Quebec Selected Skills Program',
    body: <p className="mb-0">Quebec operates its own immigration system. The Quebec Skilled Worker Program (QSWP) selects candidates meeting the province's specific labour market needs. If selected, applicants apply to IRCC for a Certificat de sélection du Québec (CSQ).</p>,
  },
];

const PROVINCES = [
  { id: 'ab', title: 'Alberta — AINP' },
  { id: 'bc', title: 'British Columbia — BC PNP' },
  { id: 'mb', title: 'Manitoba — MPNP' },
  { id: 'nb', title: 'New Brunswick — NBPNP' },
  { id: 'nl', title: 'Newfoundland & Labrador — NLPNP' },
  { id: 'nt', title: 'Northwest Territories — NTNP' },
  { id: 'ns', title: 'Nova Scotia — NSNP' },
  { id: 'on', title: 'Ontario — OINP' },
  { id: 'pe', title: 'PEI — PNP' },
  { id: 'sk', title: 'Saskatchewan — SINP' },
  { id: 'yk', title: 'Yukon — YPNP' },
  { id: 'at', title: 'Atlantic Immigration Program' },
];

function ProgramAccordion({ items }) {
  return (
    <Accordion className="cd-accordion">
      {items.map(item => (
        <Accordion.Item key={item.id} eventKey={item.id}>
          <Accordion.Header>{item.title}</Accordion.Header>
          <Accordion.Body>{item.body ?? (
            <>
              <p>This provincial nominee program selects candidates who wish to settle and work in the province. A provincial nomination adds <strong>600 CRS points</strong>, virtually guaranteeing an ITA in the next Express Entry draw.</p>
              <ul>
                <li>Enhanced stream (aligned with Express Entry)</li>
                <li>Base stream (outside Express Entry)</li>
                <li>Employer-driven streams</li>
              </ul>
            </>
          )}</Accordion.Body>
        </Accordion.Item>
      ))}
    </Accordion>
  );
}

export default function ImmigrationPrograms() {
  return (
    <>
      {/* Federal Programs */}
      <section className="cd-section cd-section-gray">
        <Container>
          <SectionHeader badge="Federal Programs" title="The Different Canada Immigration Programs" />
          <ProgramAccordion items={MAIN} />
        </Container>
      </section>

      {/* Quebec */}
      <section className="cd-section">
        <Container>
          <SectionHeader badge="Quebec Programs" title="Other Canada Immigration Programs" />
          <ProgramAccordion items={QUEBEC} />
        </Container>
      </section>

      {/* PNP */}
      <section className="cd-section cd-section-gray">
        <Container>
          <SectionHeader
            badge="Provincial Programs"
            title="Provincial Nominee Programs"
            subtitle="Those who did not qualify through the federal program can still apply under the PNP. Each province targets specific occupations and skill sets."
          />
          <Row className="g-3">
            <Col lg={8}>
              <ProgramAccordion items={PROVINCES} />
            </Col>
            <Col lg={4}>
              <div className="cd-req-aside">
                <span className="cd-badge mb-2 d-inline-block" style={{ background: 'rgba(255,107,132,.15)', color: '#ff6b84' }}>Pro Tip</span>
                <h3 className="mb-3">Provincial Nomination = 600 CRS Points</h3>
                <p>A provincial nomination adds 600 points to your Comprehensive Ranking System (CRS) score — virtually guaranteeing an Invitation to Apply (ITA) in the next Express Entry draw.</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}
