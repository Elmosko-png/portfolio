import { profile } from '../data/profile.ts';
import { Section } from './Section.tsx';

export function About() {
  return (
    <Section id="about" eyebrow="About" title="Hi, I'm Drew">
      <div className="about-grid">
        <div className="panel prose">
          {profile.about.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="panel">
          <h3>What those jobs taught me</h3>
          <ul className="lesson-list">
            {profile.about.lessons.map((lesson) => (
              <li key={lesson.source}>
                <strong>{lesson.source}</strong>
                <span>{lesson.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <h3 className="subsection-title">How I work</h3>
      <ul className="principle-grid">
        {profile.howIWork.map((item) => (
          <li key={item.title}>
            <strong>{item.title}</strong>
            <span>{item.text}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
