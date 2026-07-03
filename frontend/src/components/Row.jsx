import TitleCard from './TitleCard';

export default function Row({ heading, titles, onSelect }) {
  if (!titles?.length) return null;

  return (
    <div className="px-4 md:px-12 mb-8">
      <h2 className="text-lg md:text-xl font-semibold mb-3">{heading}</h2>
      <div className="flex gap-3 overflow-x-scroll scrollbar-hide pb-2">
        {titles.map((t) => (
          <TitleCard key={t.id} title={t} onClick={onSelect} />
        ))}
      </div>
    </div>
  );
}