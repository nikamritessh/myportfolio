import {
  Award,
  ExternalLink,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import ResumeActions from './ResumeActions';
import { parseResume } from './parseCv';

export const metadata = {
  title: 'Resume',
  description:
    'Resume of Ritesh Nikam — Software Engineer, Full Stack Developer, Voice AI & Cloud Systems.',
};

const CONTACT_ICONS = {
  location: MapPin,
  phone: Phone,
  email: Mail,
  linkedin: Linkedin,
  github: Github,
  web: Globe,
};

function Inline({ parts }) {
  return (parts || []).map((part, index) => {
    if (part.type === 'strong') {
      return <strong key={index}>{part.text}</strong>;
    }
    if (part.type === 'em') {
      return <em key={index}>{part.text}</em>;
    }
    if (part.type === 'link') {
      return (
        <a key={index} href={part.href} target="_blank" rel="noopener noreferrer">
          {part.text}
          <ExternalLink size={11} className="resume-ext" />
        </a>
      );
    }
    return <span key={index}>{part.text}</span>;
  });
}

function SectionTitle({ children, id }) {
  return (
    <h2 className="resume-kicker" id={id}>
      {children}
    </h2>
  );
}

function ContactRow({ contact }) {
  const Icon = CONTACT_ICONS[contact.kind] || Globe;
  const content = (
    <>
      <Icon size={14} />
      <span>{contact.label}</span>
    </>
  );

  if (contact.href) {
    const external = contact.href.startsWith('http');
    return (
      <a
        className="resume-contact"
        href={contact.href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
      >
        {content}
      </a>
    );
  }

  return <div className="resume-contact">{content}</div>;
}

export default function ResumePage() {
  const resume = parseResume();
  const initials = resume.name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2);

  const jump = [
    { href: '#summary', label: 'Summary' },
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#skills', label: 'Skills' },
    { href: '#education', label: 'Education' },
    { href: '#credentials', label: 'Certifications' },
  ];

  return (
    <section className="container page-top resume-page pb-16">
      <header className="resume-page-head no-print">
        <div>
          <span className="eyebrow">Document / Curriculum Vitae</span>
          <h1 className="display">Professional resume</h1>
          <p>
            A hiring-ready profile covering production engineering, AI systems,
            and shipped products.
          </p>
        </div>
        <ResumeActions />
      </header>

      <nav className="resume-jump no-print" aria-label="Resume sections">
        {jump.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>

      {/* Traditional 2-Column Resume Template */}
      <article className="resume-doc">
        <header className="resume-masthead">
          <div className="resume-identity">
            <span className="resume-mark" aria-hidden="true">
              {initials}
            </span>
            <div>
              <p className="resume-label">Full Stack &amp; AI Engineer</p>
              <h2 className="resume-name">{resume.name}</h2>
              <p className="resume-tagline">{resume.tagline}</p>
              <p className="resume-print-contacts">
                {resume.contacts.map((contact) => contact.label).join('  ·  ')}
              </p>
            </div>
          </div>
          <div className="resume-masthead-meta">
            <span className="resume-avail">Open to full-time roles</span>
            <p>Mumbai · Remote / Hybrid</p>
          </div>
        </header>

        <section className="resume-lead" aria-labelledby="summary">
          <SectionTitle id="summary">Professional summary</SectionTitle>
          <p className="resume-summary">
            <Inline parts={resume.summary} />
          </p>
        </section>

        <div className="resume-body">
          {/* Left Rail (Contact, Skills, Education, Certifications) */}
          <aside className="resume-rail">
            <section className="resume-block resume-block-contact" aria-labelledby="contact">
              <SectionTitle id="contact">Contact</SectionTitle>
              <div className="resume-contact-list">
                {resume.contacts.map((contact) => (
                  <ContactRow key={`${contact.kind}-${contact.label}`} contact={contact} />
                ))}
              </div>
            </section>

            <section className="resume-block" aria-labelledby="skills">
              <SectionTitle id="skills">Technical skills</SectionTitle>
              <div className="resume-skill-groups">
                {resume.skills.map((group) => (
                  <div key={group.label} className="resume-skill-group">
                    <h3>{group.label}</h3>
                    <p>{group.items.join(' · ')}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="resume-block" aria-labelledby="education">
              <SectionTitle id="education">Education</SectionTitle>
              <div className="resume-edu-list">
                {resume.education.map((row) => (
                  <div key={row.degree} className="resume-edu">
                    <div className="resume-edu-top">
                      <strong>{row.degree}</strong>
                      <span>{row.year}</span>
                    </div>
                    <p>{row.school}</p>
                    <p className="resume-edu-detail">{row.detail}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="resume-block" aria-labelledby="credentials">
              <SectionTitle id="credentials">Certifications</SectionTitle>
              <ul className="resume-plain-list">
                {resume.certifications.map((item, index) => (
                  <li key={index}>
                    <Inline parts={item} />
                  </li>
                ))}
              </ul>
            </section>

            {resume.achievements.length > 0 && (
              <section className="resume-block" aria-labelledby="achievements">
                <SectionTitle id="achievements">Recognition</SectionTitle>
                <ul className="resume-plain-list">
                  {resume.achievements.map((item, index) => (
                    <li key={index}>
                      <Award size={14} className="resume-award" />
                      <span>
                        <Inline parts={item} />
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {resume.languages.length > 0 && (
              <section className="resume-block" aria-labelledby="languages">
                <SectionTitle id="languages">Languages</SectionTitle>
                <p className="resume-languages">{resume.languages.join(' · ')}</p>
              </section>
            )}
          </aside>

          {/* Right Main Content (Work Experience & Projects) */}
          <div className="resume-main">
            <section className="resume-block" aria-labelledby="experience">
              <SectionTitle id="experience">Work experience</SectionTitle>
              <div className="resume-entries">
                {resume.experience.map((role) => (
                  <article
                    key={`${role.org}-${role.role}`}
                    className={`resume-entry${role.current ? ' is-current' : ''}`}
                  >
                    <div className="resume-entry-head">
                      <div>
                        <h3>{role.role}</h3>
                        <p className="resume-org">
                          {role.org}
                          <span> · {role.location}</span>
                        </p>
                      </div>
                      <div className="resume-dates">
                        {role.current && <span className="resume-now">Current</span>}
                        <time>{role.dates}</time>
                      </div>
                    </div>
                    {role.tech.length > 0 && (
                      <div className="resume-tech">
                        {role.tech.map((item) => (
                          <span key={item}>{item}</span>
                        ))}
                      </div>
                    )}
                    <ul>
                      {role.items.map((item, index) => (
                        <li key={index}>
                          <Inline parts={item} />
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            <section className="resume-block" aria-labelledby="projects">
              <SectionTitle id="projects">Selected projects</SectionTitle>
              <div className="resume-entries">
                {resume.projects.map((project) => (
                  <article key={project.name} className="resume-entry">
                    <div className="resume-entry-head">
                      <h3>{project.name}</h3>
                    </div>
                    {project.tech.length > 0 && (
                      <div className="resume-tech">
                        {project.tech.map((item) => (
                          <span key={item}>{item}</span>
                        ))}
                      </div>
                    )}
                    <ul>
                      {project.items.map((item, index) => (
                        <li key={index}>
                          <Inline parts={item} />
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </div>
      </article>
    </section>
  );
}
