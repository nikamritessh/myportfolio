'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LayoutGrid, List, Github, ArrowUpRight } from 'lucide-react';
import SmartImage from './SmartImage';
import TechBadges from './TechBadges';

function isExternalLink(url) {
  return Boolean(url && !String(url).includes('example.com'));
}

export default function ProjectsGallery({ projects }) {
  const router = useRouter();
  const [view, setView] = useState('list');
  const [hovered, setHovered] = useState(null);
  const [previewBox, setPreviewBox] = useState({ width: 0, height: 0, top: 0 });
  const itemRefs = useRef({});
  const listRef = useRef(null);

  const preview = hovered
    ? projects.find((p) => p.slug === hovered) || null
    : null;

  useLayoutEffect(() => {
    if (!hovered || !listRef.current) {
      setPreviewBox({ width: 0, height: 0, top: 0 });
      return;
    }

    const item = itemRefs.current[hovered];
    const list = listRef.current;
    if (!item) return;

    const sync = () => {
      const itemRect = item.getBoundingClientRect();
      const listRect = list.getBoundingClientRect();
      const height = Math.round(itemRect.height);
      const width = Math.round(height * 1.45);
      setPreviewBox({
        width,
        height,
        top: itemRect.top - listRect.top + list.scrollTop,
      });
    };

    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(item);
    window.addEventListener('resize', sync);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', sync);
    };
  }, [hovered]);

  const handleProjectClick = (slug) => {
    router.push(`/projects/${slug}`);
  };

  return (
    <div className="work-gallery">
      <div className="work-gallery__head">
        <h1 className="display work-gallery__title">Selected work</h1>

        <div className="view-toggle" role="group" aria-label="Project layout">
          <button
            type="button"
            className={`view-toggle__btn ${view === 'list' ? 'is-active' : ''}`}
            onClick={() => {
              setView('list');
              setHovered(null);
            }}
            aria-pressed={view === 'list'}
            aria-label="List view"
          >
            <List size={20} strokeWidth={1.75} />
          </button>
          <button
            type="button"
            className={`view-toggle__btn ${view === 'grid' ? 'is-active' : ''}`}
            onClick={() => {
              setView('grid');
              setHovered(null);
            }}
            aria-pressed={view === 'grid'}
            aria-label="Grid view"
          >
            <LayoutGrid size={20} strokeWidth={1.75} />
          </button>
        </div>
      </div>

      {view === 'list' ? (
        <div className="work-list" ref={listRef}>
          <ul
            className="work-list__items"
            onMouseLeave={() => setHovered(null)}
          >
            {projects.map((project) => {
              const active = hovered === project.slug;
              const external = isExternalLink(project.link);
              return (
                <li key={project.slug}>
                  <article
                    ref={(node) => {
                      if (node) itemRefs.current[project.slug] = node;
                      else delete itemRefs.current[project.slug];
                    }}
                    className={`work-list__item ${active ? 'is-active' : ''}`}
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleProjectClick(project.slug)}
                    onMouseEnter={() => setHovered(project.slug)}
                    onFocusCapture={() => setHovered(project.slug)}
                    onBlurCapture={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget)) {
                        setHovered(null);
                      }
                    }}
                  >
                    <div
                      className="work-list__mobile-media"
                      tabIndex={-1}
                      aria-hidden="true"
                    >
                      <SmartImage
                        src={project.image}
                        alt=""
                        monogram={project.title}
                        sizes="100vw"
                        fit="contain"
                      />
                    </div>

                    <div className="work-list__top">
                      <h2 className="work-list__title">
                        <Link
                          href={`/projects/${project.slug}`}
                          onClick={(e) => e.stopPropagation()}
                        >
                          {project.title}
                        </Link>
                      </h2>

                      <div className="work-list__actions">
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} on GitHub`}
                            className="work-list__icon"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Github size={18} strokeWidth={1.75} />
                          </a>
                        )}
                        {external ? (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${project.title} link`}
                            className="work-list__icon"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <ArrowUpRight size={18} strokeWidth={1.75} />
                          </a>
                        ) : (
                          <Link
                            href={`/projects/${project.slug}`}
                            aria-label={`${project.title} case study`}
                            className="work-list__icon"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <ArrowUpRight size={18} strokeWidth={1.75} />
                          </Link>
                        )}
                      </div>
                    </div>

                    <p className="work-list__desc">{project.description}</p>
                    {project.highlight && (
                      <p className="work-list__highlight">{project.highlight}</p>
                    )}
                    <TechBadges tags={project.tags} />
                  </article>
                </li>
              );
            })}
          </ul>

          <div
            className="work-list__preview"
            aria-hidden={!preview}
            onMouseEnter={() => setHovered(null)}
          >
            {preview && previewBox.height > 0 ? (
              <div
                key={preview.slug}
                className="work-list__preview-frame is-visible"
                style={{
                  width: previewBox.width,
                  height: previewBox.height,
                  transform: `translateY(${previewBox.top}px)`,
                }}
              >
                <SmartImage
                  key={preview.slug}
                  src={preview.image}
                  alt={`${preview.title} preview`}
                  monogram={preview.title}
                  sizes={`${previewBox.width}px`}
                  fit="contain"
                />
              </div>
            ) : null}
          </div>
        </div>
      ) : (
        <div className="work-grid">
          {projects.map((project) => {
            const external = isExternalLink(project.link);
            return (
              <article
                key={project.slug}
                className="work-card"
                style={{ cursor: 'pointer' }}
                onClick={() => handleProjectClick(project.slug)}
              >
                <div className="work-card__media">
                  <SmartImage
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    monogram={project.title}
                    sizes="(max-width: 900px) 100vw, 40vw"
                    fit="contain"
                  />
                </div>
                <div className="work-card__body">
                  <div className="work-card__top">
                    <h2 className="work-card__title">
                      <Link
                        href={`/projects/${project.slug}`}
                        onClick={(e) => e.stopPropagation()}
                      >
                        {project.title}
                      </Link>
                    </h2>
                    <div className="work-list__actions">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} on GitHub`}
                          className="work-list__icon"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Github size={18} strokeWidth={1.75} />
                        </a>
                      )}
                      {external ? (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${project.title} link`}
                          className="work-list__icon"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <ArrowUpRight size={18} strokeWidth={1.75} />
                        </a>
                      ) : (
                        <Link
                          href={`/projects/${project.slug}`}
                          aria-label={`${project.title} case study`}
                          className="work-list__icon"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <ArrowUpRight size={18} strokeWidth={1.75} />
                        </Link>
                      )}
                    </div>
                  </div>
                  <p className="work-card__desc">{project.description}</p>
                  <TechBadges tags={project.tags} />
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
