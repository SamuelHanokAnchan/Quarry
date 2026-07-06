import Logo from "./Logo";

const LINKS = [
  { label: "Product", href: "#product" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Transparency", href: "#transparency" },
  { label: "About", href: "#about" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-background py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 text-center md:flex-row md:justify-between md:px-10 md:text-left">
        <div>
          <Logo markHeight={26} textClassName="text-lg" />
          <p className="mt-2 text-sm text-white/45">
            Describe the data you need. Quarry builds it for you.
          </p>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-6">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-white/60 transition-colors hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <p className="text-xs text-white/35">
          &copy; {new Date().getFullYear()} Quarry. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
