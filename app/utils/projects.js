import { projects } from '../data';

/** Only these files exist under public/projects — used for listed work. */
const PROJECT_IMAGES = new Set([
    '/projects/outcallerai.png',
    '/projects/omni.png',
    '/projects/widget.png',
    '/projects/iot.png',
]);

export const slugify = (str) =>
    str
        .toLowerCase()
        .replace(/&/g, ' and ')
        .replace(/\+/g, ' plus ')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');

export const getAllProjects = () =>
    projects.map((p) => ({ ...p, slug: slugify(p.title) }));

export const getProjectsWithSlugs = () =>
    getAllProjects().filter(
        (p) => p.listed !== false && PROJECT_IMAGES.has(p.image)
    );

export const getProjectBySlug = (slug) => {
    const all = getProjectsWithSlugs();
    const index = all.findIndex((p) => p.slug === slug);
    if (index === -1) return null;
    return {
        project: all[index],
        prev: index > 0 ? all[index - 1] : null,
        next: index < all.length - 1 ? all[index + 1] : null,
    };
};

export const getRelatedProjects = (slug, limit = 2) => {
    const all = getProjectsWithSlugs();
    const current = all.find((p) => p.slug === slug);
    if (!current) return all.slice(0, limit);
    const sameCategory = all.filter(
        (p) => p.slug !== slug && p.category === current.category
    );
    const others = all.filter(
        (p) => p.slug !== slug && p.category !== current.category
    );
    return [...sameCategory, ...others].slice(0, limit);
};
