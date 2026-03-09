import { IoIosSearch } from "react-icons/io";

export default function FilterComp({ updateSearchValue }) {
  return (
    <div className="flex mx-10 justify-center items-center gap-3 py-4">
      <div className="relative w-full max-w-4xl">
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
          <IoIosSearch className="w-5 h-5 text-gray-500" />
        </div>
        <input
          type="text"
          id="search"
          className="block w-full p-2.5 pl-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-[#0C6700] focus:border-[#0C6700] outline-none"
          placeholder="Cari berdasarkan nama produk"
          onKeyUp={(e) => updateSearchValue(e.target.value)}
        />
      </div>
    </div>
  );
}
