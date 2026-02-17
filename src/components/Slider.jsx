import { useState } from "react";
import Card from "./Card";
import styles from "./Slider.module.css";

const Slider = ({ items }) => {
  const [index, setIndex] = useState(0);

  return (
    <div className={styles.container}>
      <div className={styles.controls}>
        <button onClick={() => setIndex(Math.max(index - 1, 0))}>‹</button>
        <button onClick={() => setIndex(Math.min(index + 1, items.length - 2))}>›</button>
      </div>

      <div
        className={styles.slider}
        style={{ transform: `translateX(-${index * 240}px)` }}
      >
        {items.map(item => (
          <Card key={item}>{item}</Card>
        ))}
      </div>
    </div>
  );
};

export default Slider;
