import { Link, useLocation } from "react-router-dom";

export default function Header() {
  const { pathname } = useLocation();

  const navLinks = [
    { label: "Home", to: "/" },
    { label: "About", to: "/about" },
    { label: "Menus", to: "/menus" },
    { label: "Contact", to: "/contact" },
  ];

  return (
    <header className="relative w-full  bg-cover bg-top">
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Nav bar */}
      <div className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-8 py-5">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 text-white no-underline">
          <svg
            width="40"
            height="40"
            viewBox="0 0 40 40"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M20 4C16 4 13 7 13 11C13 8 10 5 6 6C3 7 1 10 2 13C3 16 6 18 9 17C6 19 5 23 7 26C9 29 13 30 16 28C14 31 15 35 18 37C20 39 23 39 25 37C27 35 27 31 25 28C28 30 32 29 34 26C36 23 35 19 32 17C35 18 38 16 39 13C40 10 38 7 35 6C31 5 28 8 27 11C27 7 24 4 20 4Z" />
          </svg>

          <div className="leading-tight">
            <div className="text-sm font-bold tracking-widest uppercase">
              PUB &
            </div>
            <div className="text-sm font-bold tracking-widest uppercase">
              LOUNGE
            </div>
          </div>
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-8">
          {navLinks.map(({ label, to }) => (
            <Link
              key={to}
              to={to}
              className={`text-sm font-medium tracking-wide transition-colors duration-200 no-underline ${
                pathname === to
                  ? "text-red-500"
                  : "text-white hover:text-gray-300"
              }`}
            >
              {label}
            </Link>
          ))}

          {/* Book a Table */}
          <Link
            to="/book"
            className="ml-4 border-2 border-white px-6 py-2.5 text-sm font-bold tracking-widest uppercase text-white no-underline transition-colors duration-200 hover:bg-white hover:text-black"
          >
            Book a Table
          </Link>
        </nav>
      </div>
    </header>
  );
}