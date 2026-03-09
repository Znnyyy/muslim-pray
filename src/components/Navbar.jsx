import { Link } from "react-router-dom";
import imgLogo from "../assets/logo.svg";

export default function Navbar() {
  return (
    <nav className="text-white py-6 px-20">
      <Link to="/">
        <div className="flex items-center gap-3">
          <img src={imgLogo} alt="Logo" className="w-15" />
          <h1 className="text-2xl font-bold">Muslim Pray</h1>
        </div>
      </Link>
    </nav>
  );
}