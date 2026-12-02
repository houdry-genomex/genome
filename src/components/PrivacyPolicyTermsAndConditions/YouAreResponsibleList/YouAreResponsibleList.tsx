import styles from "./YouAreResponsibleList.module.css";

export interface YouAreResponsibleListProps {
  /** Text */
  youAreResponsible: string;
  /** Text */
  anyActivityUnder: string;
  /** Text */
  youMustProvide: string;
}

export function YouAreResponsibleList(props: YouAreResponsibleListProps) {
  return (
    <ul className={styles.youAreResponsibleList}>
      <li className={styles.youAreResponsibleItem} data-preset-tag={"p"}>
        <p className={styles.youAreResponsible}>{props.youAreResponsible}</p>
      </li>
      <li className={styles.anyActivityUnderItem} data-preset-tag={"p"}>
        <p className={styles.anyActivityUnder}>{props.anyActivityUnder}</p>
      </li>
      <li className={styles.youMustProvideItem} data-preset-tag={"p"}>
        <p className={styles.youMustProvide}>{props.youMustProvide}</p>
      </li>
    </ul>
  );
}
