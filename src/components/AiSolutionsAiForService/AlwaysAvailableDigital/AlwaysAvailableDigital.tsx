import styles from "./AlwaysAvailableDigital.module.css";

export interface AlwaysAvailableDigitalProps {
  /** Text */
  alwaysAvailableDigital: string;
}

export function AlwaysAvailableDigital(props: AlwaysAvailableDigitalProps) {
  return (
    <div className={styles.alwaysAvailableDigital}>
      <div className={styles.big}>
        <div className={styles.alwaysAvailableDigital2}>
          <div className={styles.healthcare}>
            <p className={styles.alwaysAvailableDigital3}>{props.alwaysAvailableDigital}</p>
          </div>
          <div className={styles.label6}>
            <div className={styles.sVG} aria-hidden={"true"}>
              <div className={styles.div33}>
                <span
                  className={styles.icon2}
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
        <div className={styles.border2} data-border={"true"}></div>
      </div>
    </div>
  );
}
