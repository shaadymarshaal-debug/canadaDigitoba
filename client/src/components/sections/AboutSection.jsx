import { Link } from 'react-router-dom';
import { Container, Row, Col, Button } from 'react-bootstrap';
import SectionHeader from '../ui/SectionHeader';

const FEATURES = [
  { icon: '🔒', title: 'Secure & Confidential',  desc: 'Your documents and personal data are protected with enterprise-grade security.' },
  { icon: '📍', title: 'Real-Time Tracking',      desc: 'Monitor your application status at every stage through our client portal.' },
  { icon: '👨‍⚖️', title: 'CICC-Regulated',         desc: 'All consultants are licensed and regulated by the CICC for your protection.' },
  { icon: '⚡', title: 'Fast-Track Solutions',     desc: 'We streamline every step so your application moves through the system efficiently.' },
];

export default function AboutSection() {
  return (
    <section className="cd-section cd-section-gray">
      <Container>
        <Row className="align-items-center g-5">

          {/* Text */}
          <Col lg={5}>
            <SectionHeader
              badge="About CanadaDigitoba"
              title="Top-Rated Experts for Immigration to Canada"
            />
            <p className="cd-section-sub mb-3">
              We provide immigration consultancy backed by years of experience helping people across 40+ countries successfully immigrate to Canada.
            </p>
            <p className="cd-section-sub mb-4">
              Our passionate experts remove the stress of immigration by guiding you through every step — from eligibility assessment to final PR approval.
            </p>
            <Button as={Link} to="/contact-us" variant="primary" className="fw-600 px-4 py-2">
              Get Expert Advice
            </Button>
          </Col>

          {/* Feature grid */}
          <Col lg={7}>
            <Row className="g-3">
              {FEATURES.map(f => (
                <Col key={f.title} sm={6}>
                  <div className="cd-feature d-flex gap-3 h-100">
                    <span className="cd-feature-icon">{f.icon}</span>
                    <div>
                      <div className="cd-feature-title mb-1">{f.title}</div>
                      <p className="cd-feature-desc mb-0">{f.desc}</p>
                    </div>
                  </div>
                </Col>
              ))}
            </Row>
          </Col>

        </Row>
      </Container>
    </section>
  );
}
