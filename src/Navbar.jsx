import {
  BookOpen,
  LayoutDashboard,
  LogOut,
  Repeat,
  User,
  UserCircle,
} from "lucide-react";

import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const menuRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Check active navigation
  const isActive = (path) => {
    return location.pathname.startsWith(path);
  };

  // Logout
  const handleLogout = () => {
    setMenuOpen(false);

    localStorage.removeItem("userId");

    toast.success("Logged out successfully");

    navigate("/user/login");
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between bg-white border-b border-sky-100 px-8 py-3.5">

      {/* =========================
          LOGO
      ========================== */}
      <div className="flex items-center">

<img
  src="/logo.png"
  alt="Project LMS Logo"
  className="w-40 h-16 object-contain scale-140"
/>

      </div>


      {/* =========================
          RIGHT SIDE
      ========================== */}
      <div className="flex items-center gap-6">

        {/* Navigation Links */}
        <div className="flex items-center gap-1">

          {/* Dashboard */}
          <Link
            to="/dashboard"
            className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              isActive("/dashboard")
                ? "bg-sky-100 text-black"
                : "text-black/70 hover:bg-sky-50 hover:text-black"
            }`}
          >
            <LayoutDashboard
              size={16}
              strokeWidth={2}
            />
            Dashboard
          </Link>


          {/* Book */}
          <Link
            to="/book"
            className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              isActive("/book")
                ? "bg-sky-100 text-black"
                : "text-black/70 hover:bg-sky-50 hover:text-black"
            }`}
          >
            <BookOpen
              size={16}
              strokeWidth={2}
            />
            Book
          </Link>


          {/* Borrow */}
          <Link
            to="/borrow"
            className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              isActive("/borrow")
                ? "bg-sky-100 text-black"
                : "text-black/70 hover:bg-sky-50 hover:text-black"
            }`}
          >
            <Repeat
              size={16}
              strokeWidth={2}
            />
            Borrow
          </Link>

        </div>


        {/* =========================
            ACCOUNT MENU
        ========================== */}
        <div
          className="relative"
          ref={menuRef}
        >

          {/* Account Button */}
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Account menu"
            className="flex items-center justify-center w-9 h-9 rounded-full bg-sky-50 border border-sky-200 text-black cursor-pointer transition-colors hover:bg-sky-100 hover:border-sky-300"
          >
            <User
              size={18}
              strokeWidth={2}
            />
          </button>


          {/* Account Dropdown */}
          {menuOpen && (
            <div className="absolute top-[46px] right-0 bg-white border border-sky-100 rounded-lg min-w-[160px] p-1.5 shadow-lg shadow-sky-100 z-20">

              {/* Profile */}
              <Link
                to="/user/profile"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2.5 text-sm text-black rounded-md transition-colors hover:bg-sky-50"
              >
                <UserCircle
                  size={16}
                  strokeWidth={2}
                />
                Profile
              </Link>


              {/* Logout */}
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 text-sm text-rose-500 rounded-md transition-colors hover:bg-rose-50"
              >
                <LogOut
                  size={16}
                  strokeWidth={2}
                />
                Logout
              </button>

            </div>
          )}

        </div>

      </div>

    </nav>
  );
};

export default Navbar;