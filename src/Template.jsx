import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";

export default function Template() {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
}
