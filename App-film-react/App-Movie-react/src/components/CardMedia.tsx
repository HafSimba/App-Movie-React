import './CardMedia.css';

type MediaType = 'movie' | 'series';

interface MovieData {
  backdropPath: string;
  title: string;
  voteAverage: number;
  overview: string;
  genres: string;
  runtime: number;
}

interface SeriesData {
  backdropPath: string;
  name: string;
  voteAverage: number;
  overview: string;
  genres: string;
  numberOfSeasons: number;
}

export type CardMediaShared = {
  backdropPath: string;
  voteAverage: number;
  overview: string;
  genres: string;
};

export type CardMediaProps = {
  type?: MediaType;
  children?:
    | React.ReactNode
    | ((args: { type: MediaType; data: MovieData | SeriesData }) => React.ReactNode);
};

function CardMedia({ type = 'movie', children }: CardMediaProps) {
  // Dati statici per movie
  const movieData: MovieData = {
    backdropPath: 'https://via.placeholder.com/300x450/333/fff?text=Movie+Poster',
    title: 'Il Grande Film',
    voteAverage: 8.5,
    overview: 'Una storia avvincente che tiene lo spettatore incollato allo schermo dall\'inizio alla fine.',
    genres: 'Azione, Avventura, Drammatico',
    runtime: 142
  };

  // Dati statici per serie
  const seriesData: SeriesData = {
    backdropPath: 'https://via.placeholder.com/300x450/444/fff?text=Series+Poster',
    name: 'La Grande Serie',
    voteAverage: 9.2,
    overview: 'Una serie televisiva epica che esplora temi profondi attraverso personaggi complessi.',
    genres: 'Drama, Fantasy, Thriller',
    numberOfSeasons: 5
  };

  const data = type === 'movie' ? movieData : seriesData;

if (typeof children === 'function') {
    return <>{(children as (args: { type: MediaType; data: MovieData | SeriesData }) => React.ReactNode)({ type, data })}</>;
  }

  const title = type === 'movie' ? (movieData.title as string) : (seriesData.name as string);

  return (
    <div className="card-media">
      <div className="card-image">
        <img src={seriesData.backdropPath} alt={title} />
        <div className="card-rating">{data.voteAverage}</div>
      </div>
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <div className="card-meta">
          <span className="card-seasons">{seriesData.numberOfSeasons} stagioni</span>
        </div>
        <p className="card-genres">{data.genres}</p>
        <p className="card-overview">{data.overview}</p>
      </div>
    </div>
  );
}

export default CardMedia;