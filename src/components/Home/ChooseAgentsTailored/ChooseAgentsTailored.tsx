import styles from "./ChooseAgentsTailored.module.css";

export interface ChooseAgentsTailoredProps {
  /** Text */
  chooseAgentsTailored: string;
}

export function ChooseAgentsTailored(props: ChooseAgentsTailoredProps) {
  return (
    <div className={styles.chooseAgentsTailored}>
      <div className={styles.big7}>
        <div className={styles.chooseAgentsTailored2}>
          <div className={styles.healthcare19}>
            <p className={styles.chooseAgentsTailored3}>{props.chooseAgentsTailored}</p>
          </div>
          <div className={styles.label23}>
            <div className={styles.sVG7} aria-hidden={"true"}>
              <div className={styles.div494}>
                <span
                  className={styles.icon20}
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
        <div className={styles.border57} data-border={"true"}></div>
      </div>
    </div>
  );
}
