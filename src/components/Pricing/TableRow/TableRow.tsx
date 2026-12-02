import styles from "./TableRow.module.css";
import { TableColumn } from "../TableColumn";

export interface TableRowProps {
  /** Text */
  trackUpTo: string;
}

export function TableRow(props: TableRowProps) {
  return (
    <div className={styles.tableRow} data-border={"true"}>
      <div className={styles.tableColumn5}>
        <div className={styles.trackUpTo}>
          <p className={styles.trackUpTo2}>{props.trackUpTo}</p>
        </div>
      </div>
      <TableColumn />
      <TableColumn />
      <TableColumn />
    </div>
  );
}
