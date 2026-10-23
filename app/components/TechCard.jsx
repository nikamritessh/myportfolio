'use client';

import React, { useState } from 'react';
import { getTechIcon } from '../utils/techIcon';

export default function TechCard({ tech }) {
    const [failed, setFailed] = useState(false);
    const icon = getTechIcon(tech.icon);

    return (
        <div
            className="tech-card"
            title={`${tech.name} · ${tech.level}${tech.years ? ` · ${tech.years} yrs` : ''}`}
        >
            <span className="tech-logo" aria-hidden="true">
                {icon && !failed ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                        src={icon}
                        alt=""
                        loading="lazy"
                        width={32}
                        height={32}
                        className="tech-logo__img"
                        onError={() => setFailed(true)}
                    />
                ) : (
                    <span className="tech-logo__fallback">{tech.name.charAt(0)}</span>
                )}
            </span>
            <span className="tech-info">
                <span className="tech-name">{tech.name}</span>
                <span className="tech-meta">
                    <span className={`level-dot level-${tech.level}`} />
                    {tech.level}
                    {tech.years ? ` · ${tech.years} yrs` : ''}
                </span>
            </span>
        </div>
    );
}
