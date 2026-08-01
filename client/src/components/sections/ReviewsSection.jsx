import { Container, Row, Col } from 'react-bootstrap';
import TestimonialCard from '../ui/TestimonialCard';
import SectionHeader from '../ui/SectionHeader';

const REVIEWS = [
  { name: 'Emmanuel K.', country: 'Ghana',        type: 'Work Permit',      rating: 5, text: 'The team at CanadaDigitoba was incredibly responsive and professional. My work permit was approved in record time. I highly recommend their services to anyone looking to move to Canada.' },
  { name: 'Sofia R.',    country: 'Spain',         type: 'Express Entry',    rating: 5, text: 'From the initial consultation to receiving my PR card, CanadaDigitoba guided me every step of the way. They made what seemed impossible feel completely achievable.'                        },
  { name: 'James T.',    country: 'South Africa',  type: 'Family Sponsorship', rating: 5, text: 'I sponsored my wife and children through CanadaDigitoba. The process was smooth and transparent. They truly care about their clients and their success.'                                },
];

export default function ReviewsSection() {
  return (
    <section className="cd-section cd-section-gray">
      <Container>
        <SectionHeader
          badge="Client Reviews"
          title="Get to Know Us from the Reviews of Our Successful Clients"
          center
        />
        <Row className="g-4">
          {REVIEWS.map(r => (
            <Col key={r.name} md={4}>
              <TestimonialCard {...r} />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
