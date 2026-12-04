<script>
    import InternalWork from './InternalWork.svelte';
    import PhoneVideo from '#lib/components/PhoneVideo.svelte';
    import CaseStudyHeader from '#lib/components/CaseStudyHeader.svelte';
    import DojiVideos from '#lib/components/DojiVideos.svelte';
    import { credits, description } from './overview.ts';
    import profile from '#lib/assets/home/doji-profile-loop.mp4';
    import education from '#lib/assets/home/doji-education-loop.mp4';
    import settings from '#lib/assets/home/doji-settings.mp4';

    const projects = [
        {
            id: 'sharing',
            title: 'Profile sharing and look sharing',
            description: 'I worked on how people share their profiles and looks from Doji.',
            src: profile,
            label: 'Doji profile sharing demo',
        },
        {
            id: 'ios-extension',
            title: 'Doji iOS extension',
            description: 'I worked on the setup flow for adding items to Doji from other apps.',
            src: education,
            label: 'Doji iOS extension setup demo',
        },
        {
            id: 'settings',
            title: 'Settings page redesign',
            description: 'I redesigned the settings page in Doji.',
            src: settings,
            label: 'Doji settings redesign demo',
        },
    ];
</script>

<article aria-labelledby="project-title" class="case-study">
    <CaseStudyHeader title="Doji" {description} {credits} link="https://doji.com/">
        <DojiVideos showSettings --recordings-margin-inline="0" />
    </CaseStudyHeader>
    <div class="case-body w-full min-w-0 flex flex-col gap-16">
        {#each projects as project}
            <section aria-labelledby={project.id}>
                <div class="case-intro">
                    <h2 id={project.id}>{project.title}</h2>
                    <p>{project.description}</p>
                </div>
                <div class="device not-prose">
                    <PhoneVideo src={project.src} label={project.label} />
                </div>
            </section>
        {/each}
        <InternalWork />
    </div>
</article>

<style>
    .device {
        width: min(75%, 300px, calc(65svh * 442 / 914));
        aspect-ratio: 442 / 914;
        margin: 32px auto 0;
    }
</style>
