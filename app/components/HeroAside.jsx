import Image from 'next/image';
import { ChartNoAxesColumn, MapPin } from 'lucide-react';
import { site } from '../data/site';
import { getPortfolioStats } from '../utils/stats';

export default function HeroAside() {
    const { experienceYears } = getPortfolioStats();
    // Career span from earliest role — only show when at least one full year.
    const yearsLabel =
        experienceYears >= 1 ? `${experienceYears}+ Years of Experience` : null;

    return (
        <aside className="hero-aside" aria-label="Portrait">
            <div className="hero-aside__ring" aria-hidden="true" />
            <div className="hero-portrait">
                <Image
                    src={site.photo}
                    alt={`Portrait of ${site.name}`}
                    fill
                    sizes="(max-width: 900px) 92vw, 420px"
                    priority
                    className="hero-portrait__img"
                />
                {yearsLabel && (
                    <div className="hero-glass hero-glass--top">
                        <span className="hero-glass__icon" aria-hidden="true">
                            <ChartNoAxesColumn size={16} strokeWidth={2} />
                        </span>
                        <span>{yearsLabel}</span>
                    </div>
                )}
                <div className="hero-glass hero-glass--bottom">
                    <MapPin size={14} strokeWidth={2} aria-hidden="true" />
                    <span>Based in {site.location}</span>
                </div>
            </div>
        </aside>
    );
}
