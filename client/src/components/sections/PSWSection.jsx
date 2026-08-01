import { Link } from 'react-router-dom';
import { Container, Row, Col, Button } from 'react-bootstrap';
import SectionHeader from '../ui/SectionHeader';

const PSW_FACTS = [
  { icon: '🏥', title: 'High Demand',         desc: 'Canada needs 100,000+ PSWs by 2026. Hospitals, LTCHs, and home-care agencies are actively hiring internationally.' },
  { icon: '📜', title: 'PSW Courses',          desc: 'Accredited PSW programs run 6–12 months at Ontario colleges. Graduates qualify for a Post-Graduation Work Permit (PGWP).' },
  { icon: '🍁', title: 'Work Permit → PR',     desc: 'PSW workers with Canadian experience qualify for Express Entry (CEC) or the Ontario Immigrant Nominee Program (OINP).' },
  { icon: '💰', title: 'Competitive Salary',   desc: 'PSWs in Canada earn $18–$24/hr. With overtime and differential pay, annual income regularly exceeds $45,000 CAD.' },
];

const PSW_STEPS = [
  { num: '01', title: 'Eligibility Assessment', desc: 'Our experts review your education, language scores (CLB 4+), and health-care background to confirm PSW pathway eligibility.' },
  { num: '02', title: 'PSW Course Enrolment',   desc: 'We guide you to accredited Ontario PSW programs — in-person or online — approved by the Ontario Community Support Association.' },
  { num: '03', title: 'Work Permit Application', desc: 'After course completion, apply for a PGWP or employer-specific LMIA work permit. We handle the full application.' },
  { num: '04', title: 'Permanent Residency',     desc: 'Build Canadian work experience and apply for PR through Express Entry CEC or OINP Health Care stream within 12–24 months.' },
];

export default function PSWSection() {
  return (
    <section className="cd-section" id="psw-canada" aria-label="PSW Canada Immigration">
      <Container>

        {/* Header */}
        <Row className="justify-content-center text-center mb-5">
          <Col lg={8}>
            <span className="cd-badge">PSW Canada</span>
            <h2 className="cd-section-title display-font mt-1" style={{ fontSize: 'clamp(1.6rem,3.5vw,2.4rem)' }}>
              Personal Support Worker (PSW) Courses &amp; Immigration to Canada
            </h2>
            <p className="cd-section-sub mt-2 mx-auto">
              Canada's healthcare sector is facing a critical PSW shortage. Qualified Personal Support Workers from India, Nigeria, the Philippines, and across the world can obtain a Canadian work permit, complete a PSW course, and transition to permanent residency — all with CanadaDigitoba's expert guidance.
            </p>
          </Col>
        </Row>

        {/* Why PSW */}
        <Row className="g-4 mb-5">
          {PSW_FACTS.map(f => (
            <Col key={f.title} sm={6} lg={3}>
              <div className="cd-feature h-100 d-flex gap-3 align-items-start p-3" style={{ background: '#fff', border: '1.5px solid #e9ecef', borderRadius: 10 }}>
                <span style={{ fontSize: '1.8rem', flexShrink: 0 }}>{f.icon}</span>
                <div>
                  <div className="cd-feature-title mb-1">{f.title}</div>
                  <p className="cd-feature-desc mb-0">{f.desc}</p>
                </div>
              </div>
            </Col>
          ))}
        </Row>

        {/* Step-by-step */}
        <div className="cd-psw-steps p-4 p-lg-5 rounded-3 mb-4" style={{ background: 'linear-gradient(135deg, var(--cd-navy-dark) 0%, var(--cd-navy) 100%)' }}>
          <Row className="justify-content-center text-center mb-4">
            <Col lg={7}>
              <h3 className="display-font fw-800 text-white" style={{ fontSize: 'clamp(1.2rem,2.5vw,1.7rem)' }}>
                How to Immigrate to Canada as a PSW — 4 Steps
              </h3>
              <p style={{ color: 'rgba(255,255,255,.7)', fontSize: '.9rem' }}>
                From PSW course enrolment to Canadian permanent residency, we manage every step.
              </p>
            </Col>
          </Row>
          <Row className="g-4">
            {PSW_STEPS.map(s => (
              <Col key={s.num} sm={6} lg={3}>
                <div style={{ background: 'rgba(255,255,255,.06)', border: '1px solid rgba(255,255,255,.1)', borderRadius: 10, padding: '1.5rem' }}>
                  <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '2rem', fontWeight: 900, color: 'var(--cd-red)', lineHeight: 1, marginBottom: '.5rem' }}>{s.num}</div>
                  <div style={{ fontWeight: 700, color: '#fff', fontSize: '.95rem', marginBottom: '.5rem' }}>{s.title}</div>
                  <p style={{ color: 'rgba(255,255,255,.65)', fontSize: '.82rem', lineHeight: 1.75, marginBottom: 0 }}>{s.desc}</p>
                </div>
              </Col>
            ))}
          </Row>
          <div className="text-center mt-4">
            <Button as={Link} to="/contact-us" variant="primary" size="lg" className="fw-600 px-5">
              Start My PSW Immigration Journey
            </Button>
          </div>
        </div>

        {/* SEO keyword paragraph */}
        <Row className="justify-content-center">
          <Col lg={10}>
            <p className="text-muted text-center" style={{ fontSize: '.85rem', lineHeight: 1.9 }}>
              CanadaDigitoba helps internationally trained Personal Support Workers with <strong>PSW course Canada</strong> enrolment,{' '}
              <strong>Canada work permit for PSW</strong> applications, and pathways to <strong>Canada permanent residency for healthcare workers</strong>.
              Whether you are searching for <strong>PSW jobs in Canada for immigrants</strong>, <strong>how to become a PSW in Canada</strong>,
              or <strong>PSW immigration programs</strong>, our CICC-regulated consultants provide end-to-end support.
            </p>
          </Col>
        </Row>

      </Container>
    </section>
  );
}
