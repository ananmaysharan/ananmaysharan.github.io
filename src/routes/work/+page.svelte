<script lang="ts">
    import { onMount } from 'svelte';
    import { page } from '$app/state';
    import Card from "#lib/components/Card.svelte";
    import { workView } from "#lib/workViewMode.svelte.js";
    import { getWorkFilter } from "#lib/workFilters.ts";
    import ella from "#lib/assets/work/ella.mp4";
    import ellaPoster from "#lib/assets/work/ella.webp";
    import ocean from "#lib/assets/work/ocean-records/year_view.webm";
    import { description as dojiDescription, year as dojiYear } from "./doji/overview.ts";
    import { description as ellaDescription, year as ellaYear } from "./ella/overview.ts";
    import { description as oceanDescription, year as oceanYear, previewVideos } from "./ocean-records/overview.ts";
    import { description as harvardDescription, year as harvardYear } from "./harvard-libraries/overview.ts";
    import harvard from "#lib/assets/work/harvard.webp";

    const projects = [
        {
            title: "Doji",
            accessibleLabel: "Doji",
            phoneVideo: true,
            description: dojiDescription,
            year: dojiYear,
            tags: [],
            img: null,
            url: "/work/doji",
            categories: ['product'],
        },
        {
            title: "Ocean Records",
            description: oceanDescription,
            year: oceanYear,
            tags: ["Design", "Development", "Research"],
            img: ocean,
            videoSources: previewVideos,
            url: "/work/ocean-records",
            categories: ['data-viz'],
        },
        {
            title: "Ella",
            description: ellaDescription,
            year: ellaYear,
            tags: ["Brand"],
            img: ella,
            poster: ellaPoster,
            url: "/work/ella",
            categories: ['brand'],
        },
        {
            title: "Harvard Libraries",
            description: harvardDescription,
            year: harvardYear,
            tags: ["Personal", "Development"],
            img: harvard,
            url: "/work/harvard-libraries",
            categories: ['product'],
        },
    ];

    let mounted = $state(false);
    onMount(() => { mounted = true; });

    const selected = $derived(mounted ? getWorkFilter(page.url.searchParams.get('filter')) : 'all');
    const visibleProjects = $derived(projects.filter(project =>
        !(project.url === '/work/doji' && workView.mode === 'feature') && (selected === 'all' || project.categories.includes(selected))
    ));
</script>

<div class="font-serif text-base leading-6 text-text-muted">
    <div class="grid {workView.mode === 'grid' ? 'grid-cols-1 gap-4 md:grid-cols-2' : workView.mode === 'feature' ? 'grid-cols-1 gap-16 md:gap-24' : 'grid-cols-1 border-t border-border'}">
        {#each visibleProjects as project (project.title)}
            {@const { categories, ...card } = project}
            <Card {...card} variant={workView.mode} />
        {/each}
    </div>
</div>
