import Reveal from '../components/Reveal';
import TechTabs from '../components/TechTabs';

export const metadata = {
    title: 'Skills',
    description: 'Technical skills and stack of Ritesh Nikam across frontend, backend, AI, databases, and cloud.',
};

export default function SkillsPage() {
    return (
        <section className="container-narrow page-top">
            <Reveal className="clean-section-head">
                <div>
                    <h1 className="clean-section-title">Technologies &amp; Tools</h1>
                    <p className="clean-section-desc">Production stack across frontend, backend, AI models, databases, and DevOps.</p>
                </div>
            </Reveal>

            <Reveal>
                <TechTabs />
            </Reveal>
        </section>
    );
}
