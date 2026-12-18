import Link from 'next/link';
import { ArrowUpRight, Github, Mail, Linkedin, ArrowRight } from 'lucide-react';
import Reveal from './components/Reveal';
import SmartImage from './components/SmartImage';
import TechBadges from './components/TechBadges';
import TechTabs from './components/TechTabs';
import { getProjectsWithSlugs } from './utils/projects';

const site = {
    title: 'Ritesh Nikam',
    role: 'Full Stack & AI Engineer',
    bio: 'Full-stack software engineer building high-performance web applications, API backends, and production AI systems.',
    email: 'hello@ritessh.dev',
    github: { label: 'GitHub', url: 'https://github.com/nikamritessh' },
    linkedin: { label: 'LinkedIn', url: 'https://www.linkedin.com/in/ritessh-nikam' },
};

function gmailComposeUrl() {
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(site.email)}`;
}

const recentRoles = [
    {
        company: 'Elvaro Technologies',
        role: 'Founder',
        period: 'Nov 2026 — Present',
        desc: 'Building practical software products, AI solutions, automation, and focused client systems for real businesses.',
        logo: '/brand/elvaro-logo.avif',
        url: 'https://elvarotechnologies.com',
    },
    {
        company: 'Freelance / Consultant',
        role: 'Full Stack & AI Lead',
        period: '2024 — Present',
        desc: 'Delivering end-to-end voice AI agents, Next.js web applications, and LLM orchestration layers for clients.',
    },
    {
        company: 'Singularity Technologies',
        role: 'Software Engineer',
        period: '2024 — Present',
        desc: 'Architected live call orchestration, voice synthesis, and campaign dashboards with FastAPI and Next.js.',
    },
];

export default function Home() {
    const projects = getProjectsWithSlugs();
    const flagship = projects.find((p) => p.featured) || projects[0];
    const secondaryProjects = projects.filter((p) => p.slug !== flagship?.slug).slice(0, 4);

    return (
        <div className="clean-landing">
            {/* —— HERO SECTION —— */}
            <section className="section page-top" id="hero">
                <div className="container-narrow">
                    <Reveal>
                        <div className="clean-hero__eyebrow">
                            <span className="clean-hero__eyebrow-line" aria-hidden="true" />
                            <span>Independent engineer · Mumbai, India</span>
                        </div>

                        <h1 className="clean-hero__title">
                            Ritesh Nikam
                        </h1>

                        <p className="clean-hero__role">{site.role}</p>

                        <div className="clean-hero__company">
                            <span>Founder</span>
                            <span className="clean-hero__company-separator" aria-hidden="true">·</span>
                            <a href="https://elvarotechnologies.com" target="_blank" rel="noopener noreferrer">
                                Elvaro Technologies <ArrowUpRight size={13} />
                            </a>
                        </div>

                        <p className="clean-hero__bio">
                            {site.bio}
                        </p>

                        <div className="clean-hero__actions">
                            <Link href="#work" className="btn btn-primary btn-sm">
                                View selected work <ArrowRight size={14} />
                            </Link>
                            <Link href="/contact" className="btn btn-secondary btn-sm">
                                Start a conversation <ArrowUpRight size={14} />
                            </Link>
                        </div>

                        <div className="clean-hero__icon-actions">
                            <a
                                href={gmailComposeUrl()}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="icon-action-btn"
                                aria-label="Send Email"
                                title="Send Email"
                            >
                                <Mail size={18} />
                            </a>
                            <a
                                href={site.github.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="icon-action-btn"
                                aria-label="GitHub Profile"
                                title="GitHub Profile"
                            >
                                <Github size={18} />
                            </a>
                            <a
                                href={site.linkedin.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="icon-action-btn"
                                aria-label="LinkedIn Profile"
                                title="LinkedIn Profile"
                            >
                                <Linkedin size={18} />
                            </a>
                        </div>
                    </Reveal>
                </div>
            </section>

            <hr className="divider-line" />

            {/* —— FEATURED WORK —— */}
            <section className="section" id="work">
                <div className="container-narrow">
                    <Reveal className="clean-section-head">
                        <h2 className="clean-section-title">Selected Work</h2>
                        <Link href="/projects" className="link-underline">
                            All Projects ({projects.length}) <ArrowUpRight size={14} />
                        </Link>
                    </Reveal>

                    {/* Flagship Case Study */}
                    {flagship && (
                        <Reveal>
                            <article className="clean-flagship">
                                <Link href={`/projects/${flagship.slug}`} className="clean-flagship__media">
                                    <SmartImage
                                        src={flagship.image}
                                        alt={`${flagship.title} preview`}
                                        monogram={flagship.title}
                                        fit="cover"
                                        priority
                                    />
                                </Link>

                                <div className="clean-flagship__info">
                                    <div className="clean-flagship__meta">
                                        <span>{flagship.category}</span>
                                        <span>·</span>
                                        <span>{flagship.year}</span>
                                    </div>

                                    <h3 className="clean-flagship__title">
                                        <Link href={`/projects/${flagship.slug}`}>
                                            {flagship.title}
                                        </Link>
                                    </h3>

                                    <p className="clean-flagship__desc">{flagship.description}</p>

                                    <div className="clean-flagship__tags">
                                        <TechBadges tags={flagship.tags} limit={7} />
                                    </div>

                                    <div className="clean-flagship__actions">
                                        <Link href={`/projects/${flagship.slug}`} className="btn btn-primary btn-sm">
                                            Read Case Study <ArrowUpRight size={14} />
                                        </Link>
                                        {flagship.github && (
                                            <a href={flagship.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                                                <Github size={14} /> Code
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </article>
                        </Reveal>
                    )}

                    {/* Secondary Case Studies */}
                    <div className="clean-project-list">
                        {secondaryProjects.map((project, i) => (
                            <Reveal key={project.slug} delay={i * 0.04}>
                                <article className="clean-project-row" style={{ position: 'relative', cursor: 'pointer' }}>
                                    <Link
                                        href={`/projects/${project.slug}`}
                                        style={{ position: 'absolute', inset: 0, zIndex: 1, cursor: 'pointer' }}
                                        aria-label={`Open ${project.title}`}
                                    />
                                    <div className="clean-project-row__main" style={{ position: 'relative', zIndex: 2 }}>
                                        <div className="clean-project-row__meta">
                                            <span>{project.category}</span>
                                            <span>·</span>
                                            <span>{project.year}</span>
                                        </div>
                                        <h3 className="clean-project-row__title">
                                            {project.title}
                                        </h3>
                                        <p className="clean-project-row__desc">{project.description}</p>
                                    </div>

                                    <div className="clean-project-row__side" style={{ position: 'relative', zIndex: 2 }}>
                                        <div className="clean-project-row__tags">
                                            <TechBadges tags={project.tags} limit={4} />
                                        </div>
                                        <span className="clean-project-row__link">
                                            <ArrowUpRight size={16} />
                                        </span>
                                    </div>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <hr className="divider-line" />

            {/* —— WORKING STACK —— */}
            <section className="section" id="stack">
                <div className="container-narrow">
                    <Reveal className="clean-section-head">
                        <h2 className="clean-section-title">Technologies &amp; Tools</h2>
                        <p className="clean-section-desc">Production stack across frontend, backend, AI, databases, and DevOps.</p>
                    </Reveal>

                    <Reveal>
                        <TechTabs />
                    </Reveal>
                </div>
            </section>

            <hr className="divider-line" />

            {/* —— EXPERIENCE TIMELINE —— */}
            <section className="section" id="experience">
                <div className="container-narrow">
                    <Reveal className="clean-section-head">
                        <h2 className="clean-section-title">Experience</h2>
                        <Link href="/experience" className="link-underline">
                            Full Timeline <ArrowRight size={14} />
                        </Link>
                    </Reveal>

                    <div className="clean-exp-list">
                        {recentRoles.map((exp, index) => (
                            <Reveal key={exp.company + exp.role} delay={index * 0.04}>
                                <div className="clean-exp-row">
                                    <div className="clean-exp-row__meta">
                                        <span>{exp.period}</span>
                                    </div>
                                    <div className="clean-exp-row__main">
                                        <h3 className="clean-exp-row__role">{exp.role}</h3>
                                        <div className="clean-exp-row__company-line">
                                            {exp.url ? (
                                                <a className="clean-exp-row__company-link" href={exp.url} target="_blank" rel="noopener noreferrer">
                                                    {exp.logo && (
                                                        <span className="clean-exp-row__company-logo">
                                                            <SmartImage src={exp.logo} alt={`${exp.company} logo`} monogram="E" fit="contain" />
                                                        </span>
                                                    )}
                                                    <span className="clean-exp-row__company">{exp.company}</span>
                                                </a>
                                            ) : (
                                                <p className="clean-exp-row__company">{exp.company}</p>
                                            )}
                                        </div>
                                        <p className="clean-exp-row__desc">{exp.desc}</p>
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <hr className="divider-line" style={{ margin: '32px 0 0' }} />

            {/* —— CONTACT CTA —— */}
            <section className="section" id="contact" style={{ padding: '24px 0 48px' }}>
                <div className="container-narrow">
                    <Reveal>
                        <div className="text-xs font-mono uppercase tracking-wider text-muted mb-2.5">
                            Get in Touch
                        </div>

                        <h2 style={{ fontSize: 'clamp(1.5rem, 3.2vw, 2.1rem)', fontWeight: 650, letterSpacing: '-0.03em', color: 'var(--text-primary)', marginBottom: '10px' }}>
                            Let&apos;s build something exceptional.
                        </h2>

                        <p style={{ fontSize: '0.9375rem', lineHeight: '1.65', color: 'var(--text-secondary)', maxWidth: '580px', marginBottom: '24px' }}>
                            Available for full-stack engineering roles, voice AI development, and client consulting.
                            I typically respond within 24 hours.
                        </p>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                            <a href={gmailComposeUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                                <Mail size={16} /> Send Email
                            </a>
                            <Link href="/contact" className="btn btn-secondary">
                                Contact Form <ArrowUpRight size={16} />
                            </Link>
                            <a href={site.github.url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">
                                GitHub <ArrowUpRight size={14} />
                            </a>
                            <a href={site.linkedin.url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">
                                LinkedIn <ArrowUpRight size={14} />
                            </a>
                        </div>
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
