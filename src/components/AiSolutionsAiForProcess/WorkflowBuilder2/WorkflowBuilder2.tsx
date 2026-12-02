import styles from "./WorkflowBuilder2.module.css";

export interface WorkflowBuilder2Props {
  /** Text */
  workflowBuilder: string;
}

export function WorkflowBuilder2(props: WorkflowBuilder2Props) {
  return (
    <div className={styles.workflowBuilder5}>
      <div className={styles.big4}>
        <div className={styles.workflowBuilder6}>
          <div className={styles.healthcare4}>
            <p className={styles.workflowBuilder7}>{props.workflowBuilder}</p>
          </div>
          <div className={styles.label9}>
            <div className={styles.sVG22} aria-hidden={"true"}>
              <div className={styles.div292}>
                <span
                  className={styles.icon23}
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
        <div className={styles.border5} data-border={"true"}></div>
      </div>
    </div>
  );
}
