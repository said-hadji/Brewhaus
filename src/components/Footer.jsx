import { Coffee } from "lucide-react";
import navLinks from "../data/navLinks.js";

const socials = [
  {
    id: "s-1",
    label: "Instagram",
    href: "#",
    Icon: (props) => (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        {...props}
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    id: "s-2",
    label: "Facebook",
    href: "#",
    Icon: (props) => (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        {...props}
      >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    id: "s-3",
    label: "Twitter",
    href: "#",
    Icon: (props) => (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        {...props}
      >
        <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
      </svg>
    ),
  },
];

const Footer = () => {
  return (
    <footer className="bg-primary-dark text-accent">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 grid gap-10 sm:grid-cols-2 md:grid-cols-3">
        <div>
          <a
            href="#home"
            className="flex items-center gap-2 font-display text-xl font-semibold text-white"
          >
            <span className="flex items-center justify-center w-9 h-9 rounded-full bg-secondary text-primary-dark">
              <Coffee size={18} />
            </span>
            Brewhaus
          </a>
          <p className="mt-4 text-sm text-accent/70 leading-relaxed max-w-xs">
            Specialty coffee, roasted small-batch and served with care since
            1998.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-wide mb-4">
            Navigate
          </h4>
          <ul className="space-y-2.5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-accent/70 hover:text-secondary transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-wide mb-4">
            Follow Us
          </h4>
          <div className="flex gap-3">
            {socials.map(({ id, Icon, href, label }) => (
              <a
                key={id}
                href={href}
                aria-label={label}
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white transition-colors hover:bg-secondary hover:text-primary-dark"
              >
                <Icon width={16} height={16} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-5">
        <p className="text-center text-xs text-accent/60">
          © {new Date().getFullYear()} Brewhaus Coffee House. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
