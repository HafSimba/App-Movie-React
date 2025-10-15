import './HeroMedia.css';
import CardMedia from './CardMedia';

interface HeroMediaProps {
  sectionTitle?: string;
  mediaType?: 'movie' | 'series';
}

function HeroMedia({ sectionTitle = 'Sezione Media', mediaType = 'movie' }: HeroMediaProps) {
  return (
    <section className="hero-media">
      <h2 className="hero-media-title">{sectionTitle}</h2>
      <div className="hero-media-grid">
        <CardMedia type={mediaType} />
        <CardMedia type={mediaType} />
        <CardMedia type={mediaType} />
        <CardMedia type={mediaType} />
      </div>
    </section>
  );
}

export default HeroMedia;