import { Container, Row, Col } from 'react-bootstrap';
import ServiceCard from '../ui/ServiceCard';
import SectionHeader from '../ui/SectionHeader';

const SERVICES = [
  {
    icon: '💼',
    title: 'Work in Canada',
    desc: 'Canada welcomes skilled workers with high salaries and excellent conditions. Explore work permit options across every province.',
  },
  {
    icon: '🏡',
    title: 'Live in Canada',
    desc: 'One of the best immigration destinations in the world. Learn about 80+ programs — from Express Entry to Provincial Nominees.',
  },
  {
    icon: '✈️',
    title: 'Work & Travel',
    desc: "Thousands visit Canada through IEC and working holiday programs each year. Enjoy Canada's beauty while building your career.",
  },
  {
    icon: '🎓',
    title: 'Study in Canada',
    desc: 'Canada welcomes hundreds of thousands of international students. Start or continue your education at world-class institutions.',
  },
];

export default function ServicesSection() {
  return (
    <section className="cd-section">
      <Container>
        <SectionHeader
          badge="What We Offer"
          title="Find Your Path to Canada"
          subtitle="Whether you want to work, live, study, or travel, our certified experts design a personalised strategy that fits your unique profile."
        />
        <Row className="g-4">
          {SERVICES.map(s => (
            <Col key={s.title} sm={6} lg={3}>
              <ServiceCard {...s} />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
