'use client';

import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
    FileText,
    Home,
    FolderKanban,
    Briefcase,
    Layers,
    User,
    Mail,
} from 'lucide-react';

const dockSpring = { type: 'spring', stiffness: 420, damping: 34, mass: 0.65 };

const desktopNavItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/projects', label: 'Projects', icon: FolderKanban },
    { path: '/experience', label: 'Experience', icon: Briefcase },
    { path: '/skills', label: 'Skills', icon: Layers },
    { path: '/about', label: 'About', icon: User },
    { path: '/contact', label: 'Contact', icon: Mail },
];

const mobileDockItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/projects', label: 'Projects', icon: FolderKanban },
    { path: '/experience', label: 'Experience', icon: Briefcase },
    { path: '/skills', label: 'Skills', icon: Layers },
    { path: '/about', label: 'About', icon: User },
    { path: '/contact', label: 'Contact', icon: Mail },
];

function useIsMobile() {
    return useSyncExternalStore(
        (onStoreChange) => {
            const mq = window.matchMedia('(max-width: 900px)');
            mq.addEventListener('change', onStoreChange);
            return () => mq.removeEventListener('change', onStoreChange);
        },
        () => window.matchMedia('(max-width: 900px)').matches,
        () => false,
    );
}

function isActivePath(pathname, path) {
    return path === '/' ? pathname === '/' : pathname.startsWith(path);
}

function LiquidDock({ items, pathname, reduceMotion, iconSize = 15 }) {
    const activePath =
        items.find((item) => isActivePath(pathname, item.path))?.path ?? null;

    return (
        <nav className="liquid-dock" aria-label="Primary">
            <div className="liquid-dock__surface">
                {items.map((item) => {
                    const Icon = item.icon;
                    const active = activePath === item.path;
                    return (
                        <Link
                            key={item.path}
                            href={item.path}
                            className={`liquid-dock__item ${active ? 'active' : ''}`}
                            aria-current={active ? 'page' : undefined}
                        >
                            {active && (
                                <motion.span
                                    className="liquid-dock__capsule"
                                    layoutId={reduceMotion ? undefined : 'liquid-dock-capsule'}
                                    transition={reduceMotion ? { duration: 0 } : dockSpring}
                                    aria-hidden="true"
                                />
                            )}
                            <span className="liquid-dock__icon" aria-hidden="true">
                                <Icon
                                    size={iconSize}
                                    strokeWidth={active ? 2.1 : 1.7}
                                    fill={active && item.path === '/' ? '#7D0C0C' : 'none'}
                                />
                            </span>
                            <span className="liquid-dock__label">{item.label}</span>
                            {active && (
                                <span className="liquid-dock__dot" aria-hidden="true" />
                            )}
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
}

const Navbar = () => {
    const pathname = usePathname();
    const reduceMotion = useReducedMotion();
    const isMobile = useIsMobile();
    const [scrolled, setScrolled] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [open, setOpen] = useState(false);
    const lastScrollY = useRef(0);

    useEffect(() => {
        const onScroll = () => {
            const y = window.scrollY;
            setScrolled(y > 30);

            if (open) {
                setHidden(false);
                lastScrollY.current = y;
                return;
            }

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
    }, [open]);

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

    return (
        <>
            <header
                className={`site-header ${scrolled ? 'scrolled' : ''} ${hidden && !open ? 'nav-hidden' : ''} ${open ? 'menu-open' : ''}`}
            >
                <div className="site-header__shell">
                    <Link href="/" className="nav-logo" aria-label="Home">
                        <span className="nav-logo-text">Ritesh Nikam</span>
                    </Link>

                    {!isMobile && (
                        <LiquidDock
                            items={desktopNavItems}
                            pathname={pathname}
                            reduceMotion={reduceMotion}
                            iconSize={15}
                        />
                    )}

                    <div className="nav-actions">
                        <Link
                            href="/resume"
                            className={`btn btn-primary btn-sm nav-resume ${isActivePath(pathname, '/resume') ? 'is-active' : ''}`}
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
                            <span className="nav-menu-btn__bars" aria-hidden="true">
                                <span />
                                <span />
                            </span>
                        </button>
                    </div>
                </div>
            </header>

            {isMobile && (
                <LiquidDock
                    items={mobileDockItems}
                    pathname={pathname}
                    reduceMotion={reduceMotion}
                    iconSize={15}
                />
            )}

            <AnimatePresence>
                {open && (
                    <div className="mobile-nav-overlay is-open">
                        <motion.button
                            type="button"
                            className="mobile-nav-backdrop"
                            onClick={closeMenu}
                            aria-label="Close menu"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                        />
                        <motion.div
                            id="mobile-nav"
                            className="mobile-nav-sheet"
                            role="dialog"
                            aria-modal="true"
                            aria-label="More navigation"
                            drag="y"
                            dragConstraints={{ top: 0, bottom: 250 }}
                            dragElastic={0.15}
                            onDragEnd={(event, info) => {
                                if (info.offset.y > 60 || info.velocity.y > 150) {
                                    closeMenu();
                                }
                            }}
                            initial={{ y: 60, opacity: 0, x: '-50%' }}
                            animate={{ y: 0, opacity: 1, x: '-50%' }}
                            exit={{ y: 60, opacity: 0, x: '-50%' }}
                            transition={{ type: 'spring', damping: 28, stiffness: 340 }}
                        >
                            <div className="mobile-nav-sheet__handle" aria-hidden="true" />
                            <p className="mobile-nav-sheet__label">More</p>
                            <nav className="mobile-nav-links" aria-label="Extra">
                                <Link
                                    href="/resume"
                                    className={isActivePath(pathname, '/resume') ? 'active' : ''}
                                    onClick={closeMenu}
                                >
                                    Resume
                                </Link>
                                <Link
                                    href="/case-studies"
                                    className={isActivePath(pathname, '/case-studies') ? 'active' : ''}
                                    onClick={closeMenu}
                                >
                                    Case studies
                                </Link>
                            </nav>
                            <Link
                                href="/resume"
                                className="mobile-nav-resume"
                                onClick={closeMenu}
                            >
                                <FileText size={18} /> Download Resume
                            </Link>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
