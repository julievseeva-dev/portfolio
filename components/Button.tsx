// Кнопка — как компонент Button в Figma, с тремя вариантами:
// primary (чёрная), secondary (с обводкой) и accent (оранжевая).
import styles from "./Button.module.css";

type ButtonProps = {
  label: string;
  href: string;
  variant?: "primary" | "secondary" | "accent";
};

export default function Button({ label, href, variant = "primary" }: ButtonProps) {
  return (
    <a href={href} className={`${styles.button} ${styles[variant]}`}>
      {label}
    </a>
  );
}
