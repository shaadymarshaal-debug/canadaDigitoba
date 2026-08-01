import { Container, Row, Col } from 'react-bootstrap';
import ContactForm from '../forms/ContactForm';
import SectionHeader from '../ui/SectionHeader';

const OFFICES = [
  {
    icon: '🍁',
    label: 'Canadian Office',
    address: '2980 Drew Rd, mississauga, ON L4T4E5, Canada',
    phones: ['+1-647-490-6993', '+1-647-945-6690 (registered clients only)'],
    email: 'office@canadadigitoba.com',
  },
  {
    icon: 'IN',
    label: 'Indian Office',
    address: 'Chambers Mall, 256, Rash Behari Avenue, Shantipally, Shanti Pally, Sector B, Sector E, East Kolkata Township, Kolkata',
    phones: ['+44-204-586-1683'], 
    email: 'india@canadadigitoba.com',
  },
];

export default function ContactMain() {
  return (
    <section className="cd-section">
      <Container>
        <Row className="g-5 align-items-start">

          {/* Form */}
          <Col lg={7}>
            <SectionHeader
              badge="Get In Touch"
              title="Send Us a Message"
              subtitle="Fill out the form and one of our certified immigration experts will get back to you within 24 hours."
            />
            <ContactForm />
          </Col>

          {/* Sidebar */}
          <Col lg={5}>
            <div className="d-flex flex-column gap-3" style={{ position: 'sticky', top: 88 }}>

              {/* Book a call */}
              <div className="cd-call-card">
                <h5 className="mb-2">Prefer to Talk?</h5>
                <p className="mb-3">Book a phone consultation directly with one of our immigration experts — no obligation, completely free.</p>
                <a href="tel:+16474906993" className="btn btn-light fw-600 w-100 py-2" style={{ color: 'var(--cd-red)' }}>
                  📞 Book a Call
                </a>
              </div>

              {/* Offices */}
              {OFFICES.map(o => (
                <div key={o.label} className="cd-office-card">
                  <div className="d-flex align-items-center gap-2 mb-3">
                    <span style={{ fontSize: '1.4rem' }}>{o.icon}</span>
                    <div className="cd-office-title">{o.label}</div>
                  </div>
                  <address className="cd-office-body" style={{ fontStyle: 'normal' }}>
                    <p className="mb-2">{o.address}</p>
                    {o.phones.map(p => <p key={p} className="mb-1"><a href={`tel:${p.replace(/[^+\d]/g, '')}`}>{p}</a></p>)}
                    <p className="mb-0"><a href={`mailto:${o.email}`}>{o.email}</a></p>
                  </address>
                </div>
              ))}

            </div>
          </Col>

        </Row>
      </Container>
    </section>
  );
}
