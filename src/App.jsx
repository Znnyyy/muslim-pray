import FilterComp from "./components/input/FilterComp";
import CardList from "./components/card/CardList";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function App() {
  const [result, setResult] = useState([]);
  const navigate = useNavigate();

  async function updateSearchValue(value) {
    if (!value.trim()) {
      setResult([]);
      return;
    }
    const url = "https://api.myquran.com/v3/sholat/kabkota/cari/" + value;
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`Response status: ${response.status}`);
      const data = await response.json();
      console.log(data);
      setResult(data.data || []);
    } catch (error) {
      console.error(error.message);
    }
  }

  function handleSelectCity(city) {
    navigate("/time", {
      state: { selectedCity: city.lokasi, cityId: city.id },
    });
  }

  return (
    <div className="relative">
      <div className="bg-[#fafafa] min-h-screen rounded-t-[50px] mt-20 p-6">
        <div className="mx-5 grid gap-10">
          <FilterComp updateSearchValue={updateSearchValue} />
          <div className="px-10">
            <h1 className="text-2xl font-bold text-gray-800">Hasil Pencarian</h1>
            <CardList data={result} onSelectCity={handleSelectCity} />
          </div>
        </div>
      </div>
    </div>
  );
}