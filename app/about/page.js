import Link from 'next/link';
import {
    ArrowRight,
    Cpu,
    Server,
    Layers,
    Database,
    Cloud,
    Boxes,
    Brain,
    LineChart,
    FileText,
} from 'lucide-react';
import Reveal from '../components/Reveal';
import SmartImage from '../components/SmartImage';
import { site } from '../data/site';

export const metadata = {
    title: 'About',
    description:
        'Ritesh Nikam — Full Stack AI Engineer focused on LLMs, automation, system design, and shipping AI products.',
};

const capabilities = [
    { icon: <Brain size={22} strokeWidth={1.6} />, t: 'AI Engineering', d: 'Shipping AI features that solve concrete product problems.' },
    { icon: <Cpu size={22} strokeWidth={1.6} />, t: 'LLMs & RAG', d: 'Model integrations, retrieval pipelines, and agent workflows.' },
    { icon: <Boxes size={22} strokeWidth={1.6} />, t: 'Automation', d: 'Removing manual operational work with reliable automation.' },
    { icon: <Layers size={22} strokeWidth={1.6} />, t: 'System Design', d: 'Clear architectures with maintainable separation of concerns.' },
    { icon: <Server size={22} strokeWidth={1.6} />, t: 'Backend Services', d: 'FastAPI services, REST APIs, auth, and data modeling.' },
    { icon: <LineChart size={22} strokeWidth={1.6} />, t: 'Frontend Interfaces', d: 'Accessible product interfaces with React and Next.js.' },
    { icon: <Database size={22} strokeWidth={1.6} />, t: 'Databases & ORMs', d: 'PostgreSQL, Supabase, Prisma, and SQLAlchemy data layers.' },
    { icon: <Cloud size={22} strokeWidth={1.6} />, t: 'Cloud & Product', d: 'Deployment and product thinking from idea to production.' },
];

export default function AboutPage() {
    return (
        <>
            <section className="container-narrow page-top about-page">
                <Reveal>
                    <span className="eyebrow">About Me</span>
                    <h1 className="display">
                        Building intelligent software end to end.
                    </h1>
                    <div className="prose mt-section-sm">
                        <p>
                            I&apos;m Ritesh Nikam, a Full Stack AI Engineer based in Mumbai.
                            I design and ship production systems — LLM platforms, voice AI,
                            and automation tools that take real operational work off people&apos;s plates.
                        </p>
                        <p>
                            My work sits at the intersection of AI engineering, backend systems,
                            and product interfaces. I care about software that is reliable,
                            maintainable, fast, and genuinely useful.
                        </p>
                        <p>
                            I currently work as a Software Engineer at Singularity Technologies
                            engineering OutCallerAI, with selected contract and freelance engagements
                            alongside that full-time role.
                        </p>
                    </div>
                    <a
                        href="https://elvarotechnologies.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="about-company-card"
                    >
                        <span className="about-company-card__logo">
                            <SmartImage src="/brand/elvaro-logo.avif" alt="Elvaro Technologies logo" monogram="E" fit="contain" />
                        </span>
                        <span className="about-company-card__copy">
                            <span className="eyebrow eyebrow--muted">Founder</span>
                            <strong>Elvaro Technologies</strong>
                            <span>Building practical software products, AI solutions, and automation for real businesses.</span>
                        </span>
                        <ArrowRight className="about-company-card__arrow" size={18} />
                    </a>
                    <div className="hero-cta mt-section-sm">
                        <Link href={site.resumePage || '/resume'} className="btn btn-primary">
                            <FileText size={16} /> View Resume
                        </Link>
                        <Link href="/contact" className="btn btn-secondary">
                            Get in Touch <ArrowRight className="arrow" size={16} />
                        </Link>
                    </div>
                </Reveal>
            </section>

            <section className="section about-capabilities">
                <div className="container-narrow">
                    <Reveal className="section-head section-head--plain">
                        <h2 className="h-section">Capabilities</h2>
                        <p className="section-head__description">
                            Core engineering competencies across models, backend services, and interface design.
                        </p>
                    </Reveal>

                    <div className="capability-grid">
                        {capabilities.map((c, i) => (
                            <Reveal key={c.t} delay={i * 0.02}>
                                <div className="capability">
                                    <span className="capability__icon" aria-hidden="true">{c.icon}</span>
                                    <div>
                                        <div className="cap-t">{c.t}</div>
                                        <div className="cap-d">{c.d}</div>
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
