const SearchBar = ({ query, setQuery, searchAnime }) => {
  return (
    <div className="mb-6">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for an anime..."
        className="p-2 border-2 border-blue-700 text-xl rounded-xl"
      />
      <button
        onClick={searchAnime}
        className="bg-white rounded-xl p-1 border border-black ml-2 w-[6vw]"
      >
        Search
        <img
          className="inline-block w-[20px] h-[20px] ml-1 mt-[-6px]"
          src="search_icon.png"
          alt="Search"
        />
      </button>
      <img
        className="w-[16vw] h-[28vh] inline-block ml-60 mt-[-70px]"
        src="/Anime.png"
        alt="Anime logo"
      />
    </div>
  );
};

export default SearchBar;
