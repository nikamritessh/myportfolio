import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
    ArrowLeft,
    Github,
    ExternalLink,
    Check,
    Layers,
    Server,
    Cpu,
} from 'lucide-react';
import Reveal from '../../components/Reveal';
import SmartImage from '../../components/SmartImage';
import TableOfContents from '../../components/TableOfContents';
import {
    getProjectsWithSlugs,
    getProjectBySlug,
    getRelatedProjects,
    slugify,
} from '../../utils/projects';

export function generateStaticParams() {
    return getProjectsWithSlugs().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const data = getProjectBySlug(slug);
    if (!data) return { title: 'Project not found' };
    const { project } = data;
    return {
        title: project.title,
        description: project.description,
        openGraph: { title: project.title, description: project.description },
    };
}

export default async function ProjectDetail({ params }) {
    const { slug } = await params;
    const data = getProjectBySlug(slug);
    if (!data) notFound();

    const { project, prev, next } = data;
    const related = getRelatedProjects(slug);
    const stack = project.details?.techStack;
    const hasLiveLink = Boolean(project.link && !String(project.link).includes('example.com'));

    const sections = [
        { id: 'overview', label: 'Overview' },
        ...(project.details?.pillars ? [{ id: 'focus', label: 'Focus Areas' }] : []),
        ...(project.details?.features ? [{ id: 'features', label: 'Features' }] : []),
        ...(stack ? [{ id: 'architecture', label: 'Architecture & Stack' }] : []),
        { id: 'role', label: 'My Role' },
        { id: 'related', label: 'Related Projects' },
    ];

    return (
        <article className="container page-top">
            <Link href="/projects" className="btn btn-ghost btn-sm project-back">
                <ArrowLeft size={16} /> All projects
            </Link>

            <Reveal className="project-detail-head">
                <span className="showcase-cat">{project.category} · {project.year}</span>
                <h1 className="display">{project.title}</h1>
                {project.subtitle && <p className="body-lg">{project.subtitle}</p>}
                {project.highlight && (
                    <p className="project-highlight">
                        <span className="project-highlight__label">Engineering</span>
                        {project.highlight}
                    </p>
                )}

                <div className="hero-cta">
                    {hasLiveLink && (
                        <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary"
                        >
                            {project.linkLabel || 'Open link'} <ExternalLink size={16} />
                        </a>
                    )}
                    {project.github && (
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-secondary"
                        >
                            <Github size={16} /> Source
                        </a>
                    )}
                </div>
            </Reveal>

            <Reveal delay={0.05}>
                <div className="detail-hero-image">
                    <div className="detail-hero-frame">
                        <SmartImage
                            src={project.image}
                            alt={`${project.title} interface`}
                            monogram={project.title}
                            priority
                            fit="contain"
                            sizes="(max-width: 900px) 100vw, 1100px"
                        />
                    </div>
                </div>
            </Reveal>

            <div className="meta-grid meta-grid--after-hero">
                <div className="meta-item">
                    <div className="meta-k">Category</div>
                    <div className="meta-v">{project.category}</div>
                </div>
                <div className="meta-item">
                    <div className="meta-k">Year</div>
                    <div className="meta-v">{project.year}</div>
                </div>
                <div className="meta-item">
                    <div className="meta-k">Role</div>
                    <div className="meta-v">Full Stack Developer</div>
                </div>
                <div className="meta-item">
                    <div className="meta-k">Core Stack</div>
                    <div className="meta-v">{project.tags.slice(0, 3).join(', ')}</div>
                </div>
            </div>

            <div className="detail-layout">
                <TableOfContents sections={sections} />

                <div>
                    <section id="overview" className="detail-block">
                        <h2>Overview</h2>
                        <p>{project.details?.mainDescription || project.description}</p>
                        {project.details?.extendedDescription && (
                            <p>{project.details.extendedDescription}</p>
                        )}
                    </section>

                    {project.details?.pillars && (
                        <section id="focus" className="detail-block">
                            <h2>Focus Areas</h2>
                            <div className="grid-2">
                                {project.details.pillars.map((p) => (
                                    <div key={p.label} className="note-card note-card--inline">
                                        <Check size={22} strokeWidth={1.75} className="note-card__icon" />
                                        <span className="note-card__label">{p.label}</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {project.details?.features && (
                        <section id="features" className="detail-block">
                            <h2>Key Features</h2>
                            <div className="grid-2">
                                {project.details.features.map((f) => (
                                    <div key={f.title} className="note-card">
                                        <div className="note-k">{f.title}</div>
                                        <p>{f.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {stack && (
                        <section id="architecture" className="detail-block">
                            <h2>Architecture &amp; Stack</h2>
                            <p className="detail-lead">
                                Clear separation between interface, services, and AI logic —
                                built to stay maintainable as the product grows.
                            </p>
                            <div className="grid-3">
                                <div className="note-card">
                                    <div className="note-k">
                                        <Layers size={22} strokeWidth={1.7} /> Frontend
                                    </div>
                                    <ul className="stack-list">
                                        {stack.frontend.map((t) => (
                                            <li key={t}>{t}</li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="note-card">
                                    <div className="note-k">
                                        <Server size={22} strokeWidth={1.7} /> Backend
                                    </div>
                                    <ul className="stack-list">
                                        {stack.backend.map((t) => (
                                            <li key={t}>{t}</li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="note-card">
                                    <div className="note-k">
                                        <Cpu size={22} strokeWidth={1.7} /> AI &amp; Infra
                                    </div>
                                    <ul className="stack-list">
                                        {stack.ai.map((t) => (
                                            <li key={t}>{t}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </section>
                    )}

                    <section id="role" className="detail-block">
                        <h2>My Role</h2>
                        <p>
                            I owned this project end to end — from problem framing and system
                            architecture through backend services, AI integration, and the
                            production interface for {project.title}.
                        </p>
                        <div className="showcase-tags">
                            {project.tags.map((t) => (
                                <span key={t} className="tag">{t}</span>
                            ))}
                        </div>
                    </section>

                    <section id="related" className="detail-block detail-block--last">
                        <h2>Related Projects</h2>
                        <div className="grid-2">
                            {related.map((r) => (
                                <Link key={r.slug} href={`/projects/${r.slug}`} className="related-card">
                                    <span className="showcase-cat">{r.category}</span>
                                    <h3>{r.title}</h3>
                                    <p>{r.description}</p>
                                </Link>
                            ))}
                        </div>
                    </section>

                    <div className="prevnext">
                        {prev ? (
                            <Link href={`/projects/${slugify(prev.title)}`}>
                                <div className="pn-label">← Previous</div>
                                <div className="pn-title">{prev.title}</div>
                            </Link>
                        ) : (
                            <span />
                        )}
                        {next ? (
                            <Link href={`/projects/${slugify(next.title)}`} className="next">
                                <div className="pn-label">Next →</div>
                                <div className="pn-title">{next.title}</div>
                            </Link>
                        ) : (
                            <span />
                        )}
                    </div>
                </div>
            </div>
        </article>
    );
}
