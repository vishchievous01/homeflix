import { useEffect, useState } from 'react';
import { getTitles, getTitleDetail } from './api';
import Row from './components/Row';
import Hero from './components/Hero';
import Player from './components/Player';
import Login from './components/Login';

function App() {
  const [titles, setTitles] = useState([]);
  const [playingEpisode, setPlayingEpisode] = useState(null);
  const [isAuthed, setIsAuthed] = useState(!!localStorage.getItem('access'));

  useEffect(() => {
    if (isAuthed) {
      getTitles().then((res) => setTitles(res.data));
    }
  }, [isAuthed]);

  const movies = titles.filter((t) => t.content_type === 'movie');
  const series = titles.filter((t) => t.content_type === 'series');
  const heroTitle = titles[0];

  const handlePlay = async (title) => {
    const res = await getTitleDetail(title.id);
    const firstEpisode = res.data.episodes?.[0];
    if (firstEpisode?.hls_path) {
      setPlayingEpisode(firstEpisode);
    } else {
      alert('No playable episode for this title yet');
    }
  };

  if (!isAuthed) {
    return <Login onLogin={() => setIsAuthed(true)} />;
  }

  return (
    <div className="min-h-screen bg-[#141414]">
      <nav className="fixed top-0 w-full px-4 md:px-12 py-4 text-2xl font-bold text-red-600 z-20 bg-gradient-to-b from-black/80 to-transparent">
        HomeFlix
      </nav>

      <Hero title={heroTitle} onPlay={handlePlay} />

      <Row heading="Movies" titles={movies} onSelect={handlePlay} />
      <Row heading="Series" titles={series} onSelect={handlePlay} />

      <Player episode={playingEpisode} onClose={() => setPlayingEpisode(null)} />
    </div>
  );
}

export default App;