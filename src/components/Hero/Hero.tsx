import Image from "next/image";
import styles from "./Hero.module.scss";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <h1>Explore the World with Confidence</h1>
        <p>Premium travel experiences crafted for you</p>

        <button>Discover Offers</button>
      </div>
    </section>
  );
}
