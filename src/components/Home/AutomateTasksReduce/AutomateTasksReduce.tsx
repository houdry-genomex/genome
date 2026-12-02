import styles from "./AutomateTasksReduce.module.css";

export interface AutomateTasksReduceProps {
  /** Text */
  automateTasksReduce: string;
}

export function AutomateTasksReduce(props: AutomateTasksReduceProps) {
  return (
    <div className={styles.automateTasksReduce}>
      <div className={styles.big}>
        <div className={styles.automateTasksReduce2}>
          <div className={styles.healthcare13}>
            <p className={styles.automateTasksReduce3}>{props.automateTasksReduce}</p>
          </div>
          <div className={styles.label13}>
            <div className={styles.sVG} aria-hidden={"true"}>
              <div className={styles.div455}>
                <span
                  className={styles.icon14}
                  data-framecoded-svg="true"
                  aria-hidden="true"
                  dangerouslySetInnerHTML={{
                    __html:
                      '<svg viewBox="0 0 15 11" preserveAspectRatio="none" width="100%" height="100%" style="fill: rgb(0, 0, 0); stroke-width: 1px; stop-color: rgb(0, 0, 0); flood-color: rgb(0, 0, 0); font-family: sans-serif; font-size: 12px; font-weight: 400;"><use href="#svg830506521_425" style="fill: rgb(0, 0, 0); stroke-width: 1px; stop-color: rgb(0, 0, 0); flood-color: rgb(0, 0, 0); transform-origin: 0px 0px; font-family: sans-serif; font-size: 12px; font-weight: 400;"></use></svg>',
                  }}
                />
              </div>
            </div>
          </div>
        </div>
        <div className={styles.border51} data-border={"true"}></div>
      </div>
    </div>
  );
}
