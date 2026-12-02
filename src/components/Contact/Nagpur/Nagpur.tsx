import styles from "./Nagpur.module.css";

export interface NagpurProps {
  /** Text */
  text1: string;
  /** Text */
  india: string;
}

export function Nagpur(props: NagpurProps) {
  return (
    <div className={styles.nagpur3}>
      <div className={styles.default_10} data-highlight={"true"} tabIndex={"0"}>
        <div className={styles.nagpur4}>
          <div className={styles.icon72}>
            <figure className={styles.gradient62}></figure>
          </div>
          <div className={styles.location22}>
            <div className={styles.newYork22}>
              <h4 className={styles.h422}>{props.text1}</h4>
            </div>
            <div className={styles.unitedStates23}>
              <p className={styles.india2}>{props.india}</p>
            </div>
          </div>
        </div>
        <div className={styles.line42}></div>
        <div className={styles.highlight23}></div>
      </div>
    </div>
  );
}
