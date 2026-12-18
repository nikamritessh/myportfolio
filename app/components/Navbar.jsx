'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, Menu } from 'lucide-react';

const navLinks = [
    { path: '/projects', label: 'Work' },
    { path: '/experience', label: 'Experience' },
    { path: '/skills', label: 'Skills' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
];

function isActivePath(pathname, path) {
    return path === '/' ? false : pathname.startsWith(path);
}

export default function Navbar() {
    const pathname = usePathname();
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        setOpen(false);
    }, [pathname]);

    return (
        <>
            <header className={`minimal-nav ${scrolled ? 'is-scrolled' : ''}`}>
                <div className="container minimal-nav__inner">
                    <Link href="/" className="minimal-nav__brand">
                        <span className="minimal-nav__mark" aria-hidden="true">RN</span>
                        <span className="minimal-nav__brand-name">Ritesh Nikam</span>
                    </Link>

                    <nav className="minimal-nav__links" aria-label="Main Navigation">
                        {navLinks.map((link) => {
                            const active = isActivePath(pathname, link.path);
                            return (
                                <Link
                                    key={link.path}
                                    href={link.path}
                                    className={`minimal-nav__link ${active ? 'is-active' : ''}`}
                                >
                                    {link.label}
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="minimal-nav__actions">
                        <Link href="/resume" className="btn btn-secondary btn-sm nav-desktop-resume">
                            Resume <ArrowUpRight size={13} />
                        </Link>

                        <button
                            type="button"
                            className="minimal-nav__toggle"
                            onClick={() => setOpen((v) => !v)}
                            aria-label={open ? 'Close menu' : 'Open menu'}
                        >
                            {open ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>
                </div>
            </header>

            {/* Side Drawer Mobile Navigation */}
            <AnimatePresence>
                {open && (
                    <>
                        {/* Backdrop Overlay */}
                        <motion.div
                            className="mobile-backdrop"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setOpen(false)}
                            style={{
                                position: 'fixed',
                                inset: 0,
                                backgroundColor: 'rgba(0, 0, 0, 0.4)',
                                backdropFilter: 'blur(4px)',
                                zIndex: 290,
                            }}
                        />

                        {/* Slide-in Side Drawer */}
                        <motion.div
                            className="mobile-side-drawer"
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 26, stiffness: 240 }}
                            style={{
                                position: 'fixed',
                                top: 0,
                                right: 0,
                                bottom: 0,
                                width: '280px',
                                maxWidth: '85vw',
                                backgroundColor: 'var(--color-bg)',
                                borderLeft: '1px solid var(--color-border)',
                                zIndex: 300,
                                padding: '24px 20px',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-between',
                                boxShadow: 'var(--shadow-xl)',
                            }}
                        >
                            <div>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
                                    <span style={{ fontWeight: 600, fontSize: '0.9375rem', color: 'var(--text-primary)' }}>
                                        Ritesh Nikam
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => setOpen(false)}
                                        style={{ border: 'none', background: 'transparent', padding: '4px', cursor: 'pointer', color: 'var(--text-primary)' }}
                                        aria-label="Close menu"
                                    >
                                        <X size={20} />
                                    </button>
                                </div>

                                <nav style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                    {navLinks.map((link) => {
                                        const active = isActivePath(pathname, link.path);
                                        return (
                                            <Link
                                                key={link.path}
                                                href={link.path}
                                                style={{
                                                    fontSize: '1rem',
                                                    fontWeight: active ? 600 : 500,
                                                    color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                                                    textDecoration: 'none',
                                                    padding: '8px 0',
                                                    borderBottom: '1px solid var(--border-subtle)',
                                                }}
                                                onClick={() => setOpen(false)}
                                            >
                                                {link.label}
                                            </Link>
                                        );
                                    })}
                                </nav>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', paddingTop: '16px' }}>
                                <Link
                                    href="/resume"
                                    className="btn btn-secondary w-full"
                                    onClick={() => setOpen(false)}
                                    style={{ justifyContent: 'center' }}
                                >
                                    Resume <ArrowUpRight size={14} />
                                </Link>
                                <Link
                                    href="/contact"
                                    className="btn btn-primary w-full"
                                    onClick={() => setOpen(false)}
                                    style={{ justifyContent: 'center' }}
                                >
                                    Contact <ArrowUpRight size={14} />
                                </Link>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
