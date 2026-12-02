import styles from "./DiscoverAndAnalyze2.module.css";

export interface DiscoverAndAnalyze2Props {
  /** Text */
  discoverAndAnalyze: string;
}

export function DiscoverAndAnalyze2(props: DiscoverAndAnalyze2Props) {
  return (
    <div className={styles.discoverAndAnalyze5}>
      <div className={styles.big4}>
        <div className={styles.discoverAndAnalyze6}>
          <div className={styles.healthcare4}>
            <p className={styles.discoverAndAnalyze7}>{props.discoverAndAnalyze}</p>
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
