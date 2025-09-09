const AnimeDetails = ({ selected }) => {
  if (!selected) return null;

  return (
    <div className="flex flex-col space-y-4 bg-yellow-100 rounded-xl p-4 items-center">
      <img
        src={selected?.images?.jpg?.image_url || "/fallback.png"}
        alt={selected?.title || "Anime Image"}
        className="border-2 border-violet-800 my-4 rounded-3xl w-64"
      />
      {[
        { label: "Title", value: `${selected?.title_english || "No English Title"}, Japanese title: ${selected?.title || "Unknown"}` },
        { label: "Background", value: selected?.background || "No background available." },
        { label: "Total Episodes", value: selected?.episodes ?? "N/A" },
        { label: "Average Duration (per eps)", value: selected?.duration || "N/A" },
        { label: "Description", value: selected?.synopsis || "No synopsis available." },
        { label: "Rated", value: selected?.rating || "Unrated" },
        { label: "Release", value: selected?.year || "Unknown" },
      ].map((item, idx) => (
        <div key={idx} className="bg-white rounded-3xl p-2 w-full max-w-2xl">
          <label className="font-mono font-bold text-4xl bg-violet-100 rounded-3xl px-2">
            {item.label}:
          </label>
          <p className="text-2xl">{item.value}</p>
        </div>
      ))}
    </div>
  );
};

export default AnimeDetails;
