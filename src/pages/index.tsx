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
            to admin guides and in-product help. Currently, I own the documentation for
            Glean's flagship AI harness and administration guide, and contribute to the
            team's agentic and automated tooling. Before that, I wrote for developers,
            users, and administrators at C3 AI and Splunk.
          </p>
        </div>
      </header>
      <main className="container margin-vert--lg">
        <Heading as="h2" id="samples">
          Writing samples
        </Heading>
        <SampleList />
        <Heading as="h2" id="skills" className="margin-top--xl">
          Skills
        </Heading>
        <Skills />
        <Heading as="h2" className="margin-top--xl">
          Contact me
        </Heading>
        <p>
          Email me at <Link href="mailto:nicole27nguyen@gmail.com">nicole27nguyen@gmail.com</Link>.
        </p>
      </main>
    </Layout>
  );
}
