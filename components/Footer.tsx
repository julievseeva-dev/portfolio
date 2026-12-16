// Подвал сайта.
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={`container ${styles.footer}`}>
      <p>© 2026 Julia Evseeva</p>
      <p>Designed in Figma · built with Claude Code</p>
    </footer>
  );
}
