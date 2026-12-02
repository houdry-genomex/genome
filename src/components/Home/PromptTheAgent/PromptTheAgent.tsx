import styles from "./PromptTheAgent.module.css";

export interface PromptTheAgentProps {
  /** Text */
  promptTheAgent: string;
}

export function PromptTheAgent(props: PromptTheAgentProps) {
  return (
    <div className={styles.promptTheAgent}>
      <div className={styles.big10}>
        <div className={styles.promptTheAgent2}>
          <div className={styles.healthcare222}>
            <p className={styles.promptTheAgent3}>{props.promptTheAgent}</p>
          </div>
          <div className={styles.label26}>
            <div className={styles.sVG10} aria-hidden={"true"}>
              <div className={styles.div503}>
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
        <div className={styles.border60} data-border={"true"}></div>
      </div>
    </div>
  );
}
