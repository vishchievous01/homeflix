export default function TitleCard({ title, onClick }) {
  return (
    <div
      onClick={() => onClick(title)}
      className="relative flex-shrink-0 w-40 md:w-52 cursor-pointer transition-transform duration-200 hover:scale-105 hover:z-10"
    >
      <img
        src={title.poster}
        alt={title.name}
        className="w-full h-60 md:h-72 object-cover rounded-md shadow-lg"
      />
      <p className="mt-1 text-sm text-gray-200 truncate">{title.name}</p>
    </div>
  );
}