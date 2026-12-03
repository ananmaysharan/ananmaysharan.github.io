<script>
    import { onMount } from 'svelte';
    import PhoneVideo from '#lib/components/PhoneVideo.svelte';
    import CaseStudyHeader from '#lib/components/CaseStudyHeader.svelte';
    import DojiVideos from '#lib/components/DojiVideos.svelte';
    import { credits, description } from './overview.ts';
    import profile from '#lib/assets/home/doji-profile-loop.mp4';
    import education from '#lib/assets/home/doji-education-loop.mp4';
    import settings from '#lib/assets/home/doji-settings.mp4';
    import collectionsBefore from '#lib/assets/work/doji/collections-before.webp';
    import collectionsAfter from '#lib/assets/work/doji/collections-after.webp';
    import exploreBefore from '#lib/assets/work/doji/explore-before.webp';
    import exploreAfter from '#lib/assets/work/doji/explore-after.webp';
    import productsBefore from '#lib/assets/work/doji/products-before.webp';
    import productsAfter from '#lib/assets/work/doji/products-after.webp';
    import studioBefore from '#lib/assets/work/doji/style-a-look-before.webp';
    import studioAfter from '#lib/assets/work/doji/style-a-look-after.webp';

    const comparisons = [
        { title: 'Collections', before: collectionsBefore, after: collectionsAfter },
        { title: 'Explore', before: exploreBefore, after: exploreAfter },
        { title: 'Products', before: productsBefore, after: productsAfter },
        { title: 'Style a Look', before: studioBefore, after: studioAfter },
    ];

    onMount(() => { void import('img-comparison-slider'); });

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
        <section id="internal-ui" aria-labelledby="internal-ui-title" class="grid gap-8">
            <div class="case-intro">
                <h2 id="internal-ui-title">Internal UI</h2>
                <p>I redesigned Doji’s internal curation tool, where stylists browse products, build looks, and organize collections.</p>
            </div>
            {#each comparisons as { title, before, after } (title)}
                <figure class="m-0 min-w-0">
                    <figcaption>
                        <h3 class="mb-2">{title}</h3>
                        <div class="mb-2 flex justify-between text-sm text-text-muted">
                            <a href={before} aria-label={'Open ' + title + ' before the redesign'}>Before</a>
                            <a href={after} aria-label={'Open ' + title + ' after the redesign'}>After</a>
                        </div>
                    </figcaption>
                    <img-comparison-slider aria-label={'Compare ' + title + ' before and after the redesign'} class="block w-full">
                        <img slot="first" src={before} alt={title + ' before the redesign'} width="2080" height="1120" loading="lazy" class="block w-full h-auto" />
                        <img slot="second" src={after} alt={title + ' after the redesign'} width="2080" height="1120" loading="lazy" class="block w-full h-auto" />
                    </img-comparison-slider>
                </figure>
            {/each}
        </section>
    </div>
</article>

<style>
    img-comparison-slider { --divider-width: 2px; --default-handle-shadow: 0 1px 3px #0009; }
    img-comparison-slider:not(:defined) [slot="second"] { display: none; }
    .device {
        width: min(75%, 300px, calc(65svh * 442 / 914));
        aspect-ratio: 442 / 914;
        margin: 32px auto 0;
    }
</style>
