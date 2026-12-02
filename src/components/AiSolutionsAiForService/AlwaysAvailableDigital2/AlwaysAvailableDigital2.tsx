import styles from "./AlwaysAvailableDigital2.module.css";

export interface AlwaysAvailableDigital2Props {
  /** Text */
  alwaysAvailableDigital: string;
}

export function AlwaysAvailableDigital2(props: AlwaysAvailableDigital2Props) {
  return (
    <div className={styles.alwaysAvailableDigital5}>
      <div className={styles.big4}>
        <div className={styles.alwaysAvailableDigital6}>
          <div className={styles.healthcare5}>
            <p className={styles.alwaysAvailableDigital7}>{props.alwaysAvailableDigital}</p>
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
