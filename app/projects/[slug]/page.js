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
import TechBadges from '../../components/TechBadges';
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

    return (
        <article className="container-narrow page-top" style={{ paddingBottom: '64px' }}>
            {/* Back Link */}
            <Link href="/projects" className="btn btn-ghost btn-sm project-back" style={{ marginBottom: '20px' }}>
                <ArrowLeft size={15} /> All Work
            </Link>

            {/* Title & Bio */}
            <Reveal className="project-detail-head">
                <span className="showcase-cat">{project.category} · {project.year}</span>
                <h1 className="display" style={{ marginTop: '6px', marginBottom: '8px', fontSize: 'clamp(1.75rem, 3.2vw, 2.35rem)' }}>
                    {project.title}
                </h1>
                {project.subtitle && (
                    <p className="body-lg" style={{ marginTop: '0', marginBottom: '14px', fontSize: '0.975rem' }}>
                        {project.subtitle}
                    </p>
                )}
                
                <p style={{ fontSize: '0.90rem', lineHeight: '1.65', color: 'var(--text-secondary)', maxWidth: '640px', marginBottom: '18px' }}>
                    {project.description}
                </p>

                <div className="hero-cta" style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '16px' }}>
                    {hasLiveLink && (
                        <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary btn-sm"
                        >
                            {project.linkLabel || 'Open Live Site'} <ExternalLink size={14} />
                        </a>
                    )}
                    {project.github && (
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-secondary btn-sm"
                        >
                            <Github size={14} /> GitHub Code
                        </a>
                    )}
                </div>

                <div style={{ marginTop: '12px' }}>
                    <TechBadges tags={project.tags} limit={8} />
                </div>
            </Reveal>

            {/* Contained Hero Image */}
            {project.image && (
                <Reveal delay={0.04}>
                    <div className="detail-hero-image" style={{ marginTop: '28px' }}>
                        <div className="detail-hero-frame">
                            <SmartImage
                                src={project.image}
                                alt={`${project.title} interface`}
                                monogram={project.title}
                                priority
                                fit="contain"
                            />
                        </div>
                    </div>
                </Reveal>
            )}

            {/* Specs Bar */}
            <div className="meta-grid meta-grid--after-hero" style={{ marginTop: '24px', marginBottom: '32px', padding: '12px 18px' }}>
                <div className="meta-item">
                    <div className="meta-k">Category</div>
                    <div className="meta-v" style={{ fontSize: '0.875rem' }}>{project.category}</div>
                </div>
                <div className="meta-item">
                    <div className="meta-k">Year</div>
                    <div className="meta-v" style={{ fontSize: '0.875rem' }}>{project.year}</div>
                </div>
                <div className="meta-item">
                    <div className="meta-k">Role</div>
                    <div className="meta-v" style={{ fontSize: '0.875rem' }}>Full Stack / AI Lead</div>
                </div>
                <div className="meta-item">
                    <div className="meta-k">Core Stack</div>
                    <div className="meta-v" style={{ fontSize: '0.875rem' }}>{project.tags.slice(0, 3).join(', ')}</div>
                </div>
            </div>

            {/* Main Content Flow */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
                {/* Overview */}
                <section id="overview" className="detail-block" style={{ paddingBottom: 0 }}>
                    <h2 style={{ fontSize: '1.25rem', marginBottom: '10px' }}>Overview</h2>
                    <p style={{ fontSize: '0.90rem', lineHeight: '1.65' }}>{project.details?.mainDescription || project.description}</p>
                    {project.details?.extendedDescription && (
                        <p style={{ fontSize: '0.90rem', lineHeight: '1.65', marginTop: '10px' }}>{project.details.extendedDescription}</p>
                    )}
                </section>

                {/* Focus Areas - Compact Minimal Cards */}
                {project.details?.pillars && (
                    <section id="focus" className="detail-block" style={{ paddingBottom: 0 }}>
                        <h2 style={{ fontSize: '1.25rem', marginBottom: '12px' }}>Focus Areas</h2>
                        <div className="grid-2" style={{ gap: '10px' }}>
                            {project.details.pillars.map((p) => (
                                <div key={p.label} className="note-card note-card--inline" style={{ padding: '10px 14px', borderRadius: '8px' }}>
                                    <Check size={16} className="note-card__icon" style={{ color: 'var(--color-accent)' }} />
                                    <span className="note-card__label" style={{ fontSize: '0.85rem', fontWeight: 500 }}>{p.label}</span>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Key Features - Compact Minimal Cards */}
                {project.details?.features && (
                    <section id="features" className="detail-block" style={{ paddingBottom: 0 }}>
                        <h2 style={{ fontSize: '1.25rem', marginBottom: '12px' }}>Key Features</h2>
                        <div className="grid-2" style={{ gap: '12px' }}>
                            {project.details.features.map((f) => (
                                <div key={f.title} className="note-card" style={{ padding: '12px 16px', borderRadius: '8px' }}>
                                    <div className="note-k" style={{ fontSize: '0.8125rem', fontWeight: 600, letterSpacing: '0.04em', marginBottom: '4px' }}>{f.title}</div>
                                    <p style={{ fontSize: '0.8125rem', lineHeight: '1.5', margin: 0 }}>{f.desc}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Architecture & Tech Stack - Compact Minimal Cards */}
                {stack && (
                    <section id="architecture" className="detail-block" style={{ paddingBottom: 0 }}>
                        <h2 style={{ fontSize: '1.25rem', marginBottom: '12px' }}>Architecture &amp; Tech Stack</h2>
                        <div className="grid-3" style={{ gap: '12px' }}>
                            <div className="note-card" style={{ padding: '12px 16px', borderRadius: '8px' }}>
                                <div className="note-k" style={{ fontSize: '0.8125rem', fontWeight: 600, letterSpacing: '0.04em', marginBottom: '8px' }}>
                                    <Layers size={16} /> Frontend
                                </div>
                                <ul className="stack-list" style={{ marginTop: '4px', paddingLeft: '1rem', fontSize: '0.8125rem' }}>
                                    {stack.frontend.map((t) => (
                                        <li key={t} style={{ marginBottom: '3px' }}>{t}</li>
                                    ))}
                                </ul>
                            </div>
                            <div className="note-card" style={{ padding: '12px 16px', borderRadius: '8px' }}>
                                <div className="note-k" style={{ fontSize: '0.8125rem', fontWeight: 600, letterSpacing: '0.04em', marginBottom: '8px' }}>
                                    <Server size={16} /> Backend
                                </div>
                                <ul className="stack-list" style={{ marginTop: '4px', paddingLeft: '1rem', fontSize: '0.8125rem' }}>
                                    {stack.backend.map((t) => (
                                        <li key={t} style={{ marginBottom: '3px' }}>{t}</li>
                                    ))}
                                </ul>
                            </div>
                            <div className="note-card" style={{ padding: '12px 16px', borderRadius: '8px' }}>
                                <div className="note-k" style={{ fontSize: '0.8125rem', fontWeight: 600, letterSpacing: '0.04em', marginBottom: '8px' }}>
                                    <Cpu size={16} /> AI &amp; Infra
                                </div>
                                <ul className="stack-list" style={{ marginTop: '4px', paddingLeft: '1rem', fontSize: '0.8125rem' }}>
                                    {stack.ai.map((t) => (
                                        <li key={t} style={{ marginBottom: '3px' }}>{t}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </section>
                )}

                {/* Related Projects - Full-Card Clickable */}
                {related?.length > 0 && (
                    <section id="related" className="detail-block detail-block--last" style={{ paddingBottom: 0 }}>
                        <h2 style={{ fontSize: '1.25rem', marginBottom: '12px' }}>Related Projects</h2>
                        <div className="grid-2" style={{ gap: '12px' }}>
                            {related.map((r) => (
                                <Link
                                    key={r.slug}
                                    href={`/projects/${r.slug}`}
                                    className="related-card"
                                    style={{
                                        display: 'block',
                                        width: '100%',
                                        padding: '12px 16px',
                                        borderRadius: '8px',
                                        textDecoration: 'none',
                                        cursor: 'pointer',
                                    }}
                                >
                                    <span className="showcase-cat" style={{ fontSize: '0.75rem' }}>{r.category}</span>
                                    <h3 style={{ fontSize: '0.9375rem', fontWeight: 600, marginTop: '4px', marginBottom: '4px' }}>{r.title}</h3>
                                    <p style={{ fontSize: '0.8125rem', lineHeight: '1.5', margin: 0 }}>{r.description}</p>
                                </Link>
                            ))}
                        </div>
                    </section>
                )}

                {/* Minimal Prev / Next Buttons (Full Card Clickable) */}
                <div className="prevnext" style={{ marginTop: '16px', paddingTop: '20px', gap: '12px' }}>
                    {prev ? (
                        <Link
                            href={`/projects/${slugify(prev.title)}`}
                            style={{
                                display: 'block',
                                padding: '10px 14px',
                                borderRadius: '8px',
                                textDecoration: 'none',
                                cursor: 'pointer',
                            }}
                        >
                            <div className="pn-label" style={{ fontSize: '0.70rem', letterSpacing: '0.06em' }}>← Previous</div>
                            <div className="pn-title" style={{ fontSize: '0.85rem', fontWeight: 600, marginTop: '2px' }}>{prev.title}</div>
                        </Link>
                    ) : (
                        <span />
                    )}
                    {next ? (
                        <Link
                            href={`/projects/${slugify(next.title)}`}
                            className="next"
                            style={{
                                display: 'block',
                                padding: '10px 14px',
                                borderRadius: '8px',
                                textDecoration: 'none',
                                cursor: 'pointer',
                            }}
                        >
                            <div className="pn-label" style={{ fontSize: '0.70rem', letterSpacing: '0.06em' }}>Next →</div>
                            <div className="pn-title" style={{ fontSize: '0.85rem', fontWeight: 600, marginTop: '2px' }}>{next.title}</div>
                        </Link>
                    ) : (
                        <span />
                    )}
                </div>
            </div>
        </article>
    );
}
