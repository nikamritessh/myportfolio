import { getProjectsWithSlugs } from './utils/projects';

const baseUrl = 'https://ritessh.dev';

export default function sitemap() {
    const staticRoutes = [
        '/',
        '/about',
        '/experience',
        '/skills',
        '/projects',
        '/case-studies',
        '/contact',
        '/resume',
    ];

    const projectRoutes = getProjectsWithSlugs().map((project) => `/projects/${project.slug}`);

    return [...staticRoutes, ...projectRoutes].map((path) => ({
        url: `${baseUrl}${path}`,
        lastModified: new Date(),
    }));
}
