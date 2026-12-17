import React, {useEffect, useState} from 'react';
import styles from './SectionNav.module.css';

const sections = [
  {id: 'samples', label: 'Writing samples'},
  {id: 'skills', label: 'Skills'},
  {id: 'resume', label: 'Resume'},
  {id: 'contact', label: 'Contact me'},
];

/** Returns the id of the section being read, or undefined above the first one. */
function useActiveSection(): string | undefined {
  const [active, setActive] = useState<string>();

  useEffect(() => {
    function update() {
      const atBottom =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      // The last sections can share the bottom of the page, so prefer the one that was clicked.
      const clicked = sections.find(({id}) => {
        const heading = window.location.hash === `#${id}` && document.getElementById(id);
        return heading && heading.getBoundingClientRect().top >= 0;
      });
      const current = atBottom
        ? (clicked ?? sections[sections.length - 1])
        : sections
            .filter(({id}) => {
              const heading = document.getElementById(id);
              return heading && heading.getBoundingClientRect().top <= window.innerHeight * 0.35;
            })
            .pop();
      setActive(current?.id);
    }
    update();
    window.addEventListener('scroll', update, {passive: true});
    window.addEventListener('resize', update);
    window.addEventListener('hashchange', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      window.removeEventListener('hashchange', update);
    };
  }, []);

  return active;
}

/** A bar that stays at the top of the homepage and links to each section. */
export default function SectionNav(): React.JSX.Element {
  const active = useActiveSection();
  return (
    <nav className={styles.bar} aria-label="On this page">
      <div className={`container ${styles.links}`}>
        {sections.map(({id, label}) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}
