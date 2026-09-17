'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, FileText } from 'lucide-react';

const navItems = [
    { path: '/projects', label: 'Projects' },
    { path: '/experience', label: 'Experience' },
    { path: '/skills', label: 'Skills' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Hire Me' },
];

const Navbar = () => {
    const pathname = usePathname();
    const [scrolled, setScrolled] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [open, setOpen] = useState(false);
    const lastScrollY = useRef(0);

    useEffect(() => {
        const onScroll = () => {
            const y = window.scrollY;

            setScrolled(y > 64);

            if (y <= 24) {
                setHidden(false);
            } else if (y > lastScrollY.current + 8) {
                setHidden(true);
            } else if (y < lastScrollY.current - 8) {
                setHidden(false);
            }

            lastScrollY.current = y;
        };

        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        setOpen(false);
    }, [pathname]);

    useEffect(() => {
        document.body.classList.toggle('scroll-lock', open);
        return () => document.body.classList.remove('scroll-lock');
    }, [open]);

    useEffect(() => {
        if (!open) return;
        const onKeyDown = (event) => {
            if (event.key === 'Escape') setOpen(false);
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [open]);

    const closeMenu = () => setOpen(false);

    const isActive = (path) =>
        path === '/' ? pathname === '/' : pathname.startsWith(path);

    return (
        <>
        <header className={`nav-wrap ${scrolled ? 'scrolled' : ''} ${hidden && !open ? 'nav-hidden' : ''} ${open ? 'menu-open' : ''}`}>
            <nav className="nav" aria-label="Primary">
                <Link href="/" className="nav-logo" aria-label="Home">
                    <span className="nav-logo-text">Ritesh Nikam</span>
                </Link>

                <div className="nav-links" role="navigation">
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            href={item.path}
                            className={`nav-link ${isActive(item.path) ? 'active' : ''}`}
                        >
                            {item.label}
                        </Link>
                    ))}
                </div>

                <div className="nav-actions">
                    <Link
                        href="/resume"
                        className={`btn btn-primary btn-sm nav-resume ${isActive('/resume') ? 'is-active' : ''}`}
                    >
                        <FileText size={15} /> Resume
                    </Link>
                    <button
                        type="button"
                        className={`nav-menu-btn ${open ? 'is-open' : ''}`}
                        onClick={() => setOpen((v) => !v)}
                        aria-label={open ? 'Close menu' : 'Open menu'}
                        aria-expanded={open}
                        aria-controls="mobile-nav"
                    >
                        {open ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </nav>
        </header>

        {open && (
            <div className="mobile-nav-overlay">
                <button
                    type="button"
                    className="mobile-nav-backdrop"
                    onClick={closeMenu}
                    aria-label="Close menu"
                />
                <div
                    id="mobile-nav"
                    className="mobile-nav-panel"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Mobile navigation"
                >
                    <div className="mobile-nav-header">
                        <span>Menu</span>
                    </div>
                    <nav className="mobile-nav-links" aria-label="Mobile">
                        {navItems.map((item) => (
                            <Link
                                key={item.path}
                                href={item.path}
                                className={isActive(item.path) ? 'active' : ''}
                                onClick={closeMenu}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>
                    <div className="mobile-nav-foot">
                        <Link href="/resume" onClick={closeMenu}>
                            <FileText size={14} /> Resume
                        </Link>
                    </div>
                </div>
            </div>
        )}
        </>
    );
};

export default Navbar;
