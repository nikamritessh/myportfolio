import Link from 'next/link';
import { site, gmailComposeUrl } from '../data/site';

const footerLinks = [
    { href: '/projects', label: 'Projects' },
    { href: '/experience', label: 'Experience' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
];

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container footer-bar">
                <div className="footer-brand">
                    <p className="footer-id">
                        © {year} {site.name}
                    </p>
                    <p className="footer-meta">{site.title} · {site.location}</p>
                </div>

                <nav className="footer-nav" aria-label="Footer">
                    {footerLinks.map((link) => (
                        <Link key={link.href} href={link.href}>
                            {link.label}
                        </Link>
                    ))}
                </nav>

                <nav className="footer-social" aria-label="Social">
                    <a href={site.github.url} target="_blank" rel="noopener noreferrer">
                        GitHub
                    </a>
                    <a href={site.linkedin.url} target="_blank" rel="noopener noreferrer">
                        LinkedIn
                    </a>
                    <a href={gmailComposeUrl()} target="_blank" rel="noopener noreferrer">
                        Email
                    </a>
                    <Link href={site.resumePage || '/resume'}>Resume</Link>
                </nav>
            </div>
        </footer>
    );
}
