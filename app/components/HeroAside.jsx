import Image from 'next/image';
import { site } from '../data/site';

export default function HeroAside() {
    return (
        <aside className="hero-aside" aria-label="Portrait">
            <div className="hero-portrait">
                <Image
                    src={site.photo}
                    alt={`Portrait of ${site.name}`}
                    fill
                    sizes="(max-width: 900px) 100vw, 520px"
                    priority
                    className="hero-portrait__img"
                />
            </div>
        </aside>
    );
}
