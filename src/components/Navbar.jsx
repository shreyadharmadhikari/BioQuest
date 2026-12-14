import Logo from "../assets/Logo.png";
import { useState } from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { to: "/home", label: "Home" },
    { to: "/explore", label: "Explore" },
    { to: "/my-journal", label: "My Journal" },
    { to: "/about", label: "About" },
  ];

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <nav className="sticky top-0 z-150 flex w-full items-center justify-between border-b border-zinc-100 bg-white px-4 py-1.5 md:px-6">
      {/* Logo */}
      <NavLink to="/home" onClick={closeMenu} className="relative z-50">
        <img src={Logo} alt="BioQuest Logo" className="h-[38px] md:h-[46px]" />
      </NavLink>

      {/* Mobile menu toggle */}
      <button
        type="button"
        onClick={() => setMenuOpen((open) => !open)}
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        className="relative z-50 flex size-10 items-center justify-center rounded-full text-primary-text-green transition-colors hover:bg-zinc-100 sm:hidden"
      >
        <span className="relative flex size-6 items-center justify-center">
          <span
            className={`absolute h-0.5 w-6 rounded-full bg-current transition-all duration-300 ${
              menuOpen
                ? "translate-y-0 rotate-45"
                : "-translate-y-[7px] rotate-0"
            }`}
          />
          <span
            className={`absolute h-0.5 w-6 rounded-full bg-current transition-all duration-200 ${
              menuOpen ? "scale-x-0 opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`absolute h-0.5 w-6 rounded-full bg-current transition-all duration-300 ${
              menuOpen
                ? "translate-y-0 -rotate-45"
                : "translate-y-[7px] rotate-0"
            }`}
          />
        </span>
      </button>

      {/* Desktop navigation */}
      <div className="hidden items-center gap-x-7 text-sm font-medium text-primary-text-green sm:flex md:text-lg">
        {navLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `transition-colors duration-200 hover:text-forest-green ${
                isActive ? "underline decoration-2 underline-offset-4" : ""
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}

        <NavLink
          to="/explore"
          className="rounded-xl bg-primary-text-green px-4 py-2 text-white transition-colors hover:bg-forest-green"
        >
          Discover
        </NavLink>
      </div>

      {/* Mobile navigation */}
      <div
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={`fixed inset-x-0 bottom-0 top-[51px] z-40 flex flex-col overflow-y-auto bg-[#f8f9f4] px-5 pb-8 pt-8 text-primary-text-green sm:hidden ${
          menuOpen
            ? "visible translate-x-0 opacity-100 duration-300 ease-in"
            : "invisible translate-x-full opacity-0 duration-300 ease-out"
        } transition-[transform,opacity,visibility]`}
      >
        {/* Small menu heading */}
        <div className="mb-5 border-b border-emerald-900/10 pb-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest-green">
            Discover nature
          </p>
          <p className="mt-2 text-sm text-zinc-500">
            Explore the living world around us.
          </p>
        </div>

        {/* Navigation links */}
        <div className="flex flex-col gap-2">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={closeMenu}
              className={({ isActive }) =>
                `flex min-h-12 items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-emerald-900/10 text-forest-green"
                    : "text-primary-text-green hover:bg-emerald-900/5"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{link.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-forest-green"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* Discover action */}
        <div className=" border-t border-emerald-900/10 pt-6 self-end mt-auto pb-12 w-full">
          <NavLink
            to="/explore"
            onClick={closeMenu}
            className="flex min-h-12 w-full items-center justify-center rounded-xl bg-primary-text-green px-5 py-3 font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-forest-green"
          >
            Discover
          </NavLink>
          <p className="mt-3 text-center text-xs text-zinc-500">
            Every species has a story.
          </p>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
