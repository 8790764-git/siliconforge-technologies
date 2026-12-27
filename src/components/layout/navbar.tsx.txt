
import Link from "next/link";
import Logo from "@/components/ui/logo";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Products", href: "/products" },
  { name: "Services", href: "/services" },
  { name: "Training", href: "/training" },
  { name: "Projects", href: "/projects" },
];

export default function Navbar() {
  return (
    <header className="navbar">

      <div className="container nav-container">

        <Logo />

        <nav className="nav-links">
          {navigation.map((item) => (
            <Link key={item.name} href={item.href}>
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="nav-buttons">

          <Link href="/login">
            Login
          </Link>

          <Link href="/contact" className="nav-cta">
            Let's Talk
          </Link>

        </div>

      </div>

    </header>
  );
}
