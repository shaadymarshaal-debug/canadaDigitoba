import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';

const NAV_LINKS = [
  { label: 'Home',        to: '/',             end: true },
  { label: 'Immigration', to: '/immigration' },
  { label: 'Contact Us',  to: '/contact-us'  },
];

export default function AppNavbar() {
  const [scrolled,  setScrolled]  = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 56);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <Navbar
      expand="lg"
      fixed="top"
      expanded={expanded}
      onToggle={setExpanded}
      className={`cd-navbar${scrolled ? ' scrolled' : ''}`}
    >
      <Container>
        <Navbar.Brand as={Link} to="/" onClick={() => setExpanded(false)}>
          🍁 Canada<span>Digitoba</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-nav" />

        <Navbar.Collapse id="main-nav">
          <Nav className="ms-auto align-items-lg-center gap-1">
            {NAV_LINKS.map(({ label, to, end }) => (
              <Nav.Link
                key={to}
                as={NavLink}
                to={to}
                end={end}
                onClick={() => setExpanded(false)}
              >
                {label}
              </Nav.Link>
            ))}
            <Button
              as={Link}
              to="/contact-us"
              variant="primary"
              size="sm"
              className="btn-cta ms-lg-2 mt-2 mt-lg-0"
              onClick={() => setExpanded(false)}
            >
              Book Consultation
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
