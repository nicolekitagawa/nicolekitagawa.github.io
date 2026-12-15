import React from 'react';
import Link from '@docusaurus/Link';
import {sampleGroups} from '@site/src/data/samples';
import styles from './SampleList.module.css';

export default function SampleList(): React.JSX.Element {
  return (
    <div className={styles.grid}>
      {sampleGroups.map((group) => (
        <section key={group.type} className={styles.card}>
          <h3 className={styles.type}>{group.type}</h3>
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
  );
}
