'use client';

import { MapPin, Terminal, Code2, Activity, Cpu } from 'lucide-react';
import { site } from '../data/site';
import { getPortfolioStats } from '../utils/stats';

export default function HeroAside() {
    const { experienceYears } = getPortfolioStats();
    const yearsLabel = experienceYears >= 1 ? `${experienceYears}+ Years Engineering` : 'Full Stack AI';

    return (
        <aside className="minimal-hero-card" aria-label="Technical Profile Overview">
            <div className="minimal-hero-card__head">
                <span className="minimal-hero-card__status-dot" />
                <span className="minimal-hero-card__status-text">{site.availability.status} for work</span>
            </div>

            <div className="minimal-hero-card__body">
                <div className="minimal-hero-card__row">
                    <span className="minimal-hero-card__label">Role</span>
                    <span className="minimal-hero-card__val">{site.title}</span>
                </div>
                <div className="minimal-hero-card__row">
                    <span className="minimal-hero-card__label">Location</span>
                    <span className="minimal-hero-card__val"><MapPin size={13} /> {site.location}</span>
                </div>
                <div className="minimal-hero-card__row">
                    <span className="minimal-hero-card__label">Experience</span>
                    <span className="minimal-hero-card__val"><Cpu size={13} /> {yearsLabel}</span>
                </div>
                <div className="minimal-hero-card__row">
                    <span className="minimal-hero-card__label">Current Focus</span>
                    <span className="minimal-hero-card__val">OutCallerAI · Singularity Tech</span>
                </div>
            </div>

            <div className="minimal-hero-card__footer">
                <span className="minimal-hero-card__footer-title">Core Stack</span>
                <div className="minimal-hero-card__tags">
                    <span className="tag"><Terminal size={12} /> FastAPI</span>
                    <span className="tag"><Code2 size={12} /> Next.js 16</span>
                    <span className="tag"><Activity size={12} /> Voice AI</span>
                    <span className="tag">Python</span>
                    <span className="tag">TypeScript</span>
                </div>
            </div>
        </aside>
    );
}
