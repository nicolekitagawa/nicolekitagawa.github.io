import React from 'react';
import {education, jobs, skillGroups, summary} from '@site/src/data/resume';
import styles from './Resume.module.css';

export default function Resume(): React.JSX.Element {
  return (
    <div className={styles.resume}>
      <p>{summary}</p>
      <a className={styles.download} href="/Nicole_Kitagawa_Resume.pdf" download>
        Download resume (PDF)
      </a>

      <details className={styles.details}>
        <summary>View full resume</summary>
        <h3 className={styles.heading}>Work experience</h3>
        {jobs.map((job) => (
          <article key={job.company} className={styles.entry}>
            <div className={styles.entryHeader}>
              <h4 className={styles.entryTitle}>{job.company}</h4>
              <span className={styles.dates}>{job.dates}</span>
            </div>
            <p className={styles.role}>{job.title}</p>
            <ul>
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}

        <h3 className={styles.heading}>Skills</h3>
        <dl className={styles.skills}>
          {skillGroups.map((group) => (
            <div key={group.label}>
              <dt>{group.label}</dt>
              <dd>{group.items}</dd>
            </div>
          ))}
        </dl>

        <h3 className={styles.heading}>Education</h3>
        <div className={styles.entryHeader}>
          <h4 className={styles.entryTitle}>{education.school}</h4>
          <span className={styles.dates}>{education.dates}</span>
        </div>
        <p>{education.degree}</p>
      </details>
    </div>
  );
}
