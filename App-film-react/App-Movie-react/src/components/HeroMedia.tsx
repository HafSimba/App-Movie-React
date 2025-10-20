import './HeroMedia.css';
import CardMedia from './CardMedia';

interface HeroMediaProps {
  sectionTitle?: string;
  type?: 'movie' | 'series';
}

function HeroMedia({ sectionTitle = 'Sezione Media', type = 'movie' }: HeroMediaProps) {
  return (
    <section className="hero-media">
      <h2 className="hero-media-title">{sectionTitle}</h2>
      <div className="hero-media-grid">
        <CardMedia type={type} />
        <CardMedia type={type}>
          {({ type: mediaType, data }: any) => (
            <div className="card-media custom">
              <div className="card-image">
                <img src={data.backdropPath} alt={mediaType === 'movie' ? (data as any).title : (data as any).name} />
                <div className="card-rating">{data.voteAverage}</div>
              </div>
              <div className="card-content">
                <h3 className="card-title">{mediaType === 'movie' ? (data as any).title : (data as any).name}</h3>
                <p className="card-genres">{data.genres}</p>
              </div>
            </div>
          )}
        </CardMedia>
        <CardMedia type={type} />
        <CardMedia type={type} />
      </div>
    </section>
  );
}

export default HeroMedia;