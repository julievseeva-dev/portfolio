// Первый экран: статус, большой заголовок, подзаголовок и две кнопки.
import Button from "./Button";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={`container ${styles.hero}`}>
      <p className={styles.status}>
        <span className={styles.dot} aria-hidden="true" />
        Available for freelance
      </p>

      <h1 className={styles.headline}>
        I design clear interfaces <span className="serif">and ship them with AI.</span>
      </h1>

      <p className={styles.subtitle}>
        UI/UX &amp; product designer working across fintech, travel and e-commerce. I
        take ideas from Figma to live, deployed products — with Claude Code, GitHub
        and Vercel.
      </p>

      <div className={styles.ctas}>
        <Button label="View work" href="#work" />
        {/* Download CV: положи файл cv.pdf в папку public — и кнопка заработает */}
        <Button label="Download CV" href="/cv.pdf" variant="secondary" />
      </div>
    </section>
  );
}
