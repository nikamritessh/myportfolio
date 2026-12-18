import Reveal from '../components/Reveal';
import SmartImage from '../components/SmartImage';
import { experiences } from '../data';
import { calculateDuration, formatDuration } from '../utils/stats';

export const metadata = {
    title: 'Experience',
    description: 'Professional experience of Ritesh Nikam across AI products and full stack engineering roles.',
};

export default function ExperiencePage() {
    return (
        <section className="container-narrow page-top">
            <Reveal className="clean-section-head">
                <div>
                    <h1 className="clean-section-title">Experience</h1>
                    <p className="clean-section-desc">Engineering roles, client contracts, and full-stack software development.</p>
                </div>
            </Reveal>

            <div className="clean-exp-list mt-6">
                {experiences.map((exp, i) => {
                    const duration = formatDuration(calculateDuration(exp.startDate, exp.endDate));
                    return (
                        <Reveal key={exp.company + i} delay={i * 0.04}>
                            <article className="clean-exp-row">
                                <div className="clean-exp-row__meta">
                                    <span className="clean-exp-row__period">{exp.period}</span>
                                    <div className="clean-exp-row__company-line">
                                        {exp.logo && (
                                            <a
                                                href={exp.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="clean-exp-row__company-logo"
                                                aria-label={`Visit ${exp.company}`}
                                            >
                                                <SmartImage src={exp.logo} alt={`${exp.company} logo`} monogram="E" fit="contain" />
                                            </a>
                                        )}
                                        {exp.url ? (
                                            <a className="clean-exp-row__co" href={exp.url} target="_blank" rel="noopener noreferrer">
                                                {exp.company}
                                            </a>
                                        ) : (
                                            <span className="clean-exp-row__co">{exp.company}</span>
                                        )}
                                    </div>
                                    <span className="text-muted text-xs mt-1">{duration}</span>
                                </div>
                                <div className="clean-exp-row__main">
                                    <h2 className="clean-exp-row__role">{exp.role}</h2>
                                    <p className="clean-exp-row__desc">{exp.description}</p>
                                    {exp.details?.length > 0 && (
                                        <ul className="mt-3 space-y-1 text-xs text-secondary list-disc list-inside">
                                            {exp.details.map((d) => (
                                                <li key={d}>{d}</li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            </article>
                        </Reveal>
                    );
                })}
            </div>
        </section>
    );
}
