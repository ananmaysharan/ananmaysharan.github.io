<script lang="ts">
    import WorkProjectHeader from '#lib/components/WorkProjectHeader.svelte';
    import video from '#lib/assets/work/ella.mp4';
    import poster from '#lib/assets/work/ella.webp';
    import { description, year } from './overview.ts';

    const credits = [
        { label: 'Timeline', values: ['October 2026'] },
        { label: 'Collaborators', values: ['Andrew Gorovoy'] },
    ];
</script>

<article aria-labelledby="project-title" class="case-study">
    <WorkProjectHeader {year} title="Ella" {description} {credits} href="https://askella.work/">
        <video src={video} {poster} autoplay muted loop playsinline aria-label="Ella project preview" class="block w-full h-auto aspect-24/13"></video>
    </WorkProjectHeader>
</article>
