import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useContent } from '../content/ContentContext';
import PageHero from '../components/PageHero';
import CtaBand from '../components/CtaBand';
import FramerMarqueeCarousel from '../components/FramerMarqueeCarousel';
import './Services.css';

export default function Services() {
  const { services: servicesData } = useContent();
  const [searchParams] = useSearchParams();
  const requested = searchParams.get('service');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [requested]);

  return (
    <div className="services-page">
      <PageHero
        title="What I"
        accent="Do"
        subtitle="Web, mobile, QA, databases, and SEO."
      />

      <div className="services-carousel-wrap">
        <FramerMarqueeCarousel
          title={<>My <strong>Services.</strong></>}
          subtitle="Practical digital solutions built for results."
          direction="left"
          items={servicesData.map(s => ({
            id: s.id,
            title: s.title,
            tag: s.tag,
            description: s.details || s.summary,
            image: s.image,
            detailLink: `/contact?service=${s.id}`,
            ctaText: 'Request Service'
          }))}
        />
      </div>

      <div className="container" style={{ paddingBottom: '5rem', maxWidth: '1240px', margin: '0 auto', paddingLeft: '1.5rem', paddingRight: '1.5rem' }}>
        <CtaBand
          title="Not sure which service you need?"
          text="Tell me about your business and I will recommend the simplest way to get results."
        />
      </div>
    </div>
  );
}
