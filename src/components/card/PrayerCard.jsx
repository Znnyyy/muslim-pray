const LABEL = {
  subuh: "Subuh",
  dzuhur: "Dzuhur",
  ashar: "Asar",
  maghrib: "Maghrib",
  isya: "Isya",
};

function getNextPrayerKey(schedule) {
  if (!schedule) return null;

  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  const order = ["subuh", "dzuhur", "ashar", "maghrib", "isya"];

  for (let i = 0; i < order.length; i++) {
    const key = order[i];
    const timeStr = schedule[key];
    if (!timeStr) continue;

    const parts = timeStr.split(":");
    const hours = parseInt(parts[0], 10);
    const minutes = parseInt(parts[1], 10);
    const prayerMinutes = hours * 60 + minutes;

    if (prayerMinutes > currentMinutes) {
      return key;
    }
  }

  return "subuh";
}

export default function PrayerCard({ cards, schedule }) {
  const nextKey = getNextPrayerKey(schedule);

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
      {cards.map((card) => {
        const isNext = card === nextKey;
        return (
          <div
            key={card}
            className={
              isNext
                ? "bg-[#1F2933] rounded-xl shadow p-5 text-center"
                : "bg-white rounded-xl shadow p-5 text-center"
            }
          >
            <h3 className={isNext ? "font-semibold text-white" : "font-semibold text-gray-700"}>
              {LABEL[card]}
            </h3>
            <p className={isNext ? "text-xl font-bold mt-2 text-white" : "text-xl font-bold mt-2 text-gray-900"}>
              {schedule ? schedule[card] ?? "--:--" : "..."}
            </p>
          </div>
        );
      })}
    </div>
  );
}