import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import SampleList from '@site/src/components/SampleList';
import styles from './index.module.css';

export default function Home(): React.JSX.Element {
  return (
    <Layout
      title="Technical writer"
      description="Portfolio of Nicole Kitagawa, a technical writer for software documentation and UI text.">
      <header className={styles.hero}>
        <div className="container">
          <h1 className={styles.title}>Hi, I'm Nicole Kitagawa.</h1>
          <p className={styles.subtitle}>
            I'm a proactive, detailed, and learning-obsessed technical writer. I write
            documentation and UI text for software products.
          </p>
        </div>
      </header>
      <main className="container margin-vert--lg">
        <h2>Writing samples</h2>
        <SampleList />
        <h2 className="margin-top--xl">Contact me</h2>
        <p>
          Email me at <Link href="mailto:nicole27nguyen@gmail.com">nicole27nguyen@gmail.com</Link>.
        </p>
      </main>
    </Layout>
  );
}
