'use client';

import React, { useState } from 'react';
import {
    Mail,
    Github,
    Linkedin,
    FileText,
    ArrowUpRight,
    Check,
} from 'lucide-react';
import Link from 'next/link';
import Reveal from '../components/Reveal';
import { Select } from '../components/ui';
import { site, gmailComposeUrl } from '../data/site';

const PROJECT_TYPES = [
    { value: 'AI Product / Agent', label: 'AI Product / Agent' },
    { value: 'Full Stack Web App', label: 'Full Stack Web App' },
    { value: 'API & Automation', label: 'API & Automation' },
    { value: 'Full-time Engineering Role', label: 'Full-time Engineering Role' },
    { value: 'Other', label: 'Other' },
];

const BUDGET_OPTIONS = [
    { value: '', label: 'Select budget range' },
    { value: 'Under $1k', label: 'Under $1k' },
    { value: '$1k – $5k', label: '$1k – $5k' },
    { value: '$5k – $15k', label: '$5k – $15k' },
    { value: '$15k+', label: '$15k+' },
    { value: 'Full-time Salary', label: 'Full-time Salary' },
];

export default function ContactPage() {
    const [form, setForm] = useState({
        name: '',
        email: '',
        projectType: 'AI Product / Agent',
        budget: '',
        message: '',
    });

    const setField = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));
    const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

    const onSubmit = (e) => {
        e.preventDefault();
        const subject = `Inquiry from ${form.name || 'website'}`;
        const body =
            `Name: ${form.name}\nEmail: ${form.email}\nProject Type: ${form.projectType}\nBudget: ${form.budget}\n\nMessage:\n${form.message}`;
        window.open(gmailComposeUrl({ subject, body }), '_blank', 'noopener,noreferrer');
    };

    return (
        <article className="container-narrow page-top" style={{ paddingBottom: '64px' }}>
            {/* Header */}
            <Reveal className="project-detail-head">
                <span className="showcase-cat">Contact</span>
                <h1 className="display" style={{ marginTop: '8px', marginBottom: '8px', fontSize: 'clamp(1.75rem, 3.2vw, 2.35rem)' }}>
                    Let&apos;s build something exceptional.
                </h1>
                <p style={{ fontSize: '0.9375rem', lineHeight: '1.65', color: 'var(--text-secondary)', maxWidth: '600px', marginBottom: '20px' }}>
                    Available for full-stack engineering roles, voice AI systems, and client consulting.
                    I typically respond within 24 hours.
                </p>

                {/* Direct Action Badges */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '24px' }}>
                    <a
                        href={gmailComposeUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary btn-sm"
                    >
                        <Mail size={15} /> {site.email}
                    </a>
                    <a
                        href={site.github.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary btn-sm"
                    >
                        <Github size={15} /> GitHub
                    </a>
                    <a
                        href={site.linkedin.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary btn-sm"
                    >
                        <Linkedin size={15} /> LinkedIn
                    </a>
                    <Link href="/resume" className="btn btn-ghost btn-sm">
                        <FileText size={15} /> Resume <ArrowUpRight size={14} />
                    </Link>
                </div>
            </Reveal>

            {/* Quick Availability Specs Bar (Native meta-grid) */}
            <Reveal delay={0.03}>
                <div className="meta-grid" style={{ marginTop: '28px', marginBottom: '36px', padding: '14px 18px' }}>
                    <div className="meta-item">
                        <div className="meta-k">Status</div>
                        <div className="meta-v" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10B981', display: 'inline-block' }} />
                            {site.availability.status}
                        </div>
                    </div>
                    <div className="meta-item">
                        <div className="meta-k">Location</div>
                        <div className="meta-v">{site.location}</div>
                    </div>
                    <div className="meta-item">
                        <div className="meta-k">Timezone</div>
                        <div className="meta-v">{site.timezone}</div>
                    </div>
                    <div className="meta-item">
                        <div className="meta-k">Response</div>
                        <div className="meta-v">{site.availability.responseTime}</div>
                    </div>
                </div>
            </Reveal>

            {/* Contact Form */}
            <Reveal delay={0.05}>
                <form className="form" onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 600, letterSpacing: '-0.02em', marginBottom: '4px' }}>
                        Send a Direct Message
                    </h2>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
                        <div className="field">
                            <label htmlFor="name" style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>Your Name</label>
                            <input
                                id="name"
                                className="input"
                                placeholder="Jane Doe"
                                value={form.name}
                                onChange={update('name')}
                                required
                            />
                        </div>
                        <div className="field">
                            <label htmlFor="email" style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>Your Email</label>
                            <input
                                id="email"
                                type="email"
                                className="input"
                                placeholder="jane@company.com"
                                value={form.email}
                                onChange={update('email')}
                                required
                            />
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
                        <div className="field">
                            <label htmlFor="projectType" style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>Inquiry Type</label>
                            <Select
                                id="projectType"
                                value={form.projectType}
                                onChange={setField('projectType')}
                                options={PROJECT_TYPES}
                            />
                        </div>
                        <div className="field">
                            <label htmlFor="budget" style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>Budget Range</label>
                            <Select
                                id="budget"
                                value={form.budget}
                                onChange={setField('budget')}
                                options={BUDGET_OPTIONS}
                            />
                        </div>
                    </div>

                    <div className="field">
                        <label htmlFor="message" style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>Message</label>
                        <textarea
                            id="message"
                            className="textarea"
                            rows={5}
                            placeholder="Tell me about your product requirements, scope, or timeline..."
                            value={form.message}
                            onChange={update('message')}
                            required
                        />
                    </div>

                    <div style={{ marginTop: '8px' }}>
                        <button type="submit" className="btn btn-primary btn-lg" style={{ width: 'auto' }}>
                            Send Message <ArrowUpRight size={16} />
                        </button>
                    </div>
                </form>
            </Reveal>
        </article>
    );
}
