export default function CardList({ data, onSelectCity }) {
  if (data.length === 0) return null;

  return (
    <div>
      {data.map((item) => (
        <div
          key={item.id}
          className="flex justify-between bg-[#fafafa] shadow-lg mt-8 px-5 py-6 rounded-xl"
        >
          <div>
            <h1 className="text-xl font-semibold">{item.lokasi}</h1>
            <p className="text-gray-600 mt-2">Lihat Jadwal Sholat</p>
          </div>
          <button
            className="bg-[#1F2933] text-white px-4 py-2 rounded-lg mt-4 hover:bg-[#0C6700] transition-colors"
            onClick={() => onSelectCity(item)}
          >
            Selengkapnya
          </button>
        </div>
      ))}
    </div>
  );
}