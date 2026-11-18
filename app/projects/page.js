import ProjectsGallery from '../components/ProjectsGallery';
import { getProjectsWithSlugs } from '../utils/projects';

export const metadata = {
    title: 'Projects',
    description:
        'AI products, automation platforms, and full stack applications built by Ritesh Nikam.',
};

export default function ProjectsPage() {
    const projects = getProjectsWithSlugs();

    return (
        <section className="container-narrow page-top">
            <ProjectsGallery projects={projects} />
        </section>
    );
}
