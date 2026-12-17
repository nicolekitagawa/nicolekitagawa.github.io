import React, {useRef} from 'react';
import {education, jobs, skillGroups, summary} from '@site/src/data/resume';
import styles from './Resume.module.css';

export default function Resume(): React.JSX.Element {
  const details = useRef<HTMLDetailsElement>(null);

  /** Prints only the resume, with the dropdown open. Print styles are in Resume.module.css. */
  function printResume() {
    const root = document.documentElement;
    const dropdown = details.current;
    const wasOpen = dropdown?.open ?? false;
    if (dropdown) dropdown.open = true;
    const pageTitle = document.title;
    document.title = 'Nicole Kitagawa Resume'; // Browsers use this as the PDF's file name.
    root.dataset.print = 'resume';
    window.addEventListener(
      'afterprint',
      () => {
        delete root.dataset.print;
        document.title = pageTitle;
        if (dropdown) dropdown.open = wasOpen;
      },
      {once: true},
    );
    window.print();
  }

  return (
    <div className={styles.resume} data-resume>
      <div className={styles.printHeader}>
        <p className={styles.name}>Nicole Kitagawa</p>
        <p className={styles.contact}>
          <span>San Jose, CA</span>
          <a href="mailto:nicole27nguyen@gmail.com">nicole27nguyen@gmail.com</a>
          <a href="https://www.linkedin.com/in/nicole27nguyen/">linkedin.com/in/nicole27nguyen</a>
        </p>
      </div>

      <p>{summary}</p>
      <button type="button" className={styles.print} onClick={printResume}>
        Print or save as PDF
      </button>

      <details ref={details} className={styles.details}>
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
