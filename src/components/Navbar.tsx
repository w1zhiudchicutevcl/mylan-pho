import { useEffect, useState } from "react";
import { restaurantInfo } from "../data/siteData";
import "./Navbar.css";

const navLinks = [
  { href: "#menu", label: "Thực đơn" },
  { href: "#about", label: "Câu chuyện" },
  { href: "#gallery", label: "Hình ảnh" },
  { href: "#visit", label: "Ghé quán" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  return (
    <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="navbar__inner container">
        <a href="#top" className="navbar__logo" onClick={() => setMenuOpen(false)}>
          Mylan <span>Phở</span> Express
        </a>

        <nav className="navbar__links" aria-label="Điều hướng chính">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <a className="navbar__cta" href={restaurantInfo.orderUrl} target="_blank" rel="noreferrer">
            Đặt món
          </a>
          <button
            className={`navbar__toggle ${menuOpen ? "is-open" : ""}`}
            aria-label={menuOpen ? "Đóng menu" : "Mở menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className={`navbar__mobile ${menuOpen ? "is-open" : ""}`}>
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
            {link.label}
          </a>
        ))}
        <a
          className="navbar__mobile-cta"
          href={restaurantInfo.orderUrl}
          target="_blank"
          rel="noreferrer"
        >
          Đặt món ngay
        </a>
      </div>
    </header>
  );
}

export default Navbar;
