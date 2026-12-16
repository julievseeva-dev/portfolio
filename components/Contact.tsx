// Тёмный блок "Let's work together": кнопка, почта и ссылки на соцсети.
// Ссылки на Behance и LinkedIn пока "#" — замени на свои.
import Button from "./Button";
import styles from "./Contact.module.css";

const EMAIL = "hello@ppstudio.pro";

const socials = [
  { label: "Behance", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "ppstudio.pro", href: "https://ppstudio.pro" },
];

export default function Contact() {
  return (
    <section id="contact" className="container">
      <div className={styles.card}>
        <p className={styles.eyebrow}>Have a project in mind?</p>

        <h2 className={styles.headline}>
          Let&apos;s work <span className="serif">together</span>
        </h2>

        <div className={styles.actions}>
          <Button label="Write me" href={`mailto:${EMAIL}`} variant="accent" />
          <a href={`mailto:${EMAIL}`} className={styles.email}>
            {EMAIL}
          </a>
        </div>

        <div className={styles.socials}>
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.social}
            >
              {social.label} ↗
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
