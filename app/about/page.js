import Link from 'next/link';
import Image from 'next/image';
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
import { site } from '../data/site';

export const metadata = {
    title: 'About',
    description:
        'Ritesh Nikam — Full Stack AI Engineer focused on LLMs, automation, system design, and shipping AI products.',
};

const capabilities = [
    { icon: <Brain size={28} strokeWidth={1.6} />, t: 'AI Engineering', d: 'Shipping AI features that solve concrete product problems.' },
    { icon: <Cpu size={28} strokeWidth={1.6} />, t: 'LLMs & RAG', d: 'Model integrations, retrieval pipelines, and agent workflows.' },
    { icon: <Boxes size={28} strokeWidth={1.6} />, t: 'Automation', d: 'Removing manual operational work with reliable automation.' },
    { icon: <Layers size={28} strokeWidth={1.6} />, t: 'System Design', d: 'Clear architectures with maintainable separation of concerns.' },
    { icon: <Server size={28} strokeWidth={1.6} />, t: 'Backend', d: 'FastAPI services, REST APIs, auth, and data modeling.' },
    { icon: <LineChart size={28} strokeWidth={1.6} />, t: 'Frontend', d: 'Accessible product interfaces with React and Next.js.' },
    { icon: <Database size={28} strokeWidth={1.6} />, t: 'Databases', d: 'PostgreSQL, Supabase, and ORM-driven data layers.' },
    { icon: <Cloud size={28} strokeWidth={1.6} />, t: 'Cloud & Product', d: 'Deployment and product thinking from idea to launch.' },
];

export default function AboutPage() {
    return (
        <>
            <section className="container page-top about-page">
                <div className="about-hero">
                    <Reveal>
                        <div className="about-photo">
                            <Image
                                src={site.photo}
                                alt={`Portrait of ${site.name}`}
                                fill
                                sizes="(max-width: 900px) 100vw, 360px"
                                priority
                                className="about-photo__img"
                            />
                        </div>
                    </Reveal>

                    <Reveal delay={0.05}>
                        <span className="eyebrow">About</span>
                        <h1 className="display">
                            I build AI products end to end.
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
                                maintainable, and genuinely useful.
                            </p>
                            <p>
                                I currently work as a Software Engineer at Singularity Technologies
                                on OutCallerAI, with selected contract and freelance engagements
                                alongside that full-time role.
                            </p>
                        </div>
                        <div className="hero-cta mt-section-sm">
                            <Link href={site.resumePage || '/resume'} className="btn btn-primary">
                                <FileText size={16} /> View resume
                            </Link>
                            <Link href="/contact" className="btn btn-secondary">
                                Hire me <ArrowRight className="arrow" size={16} />
                            </Link>
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="section about-capabilities">
                <div className="container">
                    <Reveal className="section-head section-head--plain">
                        <h2 className="h-section">Capabilities</h2>
                        <p className="section-head__description">
                            Comfortable across AI logic, backend services, and interface.
                        </p>
                    </Reveal>

                    <div className="capability-grid">
                        {capabilities.map((c, i) => (
                            <Reveal key={c.t} delay={i * 0.03}>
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
