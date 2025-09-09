const AnimeList = ({ animeList, setSelected }) => {
  return (
    <div id="search-results">
      <ul className="flex flex-col space-y-2 font-bold rounded-3xl p-2" id="listing">
        {animeList.map((anime, index) => (
          <li
            key={index}
            className="bg-white rounded-xl p-2 text-blue-800 underline cursor-pointer"
            onClick={() => setSelected(anime)}
          >
            {anime.title}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AnimeList;
