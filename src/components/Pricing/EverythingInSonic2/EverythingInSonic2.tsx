import styles from "./EverythingInSonic2.module.css";

export interface EverythingInSonic2Props {
  /** Text */
  everythingInSonic: string;
}

export function EverythingInSonic2(props: EverythingInSonic2Props) {
  return (
    <div className={styles.everythingInSonic3}>
      <div className={styles.black72}>
        <div className={styles.icon152}>
          <div className={styles.done72} name={"Done"}>
            <div className={styles.div282} aria-hidden={"true"}>
              <span
                className={styles.icon142}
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
        <div className={styles.finIsTheTopPerformingAndMost72}>
          <p className={styles.everythingInSonic4}>{props.everythingInSonic}</p>
        </div>
      </div>
    </div>
  );
}
