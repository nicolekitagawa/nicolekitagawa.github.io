import React from 'react';
import Link from '@docusaurus/Link';
import {featuredSamples, sampleGroups} from '@site/src/data/samples';
import styles from './SampleList.module.css';

export default function SampleList(): React.JSX.Element {
  return (
    <>
      <h3 className={styles.subheading}>Featured</h3>
      <div className={styles.grid}>
        {featuredSamples.map((sample) => (
          <article key={sample.href} className={`${styles.card} ${styles.featured}`}>
            <p className={styles.company}>{sample.company}</p>
            <h4 className={styles.featuredTitle}>
              <Link href={sample.href}>{sample.title}</Link>
            </h4>
            <p>{sample.context}</p>
            {sample.more && (
              <div className={styles.more}>
                <p className={styles.moreLabel}>More from this doc set</p>
                <ul>
                  {sample.more.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href}>{item.title}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <svg className={styles.arrow} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 17 17 7M8 7h9v9" />
            </svg>
          </article>
        ))}
      </div>

      <h3 className={styles.subheading}>By type</h3>
      <div className={styles.grid}>
        {sampleGroups.map((group) => (
          <section key={group.type} className={styles.card}>
            <h4 className={styles.type}>{group.type}</h4>
            <p className={styles.blurb}>{group.blurb}</p>
            <ul className={styles.list}>
              {group.items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.title}</Link>
                  {item.note && <span className={styles.note}> ({item.note})</span>}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
