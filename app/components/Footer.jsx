import { site, gmailComposeUrl } from '../data/site';

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container footer-bar">
                <p className="footer-id">
                    © {year} {site.name}
                </p>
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
                </nav>
            </div>
        </footer>
    );
}
