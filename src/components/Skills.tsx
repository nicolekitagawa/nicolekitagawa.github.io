import React from 'react';
import Link from '@docusaurus/Link';
import {skills} from '@site/src/data/skills';
import styles from './Skills.module.css';

export default function Skills(): React.JSX.Element {
  return (
    <div className={styles.grid}>
      {skills.map((skill) => (
        <section key={skill.title} className={styles.card}>
          <h3 className={styles.title}>{skill.title}</h3>
          <p className={styles.summary}>{skill.summary}</p>
          <ul className={styles.tools}>
            {skill.tools.map((tool) => (
              <li key={tool} className={styles.chip}>
                {tool}
              </li>
            ))}
          </ul>
          <ul className={styles.highlights}>
            {skill.highlights.map((h) => (
              <li key={h.text}>
                <span className={styles.company}>{h.company}</span>
                {h.href ? <Link href={h.href}>{h.text}</Link> : h.text}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
