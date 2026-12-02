import styles from "./DiscoverAndAnalyze.module.css";

export interface DiscoverAndAnalyzeProps {
  /** Text */
  discoverAndAnalyze: string;
}

export function DiscoverAndAnalyze(props: DiscoverAndAnalyzeProps) {
  return (
    <div className={styles.discoverAndAnalyze}>
      <div className={styles.big}>
        <div className={styles.discoverAndAnalyze2}>
          <div className={styles.healthcare}>
            <p className={styles.discoverAndAnalyze3}>{props.discoverAndAnalyze}</p>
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
