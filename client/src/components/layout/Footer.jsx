import { Link } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';

const NAV = [
  { label: 'Home', to: '/' },
  { label: 'Immigration Programs', to: '/immigration' },
  { label: 'Contact Us', to: '/contact-us' },
];

const PROGRAMS = [
  'Express Entry', 'Family Sponsorship', 'Study Permit',
  'Work Permit', 'Provincial Nominee', 'Business Immigration',
];

export default function AppFooter() {
  return (
    <footer className="cd-footer text-white">
      <Container className="py-5">
        <Row className="g-4">

          {/* Brand */}
          <Col lg={4}>
            <div className="cd-footer-brand mb-2">🍁 Canada<span>Digitoba</span></div>
            <p className="cd-footer-tagline mt-2">
              Top-rated immigration experts helping you build your future in Canada with personalised, professional guidance.
            </p>
            <div className="d-flex gap-2 mt-3">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="cd-social-ig"
                aria-label="Follow us on Instagram"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
                <span>Instagram</span>
              </a>
            </div>
          </Col>

          {/* Navigate */}
          <Col sm={6} lg={2}>
            <div className="cd-footer-heading">Navigate</div>
            {NAV.map(l => <Link key={l.to} to={l.to}>{l.label}</Link>)}
          </Col>

          {/* Programs */}
          <Col sm={6} lg={2}>
            <div className="cd-footer-heading">Programs</div>
            {PROGRAMS.map(p => <Link key={p} to="/immigration">{p}</Link>)}
          </Col>

          {/* Contact */}
          <Col lg={4}>
            <div className="cd-footer-heading">Contact</div>
            <address style={{ fontStyle: 'normal' }}>
              <a href="#">2980 Drew Rd, mississauga, ON L4T4E5, Canada</a>
              <a href="tel:+16474906993">+1-647-490-6993</a>
              <a href="mailto:office@canadadigitoba.com">office@canadadigitoba.com</a>
            </address>
          </Col>

        </Row>
      </Container>

      <div className="cd-footer-bottom">
        <Container>
          <div className="d-flex flex-wrap justify-content-between align-items-center py-3 gap-2">
            <span>© {new Date().getFullYear()} CanadaDigitoba. All rights reserved.</span>
            <div className="d-flex gap-3">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms & Conditions</a>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}
