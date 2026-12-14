import { useEffect, useState } from "react";
import { styles } from "./styles";
import { navLinks, profile } from "../constants";
import { logo } from "../assets";

const Navbar = () => {
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const scrollPosition = window.scrollY + 180;
      let current = "";
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPosition) {
          current = link.id;
        }
      }
      setActive(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`${styles.paddingX} w-full fixed top-0 left-0 z-30 transition-all duration-300 ${
        scrolled
          ? "bg-[#0b0914]/88 backdrop-blur-lg border-b border-[#915eff]/15 py-3.5 shadow-lg shadow-black/20"
          : "bg-transparent py-5"
      }`}
    >
      <div className={`${styles.container} flex justify-between items-center`}>
        <a
          href="#home"
          onClick={() => {
            setActive("");
            setToggle(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-2 group"
        >
          <img
            src={logo}
            alt="HaThu Logo"
            className="w-9 h-9 object-contain group-hover:scale-105 transition-transform duration-200"
          />
          <span className="text-white font-bold text-lg tracking-wider">
            {profile.brand}
          </span>
        </a>

        {/* Desktop Navigation */}
        <ul className="list-none hidden md:flex items-center gap-8">
          {navLinks.map((nav) => {
            const isActive = active === nav.id;
            return (
              <li key={nav.id}>
                <a
                  href={`#${nav.id}`}
                  onClick={() => setActive(nav.id)}
                  className={`relative text-sm font-medium transition-colors duration-200 py-1 ${
                    isActive
                      ? "text-white"
                      : "text-[#a6a0c4] hover:text-white"
                  }`}
                >
                  {nav.title}
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-1 h-0.5 rounded-full bg-[#915eff]" />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile menu toggle */}
        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={toggle}
          onClick={() => setToggle((prev) => !prev)}
          className="md:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors"
        >
          <div className="flex flex-col justify-between w-5 h-4">
            <span
              className={`h-0.5 w-full bg-white rounded-full transition-all duration-200 ${
                toggle ? "rotate-45 translate-y-[7px]" : ""
              }`}
            />
            <span
              className={`h-0.5 w-full bg-white rounded-full transition-all duration-200 ${
                toggle ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-0.5 w-full bg-white rounded-full transition-all duration-200 ${
                toggle ? "-rotate-45 -translate-y-[7px]" : ""
              }`}
            />
          </div>
        </button>
      </div>

      {/* Mobile menu dropdown */}
      {toggle && (
        <div className="md:hidden mt-3 mx-auto max-w-6xl rounded-2xl bg-[#141026]/95 backdrop-blur-xl border border-[#915eff]/20 p-5 shadow-2xl">
          <ul className="list-none flex flex-col gap-3">
            {navLinks.map((nav) => {
              const isActive = active === nav.id;
              return (
                <li key={nav.id}>
                  <a
                    href={`#${nav.id}`}
                    onClick={() => {
                      setActive(nav.id);
                      setToggle(false);
                    }}
                    className={`block py-2 px-3 rounded-lg text-base font-medium transition-colors ${
                      isActive
                        ? "bg-[#915eff]/20 text-white"
                        : "text-[#a6a0c4] hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {nav.title}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
