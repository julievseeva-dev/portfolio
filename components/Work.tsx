// Секция "Selected work": заголовок и сетка карточек кейсов.
// Карточки берутся из списка в data/projects.ts.
import ProjectCard from "./ProjectCard";
import { projects } from "@/data/projects";
import styles from "./Work.module.css";

export default function Work() {
  const count = String(projects.length).padStart(2, "0");

  return (
    <section id="work" className={`container ${styles.work}`}>
      <div className={styles.header}>
        <h2 className={styles.title}>Selected work</h2>
        <p className={styles.count}>{count} cases</p>
      </div>

      <div className={styles.grid}>
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
}
