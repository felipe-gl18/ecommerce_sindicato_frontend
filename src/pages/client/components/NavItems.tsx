import { Link, useLocation } from "react-router-dom";

export default function NavItems() {
  const location = useLocation();

  const currentPath = location.pathname.split("/")[3] || "home";

  const navItemStyle = (isActive: boolean) =>
    `
      transition-all duration-200 ease-in-out
      cursor-pointer
      origin-left
      hover:text-black
      ${isActive ? "text-black font-bold scale-110" : "text-gray-500 scale-100"}
    `;

  return (
    <div>
      <ul className="flex items-center gap-6 text-sm font-medium">
        <li className={navItemStyle(currentPath === "home")}>
          <Link to="/store/pitonic-store">Home</Link>
        </li>

        <li className={navItemStyle(currentPath === "about")}>
          <Link to="/store/pitonic-store/about">About Us</Link>
        </li>

        <li className={navItemStyle(currentPath === "contact")}>
          <Link to="/store/pitonic-store/contact">Contact</Link>
        </li>
      </ul>
    </div>
  );
}
