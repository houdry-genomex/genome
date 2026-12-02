import styles from "./TestimonialMarquee.module.css";

const testimonials = [
  { name: "Private AI", initials: "PA", quote: "Genome is making powerful AI models easier to deploy privately, giving teams more control over infrastructure and data." },
  { name: "Developer Tools", initials: "DT", quote: "The focus is practical: remove friction from building, shipping, and operating useful software." },
  { name: "Open Technology", initials: "OT", quote: "Open systems and shared knowledge help important technology become more accessible and trustworthy." },
  { name: "Scientific Computing", initials: "SC", quote: "Better computational tools can help researchers move from difficult questions to testable answers faster." },
  { name: "Healthcare", initials: "HC", quote: "The long-term direction connects software, data, and science to problems that can materially improve lives." },
  { name: "Collaboration", initials: "CO", quote: "Genome works across disciplines because the hardest problems rarely fit inside a single category." },
];

function Row({ reverse = false }: { reverse?: boolean }) {
  return (
    <div className={`${styles.row} ${reverse ? styles.rowReverse : ""}`}>
      {[0, 1].map((copy) => (
        <div className={styles.group} aria-hidden={copy === 1} key={copy}>
          {testimonials.map((item) => (
            <article className={styles.card} key={`${copy}-${item.name}`}>
              <div className={styles.person}>
                <div className={styles.avatar}>{item.initials}</div>
                <div>
                  <p className={styles.name}>{item.name}</p>
                  <p className={styles.role}>Genome perspective</p>
                </div>
              </div>
              <p className={styles.quote}>{item.quote}</p>
            </article>
          ))}
        </div>
      ))}
    </div>
  );
}

export function TestimonialMarquee() {
  return (
    <div className={styles.section}>
      <div className={styles.heading}>
        <p className={styles.eyebrow}>TESTIMONIALS</p>
        <h2 className={styles.title}>What people value in our direction.</h2>
        <p className={styles.description}>Perspectives on the principles behind Genome&apos;s products, research, and long-term ambitions.</p>
      </div>
      <div className={styles.marqueeWindow}>
        <Row />
        <Row reverse />
      </div>
    </div>
  );
}
