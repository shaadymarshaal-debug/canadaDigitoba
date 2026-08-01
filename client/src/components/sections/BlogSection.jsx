import { Container, Row, Col } from 'react-bootstrap';
import BlogCard from '../ui/BlogCard';
import SectionHeader from '../ui/SectionHeader';

const POSTS = [
  { category: 'Immigration to Canada', title: 'Express Entry Draw: Latest Results & What They Mean for You',       excerpt: 'The latest Express Entry draw has been announced. Find out the minimum CRS score and how to improve your profile.',      date: 'Jul 28, 2026' },
  { category: 'Work in Canada',         title: 'Top 10 In-Demand Jobs for Foreign Workers in Canada (2026)',        excerpt: "Canada's labour market is booming. Discover which sectors are hiring and how you can qualify for a work permit.",         date: 'Jul 20, 2026' },
  { category: 'Study in Canada',        title: 'How to Get a Canadian Study Permit: Step-by-Step Guide',           excerpt: 'Our experts break down the study permit process, required documents, and key deadlines for international students.',     date: 'Jul 12, 2026' },
  { category: 'Family Sponsorship',     title: 'Sponsoring Your Parents to Canada: Everything You Need to Know',   excerpt: 'The Parents and Grandparents Program (PGP) is one of the most sought-after pathways. Learn eligibility and timelines.', date: 'Jul 5, 2026'  },
];

export default function BlogSection() {
  return (
    <section className="cd-section cd-section-gray">
      <Container>
        <SectionHeader
          badge="Immigration News"
          title="Latest Updates & Tips"
          subtitle="Expert immigration advice, program updates, and success guides from the CanadaDigitoba team."
        />
        <Row className="g-4">
          {POSTS.map(p => (
            <Col key={p.title} sm={6} lg={3}>
              <BlogCard {...p} />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
