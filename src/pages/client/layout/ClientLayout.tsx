import { Outlet } from "react-router-dom";
import TopMessage from "../components/TopMessage";
import Navbar from "../components/Navbar";

export default function ClientLayout() {
  return (
    <div>
      <TopMessage />
      <Navbar />
      <Outlet />
    </div>
  );
}
