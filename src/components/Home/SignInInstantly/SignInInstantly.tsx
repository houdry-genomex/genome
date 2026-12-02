import styles from "./SignInInstantly.module.css";

export interface SignInInstantlyProps {
  /** Text */
  signInInstantly: string;
}

export function SignInInstantly(props: SignInInstantlyProps) {
  return (
    <div className={styles.signInInstantly}>
      <div className={styles.big4}>
        <div className={styles.signInInstantly2}>
          <div className={styles.healthcare16}>
            <p className={styles.signInInstantly3}>{props.signInInstantly}</p>
          </div>
          <div className={styles.label20}>
            <div className={styles.sVG4} aria-hidden={"true"}>
              <div className={styles.div485}>
                <span
                  className={styles.icon17}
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
        <div className={styles.border54} data-border={"true"}></div>
      </div>
    </div>
  );
}
