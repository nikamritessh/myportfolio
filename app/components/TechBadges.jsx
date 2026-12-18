'use client';

import { useState } from 'react';
import { getTechIcon } from '../utils/techIcon';

/** Map project tag labels → techIconMap slugs used on Skills. */
const TAG_SLUGS = {
  Python: 'python',
  OpenAI: 'openai',
  Gemini: 'gemini',
  FastAPI: 'fastapi',
  TypeScript: 'typescript',
  React: 'react',
  'Next.js': 'nextjs',
  Prisma: 'prisma',
  RAG: 'langchain',
  Electron: 'electron',
  Tailwind: 'tailwindcss',
  'Tailwind CSS': 'tailwindcss',
  JavaScript: 'javascript',
  Node: 'nodejs',
  'Node.js': 'nodejs',
  Docker: 'docker',
  PostgreSQL: 'postgresql',
  Git: 'git',
  GitHub: 'github',
  Vercel: 'vercel',
  Framer: 'framermotion',
  'Framer Motion': 'framermotion',
  Figma: 'figma',
  TensorFlow: 'tensorflow',
  Java: 'java',
  PHP: 'php',
  MySQL: 'mysql',
  Supabase: 'supabase',
  MQTT: 'mqtt',
  Flutter: 'flutter',
};

function BadgeIcon({ tag }) {
  const [failed, setFailed] = useState(false);
  const slug = TAG_SLUGS[tag] || tag.toLowerCase().replace(/[^a-z0-9]+/g, '');
  const icon = getTechIcon(slug);

  if (icon && !failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={icon}
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={28}
        height={28}
        className="tech-badge__img tech-badge__img--monochrome"
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <span className="tech-badge__fallback" aria-hidden="true">
      {tag.charAt(0)}
    </span>
  );
}

export default function TechBadges({ tags = [], limit = 7 }) {
  const items = tags.slice(0, limit);
  if (!items.length) return null;

  return (
    <ul className="tech-badges" aria-label="Tech stack">
      {items.map((tag) => (
        <li key={tag} className="tech-badge" title={tag}>
          <BadgeIcon tag={tag} />
          <span className="sr-only">{tag}</span>
        </li>
      ))}
    </ul>
  );
}
