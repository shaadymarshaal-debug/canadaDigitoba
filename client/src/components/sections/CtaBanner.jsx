import { Link } from 'react-router-dom';
import { Container, Row, Col, Button } from 'react-bootstrap';

export default function CtaBanner({
  title  = 'Your Successful Immigration Is Our Top Priority',
  sub    = 'We built CanadaDigitoba on providing fast-track solutions for a permanent or temporary life in Canada. Let\'s start today.',
  btnLabel = 'Book Your Free Call',
  btnTo    = '/contact-us',
}) {
  return (
    <section className="cd-cta-banner py-5">
      <Container>
        <Row className="align-items-center gy-4">
          <Col lg={8}>
            <h2 className="cd-cta-title mb-2" style={{ fontSize: 'clamp(1.4rem,3vw,2rem)' }}>{title}</h2>
            <p className="cd-cta-sub mb-0">{sub}</p>
          </Col>
          <Col lg={4} className="text-lg-end">
            <Button as={Link} to={btnTo} variant="outline-light" size="lg" className="fw-600 px-4">
              {btnLabel}
            </Button>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
