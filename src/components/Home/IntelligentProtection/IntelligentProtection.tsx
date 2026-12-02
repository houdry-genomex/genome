import styles from "./IntelligentProtection.module.css";

export interface IntelligentProtectionProps {
  /** Inline SVG markup */
  icon: string;
  /** Text */
  intelligentProtection: string;
}

export function IntelligentProtection(props: IntelligentProtectionProps) {
  return (
    <div className={styles.intelligentProtection}>
      <div className={styles.intelligentProtection2}>
        <div className={styles.featureLogoTag13}>
          <div className={styles.intelligentProtection3}>
            <span
              className={styles.icon26}
              data-framecoded-svg="true"
              aria-hidden="true"
              dangerouslySetInnerHTML={{ __html: props.icon }}
            />
            <div className={styles.healthcare25}>
              <p className={styles.intelligentProtection4}>{props.intelligentProtection}</p>
            </div>
          </div>
          <div className={styles.border63} data-border={"true"}></div>
        </div>
      </div>
    </div>
  );
}
