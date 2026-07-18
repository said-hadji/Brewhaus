import { useEffect, useState } from "react";
import { Coffee, Menu, X } from "lucide-react";
import navLinks from "../data/navLinks.js";
import Button from "./Button.jsx";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-background/90 backdrop-blur-md shadow-card py-3"
            : "bg-transparent py-5"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          <a
            href="#home"
            className="flex items-center gap-2 font-display text-xl font-semibold text-primary-dark"
          >
            <span className="flex items-center justify-center w-9 h-9 rounded-full bg-primary text-accent">
              <Coffee size={18} />
            </span>
            Brewhaus
          </a>

          <ul className="hidden md:flex items-center gap-8 font-body text-sm font-medium text-ink/80">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="relative py-1 transition-colors hover:text-primary group"
                >
                  {link.label}
                  <span className="absolute left-0 -bottom-0.5 h-[2px] w-0 bg-secondary transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:block">
            <Button as="a" href="#contact" variant="primary">
              Order Now
            </Button>
          </div>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((prev) => !prev)}
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary-dark"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </header>

      <div
        className={`md:hidden fixed inset-x-0 top-16 bottom-0 z-50 bg-background transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <ul className="flex flex-col gap-1 px-6 pt-8 font-body text-lg">
          {navLinks.map((link) => (
            <li key={link.href} className="border-b border-primary/10">
              <a
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block py-4 text-ink/80 hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="px-6 mt-8">
          <Button
            as="a"
            href="#contact"
            variant="primary"
            className="w-full"
            onClick={() => setIsOpen(false)}
          >
            Order Now
          </Button>
        </div>
      </div>
    </>
  );
};

export default Navbar;
