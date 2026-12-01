
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";

// Custom CareerPilot logo

function CareerPilotLogo() {
  return (
    <Link
      to="/"
      aria-label="CareerPilot home"
      className="flex shrink-0 items-center gap-3"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#171717] shadow-sm">
        <svg
          viewBox="0 0 48 48"
          className="h-9 w-9"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Career path */}
          <path
            d="M29 12H20C13.925 12 9 16.925 9 23C9 29.075 13.925 34 20 34H23"
            stroke="white"
            strokeWidth="4.5"
            strokeLinecap="round"
          />

          {/* Upward progress arrow */}
          <path
            d="M17 31L34 14M25 14H34V23"
            stroke="#8EAF94"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Progress accent */}
          <circle cx="35" cy="12" r="3" fill="#8EAF94" />
        </svg>
      </span>

      <span className="text-[21px] font-extrabold tracking-tight text-[#171717]">
        CareerPilot<span className="text-[#76967D]">.</span>
      </span>
    </Link>
  );
}

const links = [
  { label: "Home", to: "/" },
  { label: "Features", to: "/features" },
  { label: "About", to: "/about" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Close mobile navigation after route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Close menu using Escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const navClass = ({ isActive }) =>
    `relative py-2 text-sm transition-colors duration-200 ${isActive
      ? "font-semibold text-[#171717] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:rounded-full after:bg-[#76967D]"
      : "font-medium text-[#73736D] hover:text-[#171717]"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-[#E9E9E3] bg-[#F5F5F2]/90 backdrop-blur-xl">

      <div className="container-main">
        <div className="flex h-[76px] items-center justify-between">

          {/* Logo */}
          <CareerPilotLogo />

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-10 md:flex"
          >
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={navClass}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-6 md:flex">

            <Link
              to="/login"
              className="text-sm font-medium text-[#525252] transition-colors hover:text-[#76967D]"
            >
              Log in
            </Link>

            <Link
              to="/register"
             className="group flex items-center gap-2 rounded-[11px] bg-[#171717] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#333333]"
            >
              Get Started

              <ArrowUpRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>

          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="rounded-lg p-2 text-[#171717] transition-colors hover:bg-[#EAEAE4] md:hidden"
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>

        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="border-t border-[#E9E9E3] py-5 md:hidden"
          >
            <div className="flex flex-col gap-2">

              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === "/"}
                  className={({ isActive }) =>
                    `rounded-lg px-4 py-3 text-sm transition-colors ${isActive
                      ? "bg-[#E8EEE8] font-semibold text-[#171717]"
                      : "font-medium text-[#73736D] hover:bg-[#ECECE7] hover:text-[#171717]"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}

              <div className="mt-3 flex flex-col gap-3 border-t border-[#E9E9E3] pt-5">

                <Link
                  to="/login"
                  className="rounded-lg px-4 py-2.5 text-sm font-medium text-[#525252] hover:bg-[#ECECE7]"
                >
                  Log in
                </Link>

                <Link
                  to="/register"
                  className="flex items-center justify-center gap-2 rounded-lg bg-[#171717] px-4 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#333333]"
                >
                  Get Started
                  <ArrowUpRight size={16} />
                </Link>

              </div>
            </div>
          </nav>
        )}

      </div>
    </header>
  );
}
