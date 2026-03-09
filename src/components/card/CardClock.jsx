import { FaLocationDot } from "react-icons/fa6";
import { IoMdSunny } from "react-icons/io";
import { useState, useEffect } from "react";

const PRAYERS = [
  { name: "Subuh", key: "subuh" },
  { name: "Dzuhur", key: "dzuhur" },
  { name: "Asar", key: "ashar" },
  { name: "Maghrib", key: "maghrib" },
  { name: "Isya", key: "isya" },
];

export default function CardClock({ location = "Kab. Bogor", schedule }) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const getNextPrayer = (now) => {
    if (!schedule) return { name: "--", time: "--:--" };

    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    for (let i = 0; i < PRAYERS.length; i++) {
      const prayer = PRAYERS[i];
      const timeStr = schedule[prayer.key];
      if (!timeStr) continue;

      const parts = timeStr.split(":");
      const hours = parseInt(parts[0], 10);
      const minutes = parseInt(parts[1], 10);
      const prayerMinutes = hours * 60 + minutes;

      if (prayerMinutes > currentMinutes) {
        const time12 = new Date();
        time12.setHours(hours, minutes, 0, 0);
        return { name: prayer.name, time: formatTime(time12) };
      }
    }

    const subuhStr = schedule["subuh"];
    if (subuhStr) {
      const parts = subuhStr.split(":");
      const hours = parseInt(parts[0], 10);
      const minutes = parseInt(parts[1], 10);
      const time12 = new Date();
      time12.setHours(hours, minutes, 0, 0);
      return { name: "Subuh", time: formatTime(time12) };
    }

    return { name: "Subuh", time: "--:--" };
  };

  const nextPrayer = getNextPrayer(currentTime);

  return (
    <div className="bg-[#fafafa] text-center w-max mx-auto py-4 px-18 rounded-[25px] shadow-lg absolute left-1/2 -translate-x-1/2 -translate-y-1/2">
      <div className="flex items-center justify-center gap-2">
        <FaLocationDot className="inline text-[#1F2933] text-xl" />
        <p className="text-sm text-[#1F2933] font-medium">{location}</p>
      </div>
      <h1 className="text-[64px] text-[#1F2933] font-semibold">
        {formatTime(currentTime)}
      </h1>
      <div className="flex items-center justify-center gap-2 bg-[#CCFFD2] w-max mx-auto px-3 py-1 rounded-full">
        <IoMdSunny className="inline text-[#0C6700] text-xl" />
        <p className="text-sm text-[#0C6700] font-medium">
          {nextPrayer.name} at {nextPrayer.time}
        </p>
      </div>
    </div>
  );
}
