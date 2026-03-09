import PrayerCard from "../components/card/PrayerCard";
import SchedulePray from "../components/SchedulePray";
import CardClock from "../components/card/CardClock";
import { useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Time() {
  const location = useLocation();
  const { selectedCity, cityId } = location.state || {
    selectedCity: "Kab. Bogor",
    cityId: "7e7757b1e12abcb736ab9a754ffb617a",
  };

  const [schedule, setSchedule] = useState(null);
  const [jadwal, setJadwal] = useState([]);

  useEffect(() => {
    if (!cityId) return;
    getSchedule();
    getMonthlySchedule();
  }, [cityId]);

  async function getSchedule() {
    const url = "https://api.myquran.com/v3/sholat/jadwal/" + cityId + "/today";
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error("Response status: " + response.status);
      const result = await response.json();
      console.log(result);

      const jadwalObj = result.data?.jadwal;
      const todayKey = Object.keys(jadwalObj || {})[0];
      const todaySchedule = jadwalObj?.[todayKey] ?? null;

      setSchedule(todaySchedule);
    } catch (error) {
      console.error(error.message);
    }
  }

  async function getMonthlySchedule() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const period = year + "-" + month;
    const url =
      "https://api.myquran.com/v3/sholat/jadwal/" + cityId + "/" + period;
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error("Response status: " + response.status);
      const result = await response.json();
      console.log(result);
      const raw = result.data?.jadwal;
      setJadwal(Array.isArray(raw) ? raw : Object.values(raw || {}));
    } catch (error) {
      console.error(error.message);
    }
  }

  const cards = ["subuh", "dzuhur", "ashar", "maghrib", "isya"];

  return (
    <div className="relative">
      <CardClock location={selectedCity} schedule={schedule} />
      <div className="bg-[#fafafa] min-h-screen rounded-t-[50px] mt-20 p-6">
        <div className="my-25 mx-5 grid gap-10">
          <PrayerCard cards={cards} schedule={schedule} />
          <SchedulePray jadwal={jadwal} />
        </div>
      </div>
    </div>
  );
}
