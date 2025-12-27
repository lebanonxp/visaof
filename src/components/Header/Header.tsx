import styles from "./Header.module.scss";

export default function Header() {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <p>WELCOME TO OUR WEBSITE</p>
      </div>
    </section>
  );
}
