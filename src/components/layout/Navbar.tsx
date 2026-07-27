import { useState } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import Container from "./Container";
import { useActiveSection } from "../../hooks/useActiveSection";
import { useTheme } from "../../hooks/useTheme";

const links = [
  { href: "#home", id: "home", label: "Home", hover: "hover:text-gray-500" },
  { href: "#about", id: "about", label: "About", hover: "hover:text-pink-500" },
  { href: "#skills", id: "skills", label: "Skills", hover: "hover:text-blue-500" },
  { href: "#projects", id: "projects", label: "Projects", hover: "hover:text-green-500" },
  { href: "#contact", id: "contact", label: "Contact", hover: "hover:text-yellow-500" },
];

const activeBg = [
  "bg-yellow-300",
  "bg-pink-300",
  "bg-blue-300",
  "bg-green-300",
  "bg-yellow-300",
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const activeId = useActiveSection(links.map((l) => l.id));
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 pt-6">
      <Container>
        <nav className="rounded-2xl border-4 border-black bg-white px-6 py-4 shadow-[8px_8px_0_black] dark:bg-neutral-900">
          <div className="flex items-center justify-between">
            {/* Logo */}

            <a
              href="#home"
              className="font-['Space_Grotesk'] text-3xl font-black tracking-tight dark:text-white"
            >
              Aidil<span className="text-pink-500">.</span>
            </a>

            {/* Menu */}

            <ul className="hidden items-center gap-2 font-bold lg:flex">
              {links.map((link, i) => {
                const isActive = activeId === link.id;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className={`rounded-lg border-2 px-3 py-1.5 transition-all duration-200 hover:-translate-y-1 dark:text-white ${
                        isActive
                          ? `border-black shadow-[3px_3px_0_black] ${activeBg[i]}`
                          : `border-transparent ${link.hover}`
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-3">
              {/* Dark mode toggle */}

              <button
                type="button"
                aria-label={
                  theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
                }
                onClick={toggleTheme}
                className="rounded-xl border-4 border-black bg-white p-2 shadow-[4px_4px_0_black] transition-all hover:-translate-y-1 hover:shadow-[6px_6px_0_black] active:translate-y-0 active:shadow-none dark:bg-neutral-800 dark:text-white"
              >
                {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
              </button>

              {/* Mobile toggle */}

              <button
                type="button"
                aria-label={open ? "Close menu" : "Open menu"}
                onClick={() => setOpen((v) => !v)}
                className="rounded-xl border-4 border-black bg-yellow-300 p-2 shadow-[4px_4px_0_black] transition-all hover:-translate-y-1 lg:hidden"
              >
                {open ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>

          {/* Mobile menu */}

          <div
            className={`grid overflow-hidden transition-all duration-300 ease-out lg:hidden ${
              open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="min-h-0">
              <ul className="mt-4 flex flex-col gap-2 border-t-4 border-black pt-4 font-bold">
                {links.map((link, i) => {
                  const isActive = activeId === link.id;
                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className={`block rounded-lg border-2 px-3 py-2 transition dark:text-white ${
                          isActive
                            ? `border-black shadow-[3px_3px_0_black] ${activeBg[i]}`
                            : `border-transparent ${link.hover}`
                        }`}
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </nav>
      </Container>
    </header>
  );
}
