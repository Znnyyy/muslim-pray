export default function SchedulePray({ jadwal }) {
  const jadwalArray = Array.isArray(jadwal)
    ? jadwal
    : Object.values(jadwal || {});

  if (jadwalArray.length === 0) {
    return (
      <div className="text-center text-gray-400 py-10">
        Memuat jadwal bulanan...
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl">
      <table className="w-full border-none text-sm">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-3 text-left">Tanggal</th>
            <th className="p-3">Imsak</th>
            <th className="p-3">Subuh</th>
            <th className="p-3">Dzuhur</th>
            <th className="p-3">Asar</th>
            <th className="p-3">Maghrib</th>
            <th className="p-3">Isya</th>
          </tr>
        </thead>
        <tbody>
          {jadwalArray.map((hari, index) => (
            <tr key={index} className="text-center odd:bg-gray-100 even:bg-white">
              <td className="p-3 text-left">{hari.tanggal}</td>
              <td className="p-3">{hari.imsak}</td>
              <td className="p-3">{hari.subuh}</td>
              <td className="p-3">{hari.dzuhur}</td>
              <td className="p-3">{hari.ashar}</td>
              <td className="p-3">{hari.maghrib}</td>
              <td className="p-3">{hari.isya}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}