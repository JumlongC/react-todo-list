import reactLogo from "../assets/react.svg";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {

  const activeLink = ({ isActive }) => 
    isActive
      ? "px-4 py-2 bg-blue-700 bg-opacity-80 rounded-md transition-all"
      : "px-4 py-2";

  return (
    <>
      <header>
        <div className="flex mr-auto gap-x-2 font-semibold text-2xl">
          <Link to="/">
            <img
              src={reactLogo}
              alt="React Logo"
              className="h-8 animate-spin-slow"
            />
          </Link>
          React : Todo List
        </div>
        <ul className="hidden md:flex gap-x-6">
          <li>
            <NavLink to="/" className={activeLink}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className={activeLink}>
              About Us
            </NavLink>
          </li>
        </ul>
      </header>
    </>
  );
};
export default Navbar;
