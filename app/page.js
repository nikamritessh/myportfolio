import Link from 'next/link';
import {
    ArrowRight,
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
                        <p className="hero-role">{site.title}</p>

                        <p className="hero-title">
                            LLM products, voice AI, and automation — shipped end to end.
                        </p>

                        <p className="hero-desc">
                            Currently at Singularity Technologies on OutCallerAI.
                            I take features from API design and model integration through
                            to the interface people actually use.
                        </p>

                        <div className="hero-cta">
                            <Link href="/projects" className="btn btn-primary btn-lg">
                                View work <ArrowRight className="arrow" size={16} />
                            </Link>
                            <Link href="/resume" className="hero-text-link">
                                Resume
                            </Link>
                        </div>

                        <div className="hero-socials" aria-label="Social">
                            <a
                                className="icon-btn"
                                href={site.github.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub"
                            >
                                <Github size={18} />
                            </a>
                            <a
                                className="icon-btn"
                                href={site.linkedin.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                            >
                                <Linkedin size={18} />
                            </a>
                            <a
                                className="icon-btn"
                                href={gmailComposeUrl()}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Email"
                            >
                                <Mail size={18} />
                            </a>
                        </div>
                    </div>

                    <Reveal className="hero-visual" delay={0.06}>
                        <HeroAside />
                    </Reveal>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="section-head section-head--plain">
                        <h2 className="h-section">Selected work</h2>
                        <p className="section-head__description">
                            A few projects I&apos;ve designed and shipped.
                        </p>
                    </div>

                    <div className="page-stack page-stack--home">
                        {featured.map((project, i) => (
                            <Reveal key={project.slug} delay={i * 0.04}>
                                <article className={`showcase ${i % 2 === 1 ? 'reverse' : ''}`}>
                                    <Link
                                        href={`/projects/${project.slug}`}
                                        className="showcase-media"
                                        aria-label={`Open ${project.title}`}
                                    >
                                        <span className="showcase-image">
                                            <SmartImage
                                                src={project.image}
                                                alt={`${project.title} screenshot`}
                                                monogram={project.title}
                                            />
                                        </span>
                                    </Link>

                                    <div className="showcase-body">
                                        <span className="showcase-cat">
                                            {project.category} · {project.year}
                                        </span>
                                        <h3 className="showcase-title">
                                            <Link href={`/projects/${project.slug}`}>
                                                {project.title}
                                            </Link>
                                        </h3>
                                        <p className="showcase-desc">
                                            {project.description}
                                        </p>
                                        <div className="showcase-cta">
                                            <Link href={`/projects/${project.slug}`} className="link-underline">
                                                Case study <ArrowRight className="arrow" size={14} />
                                            </Link>
                                            {project.github && (
                                                <a
                                                    href={project.github}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="showcase-code"
                                                >
                                                    <Github size={14} /> Code
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </article>
                            </Reveal>
                        ))}
                    </div>

                    <div className="mt-section-sm">
                        <Link href="/projects" className="link-underline">
                            All projects <ArrowRight className="arrow" size={14} />
                        </Link>
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="section-head section-head--plain">
                        <h2 className="h-section">Technologies</h2>
                    </div>
                    <TechTabs />
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="section-head section-head--plain">
                        <h2 className="h-section">Experience</h2>
                    </div>

                    <div className="exp-preview">
                        {recentRoles.map((exp) => (
                            <div key={exp.company + exp.role} className="exp-preview-row">
                                <div>
                                    <div className="exp-preview-role">{exp.role}</div>
                                    <div className="exp-preview-co">{exp.company}</div>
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
                        <Link href="/contact" className="link-underline">
                            Get in touch <ArrowRight className="arrow" size={14} />
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
