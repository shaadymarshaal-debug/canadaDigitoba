import { Container, Row, Col } from 'react-bootstrap';
import SectionHeader from '../ui/SectionHeader';

const TEAM = [
  { initials: 'SM', name: 'Sarah Mitchell', title: 'Senior Immigration Consultant', exp: '12 years', spec: 'Express Entry & PNP'   },
  { initials: 'DC', name: 'David Chen',     title: 'Immigration Lawyer',            exp: '9 years',  spec: 'Business Immigration'  },
  { initials: 'PS', name: 'Priya Sharma',   title: 'Immigration Consultant',        exp: '7 years',  spec: 'Family Sponsorship'    },
];

export default function TeamSection() {
  return (
    <section className="cd-section">
      <Container>
        <SectionHeader
          badge="Our Team"
          title="Meet Our Certified Immigration Experts"
          subtitle="Licensed, experienced, and dedicated to making your Canadian immigration journey as smooth as possible."
          center
        />
        <Row className="g-4 justify-content-center">
          {TEAM.map(m => (
            <Col key={m.name} sm={6} lg={4}>
              <div className="cd-team-card">
                <div className="cd-team-avatar">{m.initials}</div>
                <div className="cd-team-name mb-1">{m.name}</div>
                <div className="cd-team-title mb-3">{m.title}</div>
                <div className="cd-team-meta d-flex flex-column gap-1">
                  <span>⏱ {m.exp} experience</span>
                  <span>📌 {m.spec}</span>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
