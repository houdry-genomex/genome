import styles from "./EnterpriseGradeAI.module.css";

export interface EnterpriseGradeAIProps {
  /** Text */
  enterpriseGradeAI: string;
}

export function EnterpriseGradeAI(props: EnterpriseGradeAIProps) {
  return (
    <div className={styles.enterpriseGradeAI}>
      <div className={styles.black16}>
        <div className={styles.icon54}>
          <div className={styles.done13} name={"Done"}>
            <div className={styles.div592} aria-hidden={"true"}>
              <span
                className={styles.icon53}
                data-framecoded-svg="true"
                aria-hidden="true"
                dangerouslySetInnerHTML={{
                  __html:
                    '<svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="fill: none; stroke-width: 1px; stop-color: rgb(0, 0, 0); flood-color: rgb(0, 0, 0); font-family: sans-serif; font-size: 12px; font-weight: 400;">\n<path d="M8.80001 15.8998L4.60001 11.6998L3.20001 13.0998L8.80001 18.6998L20.8 6.6998L19.4 5.2998L8.80001 15.8998Z" fill="var(--token-839225cb-b1fc-470d-a0c2-2eb7fcc590b8, rgb(255, 255, 255))" style="fill: rgb(255, 255, 255); stroke-width: 1px; stop-color: rgb(0, 0, 0); flood-color: rgb(0, 0, 0); transform-origin: 0px 0px; font-family: sans-serif; font-size: 12px; font-weight: 400;"></path>\n</svg>',
                }}
              />
              <span> </span>
            </div>
          </div>
        </div>
        <div className={styles.finIsTheTopPerformingAndMost13}>
          <p className={styles.enterpriseGradeAI2}>{props.enterpriseGradeAI}</p>
        </div>
      </div>
    </div>
  );
}
