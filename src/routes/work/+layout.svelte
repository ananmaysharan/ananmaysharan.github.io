<script lang="ts">
    import { onMount, type Snippet } from 'svelte';
    import { page } from '$app/state';
    import { beforeNavigate } from '$app/navigation';
    import { resolve } from '$app/paths';
    import WorkProjectHeader from '#lib/components/WorkProjectHeader.svelte';
    import DojiVideos from '#lib/components/DojiVideos.svelte';
    import { workView } from '#lib/workViewMode.svelte.js';
    import { getWorkFilter } from '#lib/workFilters.ts';
    import { credits, description, year } from './doji/overview.ts';

    let { children }: { children: Snippet } = $props();
    let mounted = $state(false);
    onMount(() => { mounted = true; });
    const detail = $derived(page.route.id === '/work/doji');
    const filter = $derived(mounted ? getWorkFilter(page.url.searchParams.get('filter')) : 'all');
    const showDoji = $derived(detail || (page.route.id === '/work' && workView.mode === 'feature' && (filter === 'all' || filter === 'product')));
    const href = $derived(detail ? 'https://doji.com/' : resolve('/work/doji'));
    let container = $state<HTMLDivElement>();
    let minimumHeight = $state<number>();
    beforeNavigate(({ from, to }) => {
        if (to?.route.id !== '/work/doji') return;
        // Keep the shorter detail page from clamping the current scroll position.
        minimumHeight = from?.route.id === '/work' && container && window.scrollY > 0
            ? document.documentElement.clientHeight - container.getBoundingClientRect().top
            : undefined;
    });
</script>

<div bind:this={container} class="work-projects w-full px-6 pt-4 sm:pt-6 pb-12"
    style:min-height={detail && minimumHeight ? `${minimumHeight}px` : undefined}>
    {#if showDoji}
        <WorkProjectHeader title="Doji" preserveScroll={!detail} {year} {href} {detail} {description} {credits}>
            <DojiVideos showSettings --recordings-margin-inline="0" />
        </WorkProjectHeader>
    {/if}
    <div class={showDoji ? (detail ? 'mt-4' : 'mt-16 md:mt-24') : ''}>
        {@render children()}
    </div>
</div>

<style>
    :global(html:has(.work-projects)) { scrollbar-gutter: stable; }
</style>
