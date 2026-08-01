import { Container, Row, Col } from 'react-bootstrap';
import TestimonialCard from '../ui/TestimonialCard';
import SectionHeader from '../ui/SectionHeader';

const TESTIMONIALS = [
  { name: 'Amara O.',  country: 'Nigeria',      type: 'Express Entry',    text: 'CanadaDigitoba made the entire process seamless. I received my PR within 8 months!',               rating: 5 },
  { name: 'Rajiv S.',  country: 'India',         type: 'Work Permit',      text: 'Their team was professional and kept me updated every step of the way. Highly recommend!',         rating: 5 },
  { name: 'Maria L.',  country: 'Philippines',   type: 'Family Sponsorship', text: 'I sponsored my parents and CanadaDigitoba handled everything perfectly. Thank you!',             rating: 5 },
  { name: 'Carlos M.', country: 'Brazil',        type: 'Study Permit',     text: 'Got my study permit approved on the first try. The experts really know their stuff.',              rating: 5 },
];

export default function TestimonialsSection() {
  return (
    <section className="cd-section">
      <Container>
        <SectionHeader
          badge="Success Stories"
          title="Clients Who Made It to Canada"
          subtitle="Real stories from real people who trusted CanadaDigitoba to guide their Canadian immigration journey."
        />
        <Row className="g-4">
          {TESTIMONIALS.map(t => (
            <Col key={t.name} sm={6} lg={3}>
              <TestimonialCard {...t} />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
