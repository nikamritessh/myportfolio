import Reveal from '../components/Reveal';
import TechTabs from '../components/TechTabs';

export const metadata = {
    title: 'Skills',
    description: 'Technical skills and stack of Ritesh Nikam across frontend, backend, AI, databases, and cloud.',
};

const levels = [
    { level: 'Expert', className: 'level-Expert', desc: 'Daily tools used to ship production systems.' },
    { level: 'Advanced', className: 'level-Advanced', desc: 'Comfortable building and debugging complex features.' },
    { level: 'Intermediate', className: 'level-Intermediate', desc: 'Working knowledge applied on real projects.' },
];

export default function SkillsPage() {
    return (
        <section className="container page-top">
            <Reveal className="section-head section-head--plain">
                <span className="eyebrow">Skills</span>
                <h1 className="display">Technologies</h1>
                <p className="section-head__description">
                    A production stack spanning interface, APIs, models, and infrastructure.
                    Levels reflect hands-on use — not inflated labels.
                </p>
            </Reveal>

            <Reveal>
                <TechTabs />
            </Reveal>

            <Reveal>
                <div className="level-legend section-after-head">
                    {levels.map((l) => (
                        <div key={l.level} className="level-legend__item">
                            <div className="level-legend__head">
                                <span className={`level-dot ${l.className}`} />
                                <h3>{l.level}</h3>
                            </div>
                            <p>{l.desc}</p>
                        </div>
                    ))}
                </div>
            </Reveal>
        </section>
    );
}
