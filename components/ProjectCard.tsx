// Карточка кейса — как компонент ProjectCard в Figma:
// обложка, название и теги. Вся карточка — ссылка на страницу кейса.
import Image from "next/image";
import styles from "./ProjectCard.module.css";

type ProjectCardProps = {
  title: string;
  tags: string;
  cover: string;
  href: string;
};

export default function ProjectCard({ title, tags, cover, href }: ProjectCardProps) {
  return (
    <a href={href} className={styles.card}>
      <div className={styles.cover}>
        <Image
          src={cover}
          alt={title}
          fill
          sizes="(max-width: 767px) 100vw, 624px"
          className={styles.image}
        />
      </div>
      <div className={styles.meta}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.tags}>{tags}</p>
      </div>
    </a>
  );
}
