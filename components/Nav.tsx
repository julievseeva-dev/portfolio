// Шапка сайта. На десктопе — ссылки и кнопка, на телефоне — кнопка "Menu",
// которая открывает список ссылок.
// "use client" значит, что этот компонент работает в браузере:
// ему нужно помнить, открыто меню или нет.
"use client";

import { useState } from "react";
import Button from "./Button";
import styles from "./Nav.module.css";

const links = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className={`container ${styles.nav}`}>
      <a href="#" className={styles.logo}>
        Julia Evseeva
      </a>

      <nav className={styles.links} aria-label="Main">
        {links.map((link) => (
          <a key={link.href} href={link.href} className={styles.link}>
            {link.label}
          </a>
        ))}
        <Button label="Let's talk" href="#contact" />
      </nav>

      <button
        type="button"
        className={styles.menuButton}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(!open)}
      >
        {open ? "Close" : "Menu"}
      </button>

      {open && (
        <nav id="mobile-menu" className={styles.mobileMenu} aria-label="Mobile">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={styles.mobileLink}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
