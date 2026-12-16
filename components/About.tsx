// Секция "About": короткое био и список услуг.
import styles from "./About.module.css";

const services = [
  { name: "UI/UX & product design", detail: "Web & mobile apps" },
  { name: "Brand identity", detail: "Logos, systems, guidelines" },
  { name: "Web design", detail: "Landing pages & sites" },
  { name: "Design → code with AI", detail: "Claude Code · Figma MCP · Vercel" },
];

export default function About() {
  return (
    <section id="about" className={`container ${styles.about}`}>
      <h2 className={styles.label}>About</h2>

      <div className={styles.content}>
        <p className={styles.bio}>
          I&apos;m Julia, a designer based in Lisbon. I&apos;ve spent my career in Figma
          building products and brands — now I also turn designs into working code
          with AI, so ideas reach users faster.
        </p>

        <ul className={styles.services}>
          {services.map((service) => (
            <li key={service.name} className={styles.service}>
              <span className={styles.serviceName}>{service.name}</span>
              <span className={styles.serviceDetail}>{service.detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
