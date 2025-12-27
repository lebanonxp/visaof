import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <h1>Explore the World with Confidence</h1>
      <p>Visa requirements & application made easy</p>
      <Image
        className={styles.logo}
        src="/Website Logo Hajar Tours 2025.png"
        alt="Next.js logo"
        width={2560}
        height={1440}
        priority
      />
    </div>
  );
}
