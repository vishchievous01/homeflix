export default function Hero({ title, onPlay }) {
  if (!title) return null;

  return (
    <div className="relative w-full h-[60vh] md:h-[80vh] mb-6">
      <img
        src={title.banner || title.poster}
        alt={title.name}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-black/40" />
      <div className="absolute bottom-16 left-4 md:left-12 max-w-xl">
        <h1 className="text-3xl md:text-5xl font-bold mb-3">{title.name}</h1>
        <p className="hidden md:block text-gray-200 mb-4 line-clamp-3">{title.description}</p>
        <button
          onClick={() => onPlay(title)}
          className="bg-white text-black px-6 py-2 rounded font-semibold flex items-center gap-2 hover:bg-gray-200"
        >
          ▶ Play
        </button>
      </div>
    </div>
  );
}