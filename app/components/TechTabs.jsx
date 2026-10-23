'use client';

import React, { useId, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { techCategories } from '../data';
import TechCard from './TechCard';

export default function TechTabs() {
    const [active, setActive] = useState(techCategories[0].id);
    const category = techCategories.find((c) => c.id === active);
    const reduceMotion = useReducedMotion();
    const baseId = useId();

    const onKeyDown = (event, index) => {
        if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        let next = index;
        if (event.key === 'ArrowRight') next = (index + 1) % techCategories.length;
        if (event.key === 'ArrowLeft') next = (index - 1 + techCategories.length) % techCategories.length;
        if (event.key === 'Home') next = 0;
        if (event.key === 'End') next = techCategories.length - 1;
        setActive(techCategories[next].id);
        document.getElementById(`${baseId}-tab-${techCategories[next].id}`)?.focus();
    };

    return (
        <div className="tech-tabs">
            <div className="tabs" role="tablist" aria-label="Technology categories">
                {techCategories.map((cat, index) => {
                    const selected = active === cat.id;
                    return (
                        <button
                            key={cat.id}
                            id={`${baseId}-tab-${cat.id}`}
                            role="tab"
                            type="button"
                            aria-selected={selected}
                            aria-controls={`${baseId}-panel-${cat.id}`}
                            tabIndex={selected ? 0 : -1}
                            className={`tab ${selected ? 'active' : ''}`}
                            onClick={() => setActive(cat.id)}
                            onKeyDown={(event) => onKeyDown(event, index)}
                        >
                            {selected && !reduceMotion && (
                                <motion.span
                                    layoutId="tab-pill"
                                    className="tab-pill"
                                    transition={{ type: 'spring', bounce: 0.18, duration: 0.45 }}
                                />
                            )}
                            {selected && reduceMotion && <span className="tab-pill" />}
                            {cat.label}
                        </button>
                    );
                })}
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={active}
                    id={`${baseId}-panel-${active}`}
                    role="tabpanel"
                    aria-labelledby={`${baseId}-tab-${active}`}
                    className="tech-grid tech-grid--tabs"
                    initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: reduceMotion ? 0 : 0.22, ease: [0.16, 1, 0.3, 1] }}
                >
                    {category.items.map((tech) => (
                        <TechCard key={tech.name} tech={tech} />
                    ))}
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
