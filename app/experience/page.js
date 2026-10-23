import Reveal from '../components/Reveal';
import { experiences } from '../data';
import { calculateDuration, formatDuration } from '../utils/stats';

export const metadata = {
    title: 'Experience',
    description: 'Professional experience of Ritesh Nikam across AI products and full stack engineering roles.',
};

export default function ExperiencePage() {
    return (
        <section className="container experience-page page-top">
            <h1 className="display experience-page__title">Experience</h1>

            <div className="exp-list">
                {experiences.map((exp, i) => {
                    const duration = formatDuration(calculateDuration(exp.startDate, exp.endDate));
                    const isCurrent = !exp.endDate;
                    return (
                        <Reveal key={exp.company + i} delay={i * 0.04}>
                            <article className={`exp-item ${isCurrent ? 'is-current' : ''}`}>
                                <div className="exp-item__meta">
                                    <span className="exp-item__period">{exp.period}</span>
                                    <span className="exp-item__duration">{duration}</span>
                                </div>
                                <h2 className="exp-item__role">{exp.role}</h2>
                                <p className="exp-item__company">
                                    {exp.company}
                                    {exp.engagement ? ` · ${exp.engagement}` : ''}
                                </p>
                                <p className="exp-item__desc">{exp.description}</p>
                                <ul className="exp-item__points">
                                    {exp.details.map((d) => (
                                        <li key={d}>{d}</li>
                                    ))}
                                </ul>
                            </article>
                        </Reveal>
                    );
                })}
            </div>
        </section>
    );
}
