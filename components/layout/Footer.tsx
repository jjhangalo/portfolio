import Link from "next/link";
import styles from "./layout.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <Link className={styles.footerMark} href="/" aria-label="Bartolomeu Hangalo, home">
        BH
      </Link>
      <p>© 2026 Bartolomeu Hangalo</p>
      <div className={styles.footerLinks}>
        <a href="https://github.com/jjhangalo" target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href="https://linkedin.com/in/hangalo" target="_blank" rel="noreferrer">
          LinkedIn
        </a>
      </div>
    </footer>
  );
}
