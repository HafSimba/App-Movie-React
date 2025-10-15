import './App.css';
import Header from './components/Header';
import HeroMedia from './components/HeroMedia';

function App() {
  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <HeroMedia sectionTitle="Trending movies" mediaType="movie" />
        <HeroMedia sectionTitle="Trending series" mediaType="series" />
        <HeroMedia sectionTitle="Ultime uscite movie" mediaType="movie" />
        <HeroMedia sectionTitle="Movie più votati" mediaType="movie" />
      </main>
    </div>
  );
}

export default App;