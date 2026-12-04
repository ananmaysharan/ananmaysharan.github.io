<script lang="ts">
    import { onMount } from 'svelte';
    import CaseStudyHeader from '#lib/components/CaseStudyHeader.svelte';
    import video from '#lib/assets/work/ella.mp4';
    import poster from '#lib/assets/work/ella.webp';
    import before from '#lib/assets/work/ella-before.webp';
    import after from '#lib/assets/work/ella-after.webp';
    import { description } from './overview.ts';

    const credits = [
        { label: 'Scope', values: ['Brand'] },
        { label: 'Timeline', values: ['October 2026'] },
    ];
    onMount(() => { void import('img-comparison-slider'); });

    function syncScroll({ currentTarget: viewport }: Event & { currentTarget: HTMLDivElement }) {
        const distance = viewport.scrollHeight - viewport.clientHeight;
        viewport.style.setProperty('--page-position', distance > 0 ? `${100 * viewport.scrollTop / distance}%` : '0%');
    }
</script>

<article aria-labelledby="project-title" class="case-study">
    <CaseStudyHeader title="Ella" {description} {credits} link="https://askella.work/">
        <video src={video} {poster} autoplay muted loop playsinline aria-label="Ella project preview" class="block w-full h-auto"></video>
    </CaseStudyHeader>

    <section id="comparison" aria-labelledby="comparison-title" class="case-body case-intro min-w-0">
        <h2 id="comparison-title" class="m-0">Redesign</h2>
        <figure class="m-0 min-w-0">
            <figcaption class="mb-2 flex justify-between gap-3 text-sm text-text-muted">
                <a href={before} aria-label="Open the full original landing page screenshot">Before</a>
                <a href={after} aria-label="Open the full redesigned landing page screenshot">After</a>
            </figcaption>
            <!-- svelte-ignore a11y_no_noninteractive_tabindex (The scrollable comparison needs keyboard focus for vertical scrolling.) -->
            <div class="viewport" role="region" aria-label="Full landing page comparison" tabindex="0" onscroll={syncScroll}>
                <div class="page-track">
                    <img-comparison-slider aria-label="Compare the original and redesigned Ella landing pages" class="block w-full">
                        <img slot="first" src={before} width="1440" height="5940" alt="Original Ella landing page" />
                        <img slot="second" src={after} width="1440" height="8351" alt="Redesigned Ella landing page" />
                    </img-comparison-slider>
                </div>
            </div>
        </figure>
    </section>
</article>

<style>
    .viewport { width: 100%; height: 100svh; overflow-y: auto; }
    .page-track { aspect-ratio: 1440 / 8351; min-height: 100%; }
    img-comparison-slider { position: sticky; top: 0; --divider-width: 2px; --default-handle-shadow: 0 1px 3px #0009; }
    img-comparison-slider img { display: block; width: 100%; height: 100svh; object-fit: cover; object-position: center var(--page-position, 0%); }
    img-comparison-slider:not(:defined) [slot="second"] { display: none; }
</style>
