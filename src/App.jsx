import './App.css'
import { useState } from "react";
import SearchBar from './components/SearchBar.jsx';
import AnimeList from './components/AnimeList.jsx';
import AnimeDetails from './components/AnimeDetails.jsx';

function App() {
  const [query, setQuery] = useState("");
  const [animeList, setAnimeList] = useState([]);
  const [selected, setSelected] = useState(null);

  const searchAnime = async () => {
    if (!query.trim()) {
      alert("Please enter a search term!");
      return;
    }
    const url = `https://api.jikan.moe/v4/anime?q=${encodeURIComponent(query)}&limit=10`;
    const res = await fetch(url);
    const data = await res.json();
    setAnimeList(data.data);
    setSelected(null);
  }

  return (
    <div className="min-h-screen bg-gray-200 p-4">
      <SearchBar query={query} setQuery={setQuery} searchAnime={searchAnime} />
      <AnimeList animeList={animeList} setSelected={setSelected} />
      <AnimeDetails selected={selected} />
    </div>
  );
}

export default App;
