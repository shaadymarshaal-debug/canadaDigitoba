import { Link } from 'react-router-dom';
import { Container, Row, Col, Button } from 'react-bootstrap';
import ConsultationForm from '../forms/ConsultationForm';

const STATS = [
  { value: '15,000+', label: 'Successful Applications' },
  { value: '98%',     label: 'Client Satisfaction'     },
  { value: '80+',     label: 'Immigration Programs'    },
  { value: '10+',     label: 'Years of Experience'     },
];

export default function HeroSection() {
  return (
    <section className="cd-hero">
      <Container className="py-5">
        <Row className="align-items-center g-5 py-4">

          {/* Left — copy */}
          <Col lg={6} className="text-white">
            <span className="cd-hero-tag">Trusted Since 2014</span>
            <h1 className="cd-hero-title mt-2 mb-3">
              Your Trusted Partner for a{' '}
              <em>Successful Immigration</em> to Canada
            </h1>
            <p className="cd-hero-sub mb-4">
              Proven by thousands of successful applications. Expert guidance from CICC-regulated consultants at every step of your journey.
            </p>
            <div className="d-flex gap-3 flex-wrap mb-5">
              <Button as={Link} to="/contact-us" variant="primary" size="lg" className="fw-600 px-4">
                Book a Free Consultation
              </Button>
              <Button as={Link} to="/immigration" variant="outline-light" size="lg" className="fw-600 px-4">
                Explore Programs
              </Button>
            </div>

            {/* Stats row */}
            <div className="d-flex flex-wrap gap-4 pt-4" style={{ borderTop: '1px solid rgba(255,255,255,.12)' }}>
              {STATS.map((s, i) => (
                <div key={s.label} className="d-flex align-items-center gap-3">
                  <div className="cd-hero-stat">
                    <strong>{s.value}</strong>
                    <small>{s.label}</small>
                  </div>
                  {i < STATS.length - 1 && <div className="cd-stat-divider d-none d-sm-block" style={{ width: 1, height: 36, background: 'rgba(255,255,255,.15)' }} />}
                </div>
              ))}
            </div>
          </Col>

          {/* Right — consultation form */}
          <Col lg={6}>
            <ConsultationForm dark />
          </Col>

        </Row>
      </Container>
    </section>
  );
}
