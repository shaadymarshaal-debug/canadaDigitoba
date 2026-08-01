import { Link } from 'react-router-dom';
import { Container, Row, Col, Button } from 'react-bootstrap';
import SectionHeader from '../ui/SectionHeader';

const REQS = [
  'Valid language test results (IELTS, CELPIP, or TEF Canada)',
  'Minimum one year of skilled work experience (or a valid job offer)',
  'Education credentials assessment (ECA) for foreign degrees',
  'Sufficient settlement funds to support yourself and your family',
  'Clean criminal record — police clearance certificate required',
];

export default function RequirementsSection() {
  return (
    <section className="cd-section">
      <Container>
        <Row className="g-5 align-items-start">

          <Col lg={7}>
            <SectionHeader
              badge="Eligibility"
              title="General Requirements for Any Immigration Program"
            />
            <p className="cd-section-sub mb-4">
              Not all profiles qualify for every program. Some are better suited for Express Entry while others fit Provincial Nominee Programs. These are the baseline requirements.
            </p>
            <div className="d-flex flex-column gap-3">
              {REQS.map(r => (
                <div key={r} className="cd-req-item">
                  <div className="cd-req-check">✓</div>
                  <span>{r}</span>
                </div>
              ))}
            </div>
          </Col>

          <Col lg={5}>
            <div className="cd-req-aside">
              <span className="cd-badge mb-2 d-inline-block" style={{ background: 'rgba(255,107,132,.15)', color: '#ff6b84' }}>Free Assessment</span>
              <h3 className="mb-3">Not Sure Which Program Fits You?</h3>
              <p className="mb-4">Our CICC-regulated experts will assess your profile and match you to the best pathway — completely free of charge.</p>
              <Button as={Link} to="/contact-us" variant="primary" className="w-100 fw-600 py-2">
                Request Free Assessment
              </Button>
            </div>
          </Col>

        </Row>
      </Container>
    </section>
  );
}
