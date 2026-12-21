<script lang="ts">
    import type { Snippet } from 'svelte';

    let { title, year, href, description, credits = [], detail = true, preserveScroll = false, children }: {
        title: string;
        year: string;
        href?: string;
        description?: string;
        credits?: { label: string; values: (string | { text: string; href: string })[] }[];
        detail?: boolean;
        preserveScroll?: boolean;
        children: Snippet;
    } = $props();
</script>

<header class="project-header relative grid items-start gap-6 border-t border-border pt-6 text-base leading-6 text-primary">
    <div class="copy min-w-0">
        <div class="flex items-baseline justify-between gap-4">
            <svelte:element this={detail ? 'h1' : 'h2'} id={detail ? 'project-title' : undefined} class="m-0 font-normal italic">
                {#if href}
                    <a {href} target={detail ? '_blank' : undefined} rel={detail ? 'noopener noreferrer' : undefined}
                        data-sveltekit-reset={preserveScroll ? 'false' : undefined}
                        class:card-link={!detail} class="no-underline hover:underline">{title}</a>
                {:else}
                    {title}
                {/if}
            </svelte:element>
            <span class="shrink-0">{year}</span>
        </div>
        {#if description}<p class="mt-4 text-text-muted">{description}</p>{/if}
    </div>
    <div class="media min-w-0">
        {@render children()}
        {#if detail && href}
            <a {href} target="_blank" rel="noopener noreferrer" aria-label={'Visit ' + title} class="absolute inset-0"></a>
        {/if}
    </div>
    {#if detail && credits.length}
        <dl class="credits grid grid-cols-2 gap-5 md:grid-cols-1">
            {#each credits as { label, values } (label)}
                <div><dt class="mb-1.5 text-text-muted">{label}</dt>
                    {#each values as value (value)}
                        <dd>
                            {#if typeof value === 'string'}
                                {value}
                            {:else}
                                <a href={value.href} target="_blank" rel="noopener noreferrer" class="hover:underline">{value.text}</a>
                            {/if}
                        </dd>
                    {/each}
                </div>
            {/each}
        </dl>
    {/if}
</header>

<style>
    .project-header { grid-column: 1 / -1; }
    .card-link::after { content: ''; position: absolute; inset: 0; z-index: 1; }
    .media { position: relative; }
    @media (min-width: 48rem) {
        .project-header {
            grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
            grid-template-rows: auto 1fr;
            gap: 1.25rem 1rem;
        }
        .copy, .credits { grid-column: 1; }
        .media { grid-column: 2; grid-row: 1 / 3; }
    }
    @media (min-width: 64rem) {
        .project-header { grid-template-columns: var(--case-info-width) minmax(0, 1fr); column-gap: 2rem; }
    }
</style>
