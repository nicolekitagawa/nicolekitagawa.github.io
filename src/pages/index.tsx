import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import SampleList from '@site/src/components/SampleList';
import Skills from '@site/src/components/Skills';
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
            I'm a senior technical writer with 8+ years of turning complex enterprise
            software into clear docs and UI text, from API references and developer guides
            to admin guides and in-product help. These days I own the documentation for
            Glean's flagship AI harness. Before that, I wrote for developers at C3 AI and
            spent seven years at Splunk, growing from Technical Writer to Senior Staff
            Technical Writer.
          </p>
        </div>
      </header>
      <main className="container margin-vert--lg">
        <Heading as="h2" id="skills">Skills</Heading>
        <Skills />
        <Heading as="h2" id="samples" className="margin-top--xl">
          Writing samples
        </Heading>
        <SampleList />
        <h2 className="margin-top--xl">Contact me</h2>
        <p>
          Email me at <Link href="mailto:nicole27nguyen@gmail.com">nicole27nguyen@gmail.com</Link>.
        </p>
      </main>
    </Layout>
  );
}
