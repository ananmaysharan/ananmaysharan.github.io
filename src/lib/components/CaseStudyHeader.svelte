<script lang="ts">
    import type { Snippet } from 'svelte';

    let { title, description, credits, link, children }: {
        title: string;
        description: string;
        credits: { label: string; values: string[] }[];
        link: string;
        children: Snippet;
    } = $props();
</script>

<header class="case-header">
    <div class="project-info">
        <div class="grid gap-2">
            <h1 id="project-title" class="m-0 text-base leading-6 italic">
                <a href={link} target="_blank" rel="noopener noreferrer" class="no-underline hover:underline focus-visible:outline-offset-4">{title}</a>
            </h1>
            <p class="description">{description}</p>
        </div>
        <dl class="credits">
            {#each credits as { label, values } (label)}
                <div id={'credit-' + label.toLowerCase()}>
                    <dt>{label}</dt>
                    {#each values as value (value)}<dd>{value}</dd>{/each}
                </div>
            {/each}
        </dl>
    </div>
    <a href={link} target="_blank" rel="noopener noreferrer" aria-label={'Visit the ' + title + ' website'}
        class="project-hero block min-w-0 focus-visible:outline-offset-4">
        {@render children()}
    </a>
</header>

<style>
    .case-header { display: grid; grid-column: 1 / -1; align-items: start; gap: 1rem; }
    .project-info { display: grid; min-width: 0; gap: 1.25rem; }
    .description { max-width: var(--home-copy-width); line-height: var(--body-line-height); }
    .credits { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.25rem; }
    dt { margin-bottom: .4rem; color: var(--color-text-muted); }
    dd { margin: 0; line-height: 1.45; }

    @media (min-width: 48rem) {
        .case-header { grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); }
        .credits { grid-template-columns: 1fr; }
    }
    @media (min-width: 64rem) {
        .case-header { grid-template-columns: var(--case-info-width) minmax(0, 1fr); column-gap: 2rem; }
    }
</style>
