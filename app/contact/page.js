'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
    Mail,
    Github,
    Linkedin,
    FileText,
    ArrowUpRight,
    Check,
    LoaderCircle,
} from 'lucide-react';
import Link from 'next/link';
import Reveal from '../components/Reveal';
import { Select } from '../components/ui';
import { site, gmailComposeUrl } from '../data/site';
import {
    BUDGET_VALUES,
    PROJECT_TYPE_VALUES,
} from '../utils/contactValidation';

const PROJECT_TYPES = PROJECT_TYPE_VALUES.map((value) => ({ value, label: value }));

const BUDGET_OPTIONS = BUDGET_VALUES.map((value) => ({
    value,
    label: value || 'Select budget range',
}));

const INITIAL_FORM = {
    name: '',
    email: '',
    projectType: 'AI Product / Agent',
    budget: '',
    message: '',
    company_url: '',
};

export default function ContactPage() {
    const [form, setForm] = useState(INITIAL_FORM);
    const [status, setStatus] = useState('idle'); // idle | loading | success | local | error
    const [feedback, setFeedback] = useState('');
    const startedAtRef = useRef(Date.now());
    const inFlightRef = useRef(false);

    useEffect(() => {
        startedAtRef.current = Date.now();
    }, []);

    const setField = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));
    const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

    const busy = status === 'loading';
    const locked = busy || status === 'success';

    const onSubmit = async (e) => {
        e.preventDefault();
        if (inFlightRef.current || locked) return;

        inFlightRef.current = true;
        setStatus('loading');
        setFeedback('');

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: form.name,
                    email: form.email,
                    projectType: form.projectType,
                    budget: form.budget,
                    message: form.message,
                    company_url: form.company_url,
                    startedAt: startedAtRef.current,
                }),
            });

            let data = null;
            try {
                data = await res.json();
            } catch {
                data = null;
            }

            if (!res.ok || !data?.ok) {
                setStatus('error');
                setFeedback(data?.error || 'Unable to send your message. Please try again.');
                return;
            }

            if (data.delivered === true) {
                setStatus('success');
                setFeedback('Message sent. I typically reply within 24 hours.');
                setForm(INITIAL_FORM);
                startedAtRef.current = Date.now();
                return;
            }

            // Local / simulated path — never claim production delivery.
            setStatus('local');
            setFeedback(
                data.error ||
                    'Message validated locally. Email delivery is only confirmed after production deployment.',
            );
        } catch {
            setStatus('error');
            setFeedback('Unable to send your message. Please try again.');
        } finally {
            inFlightRef.current = false;
        }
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
                            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--color-success)', display: 'inline-block' }} />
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
                <form className="form" onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }} noValidate>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 600, letterSpacing: '-0.02em', marginBottom: '4px' }}>
                        Send a Direct Message
                    </h2>

                    {/* Honeypot — hidden from users */}
                    <div
                        aria-hidden="true"
                        style={{
                            position: 'absolute',
                            left: '-10000px',
                            top: 'auto',
                            width: '1px',
                            height: '1px',
                            overflow: 'hidden',
                        }}
                    >
                        <label htmlFor="company_url">Company website</label>
                        <input
                            id="company_url"
                            name="company_url"
                            type="text"
                            tabIndex={-1}
                            autoComplete="off"
                            value={form.company_url}
                            onChange={update('company_url')}
                        />
                    </div>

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
                                maxLength={100}
                                disabled={locked}
                                autoComplete="name"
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
                                maxLength={254}
                                disabled={locked}
                                autoComplete="email"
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
                                disabled={locked}
                            />
                        </div>
                        <div className="field">
                            <label htmlFor="budget" style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>Budget Range</label>
                            <Select
                                id="budget"
                                value={form.budget}
                                onChange={setField('budget')}
                                options={BUDGET_OPTIONS}
                                disabled={locked}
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
                            maxLength={5000}
                            disabled={locked}
                        />
                    </div>

                    {feedback ? (
                        <div
                            role={status === 'error' ? 'alert' : 'status'}
                            style={{
                                padding: '12px 14px',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid var(--border-subtle)',
                                background:
                                    status === 'success'
                                        ? 'var(--color-success-soft)'
                                        : status === 'error'
                                          ? 'rgba(220, 38, 38, 0.08)'
                                          : 'var(--color-bg-elevated)',
                                color:
                                    status === 'success'
                                        ? 'var(--color-success)'
                                        : status === 'error'
                                          ? '#b91c1c'
                                          : 'var(--text-secondary)',
                                fontSize: '0.875rem',
                                lineHeight: 1.5,
                                display: 'flex',
                                alignItems: 'flex-start',
                                gap: '8px',
                            }}
                        >
                            {status === 'success' ? <Check size={16} style={{ marginTop: 2, flexShrink: 0 }} /> : null}
                            <span>{feedback}</span>
                        </div>
                    ) : null}

                    <div style={{ marginTop: '8px' }}>
                        <button
                            type="submit"
                            className="btn btn-primary btn-lg"
                            style={{ width: 'auto' }}
                            disabled={locked}
                            aria-busy={busy}
                        >
                            {busy ? (
                                <>
                                    <LoaderCircle size={16} className="spin" /> Sending…
                                </>
                            ) : status === 'success' ? (
                                <>
                                    Sent <Check size={16} />
                                </>
                            ) : (
                                <>
                                    Send Message <ArrowUpRight size={16} />
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </Reveal>
        </article>
    );
}
