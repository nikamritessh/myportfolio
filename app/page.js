import Link from 'next/link';
import {
    ArrowRight,
    ArrowUpRight,
    FileText,
    Github,
    Linkedin,
    Mail,
} from 'lucide-react';
import Reveal from './components/Reveal';
import HeroAside from './components/HeroAside';
import SmartImage from './components/SmartImage';
import TechTabs from './components/TechTabs';
import { getProjectsWithSlugs } from './utils/projects';
import { experiences } from './data';
import { site, gmailComposeUrl } from './data/site';

export default function Home() {
    const projects = getProjectsWithSlugs();
    const featured = projects.slice(0, 3);
    const recentRoles = experiences.slice(0, 3);

    return (
        <>
            <section className="home-hero page-top">
                <div className="container hero">
                    <div className="hero-copy">
                        <h1 className="hero-name">{site.name}</h1>
                        <p className="hero-role">
                            Software Engineer · Full-Stack · AI Builder
                        </p>

                        <p className="hero-title">
                            Building intelligent software, from idea to production.
                        </p>

                        <p className="hero-desc">
                            Currently at Singularity Technologies on OutCallerAI — from API design
                            and model integration to the interface people use.
                        </p>

                        <div className="hero-cta">
                            <Link href="/projects" className="btn btn-primary btn-lg">
                                View my work <ArrowRight className="arrow" size={16} />
                            </Link>
                            <Link href={site.resumePage || '/resume'} className="btn btn-secondary btn-lg">
                                <FileText size={16} /> Download Resume
                            </Link>
                        </div>

                        <div className="hero-socials" aria-label="Social">
                            <a
                                className="hero-social"
                                href={site.github.url}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Github size={18} strokeWidth={1.75} />
                                <span>GitHub</span>
                            </a>
                            <a
                                className="hero-social"
                                href={site.linkedin.url}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Linkedin size={18} strokeWidth={1.75} />
                                <span>LinkedIn</span>
                            </a>
                            <a
                                className="hero-social"
                                href={gmailComposeUrl()}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Mail size={18} strokeWidth={1.75} />
                                <span>Email</span>
                            </a>
                        </div>
                    </div>

                    <Reveal delay={0.06} className="hero-aside-wrap">
                        <HeroAside />
                    </Reveal>
                </div>

            </section>

            <section className="section" id="work">
                <div className="container">
                    <div className="section-head section-head--featured">
                        <div>
                            <span className="eyebrow">Featured Projects</span>
                            <h2 className="h-section">Selected work</h2>
                        </div>
                        <Link href="/projects" className="section-head__link">
                            View all projects <ArrowRight className="arrow" size={14} />
                        </Link>
                    </div>

                    <div className="feature-cards">
                        {featured.map((project, i) => (
                            <Reveal key={project.slug} delay={i * 0.04}>
                                <article className="feature-card">
                                    <Link
                                        href={`/projects/${project.slug}`}
                                        className="feature-card__media"
                                        aria-label={`Open ${project.title}`}
                                    >
                                        <SmartImage
                                            src={project.image}
                                            alt={`${project.title} screenshot`}
                                            monogram={project.title}
                                            fit="cover"
                                            sizes="(max-width: 900px) 100vw, 33vw"
                                            priority={i === 0}
                                        />
                                    </Link>
                                    <div className="feature-card__body">
                                        <div className="feature-card__row">
                                            <h3 className="feature-card__title">
                                                <Link href={`/projects/${project.slug}`}>
                                                    {project.title}
                                                </Link>
                                            </h3>
                                            <Link
                                                href={`/projects/${project.slug}`}
                                                className="feature-card__arrow"
                                                aria-label={`${project.title} case study`}
                                            >
                                                <ArrowUpRight size={18} strokeWidth={1.75} />
                                            </Link>
                                        </div>
                                        <p className="feature-card__desc">{project.description}</p>
                                    </div>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="section-head section-head--plain">
                        <h2 className="h-section">Technologies</h2>
                        <p className="section-head__description">
                            Tools I use across product interfaces, APIs, and AI systems.
                        </p>
                    </div>
                    <TechTabs />
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="section-head section-head--plain">
                        <h2 className="h-section">Experience</h2>
                        <p className="section-head__description">
                            Full-time product work alongside selected contract and freelance engagements.
                        </p>
                    </div>

                    <div className="exp-preview">
                        {recentRoles.map((exp) => (
                            <div key={exp.company + exp.role} className="exp-preview-row">
                                <div>
                                    <div className="exp-preview-role">{exp.role}</div>
                                    <div className="exp-preview-co">
                                        {exp.company}
                                        {exp.engagement ? ` · ${exp.engagement}` : ''}
                                    </div>
                                    {exp.details?.[0] && (
                                        <p className="exp-preview-note">{exp.details[0]}</p>
                                    )}
                                </div>
                                <div className="exp-preview-period">{exp.period}</div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-section-sm">
                        <Link href="/experience" className="link-underline">
                            Full timeline <ArrowRight className="arrow" size={14} />
                        </Link>
                    </div>
                </div>
            </section>

            <section className="section section-tight">
                <div className="container">
                    <div className="cta-band cta-band--plain">
                        <div>
                            <h2>Open to full-time roles and contract work</h2>
                            <p>Building an AI product or hiring an engineer? Let&apos;s talk.</p>
                        </div>
                        <Link href="/contact" className="btn btn-primary">
                            Get in touch <ArrowRight className="arrow" size={14} />
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
