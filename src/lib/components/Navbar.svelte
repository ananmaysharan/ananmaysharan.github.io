<script lang="ts">
    import { page } from '$app/state';
    import { resolve } from '$app/paths';
    import Logo from './Logo.svelte';
    import SocialLinks from './SocialLinks.svelte';
    import WorkFilters from './WorkFilters.svelte';
    import Subnav from './Subnav.svelte';

    const tabs = [
        { href: '/', label: 'Home' },
        { href: '/work', label: 'Work' },
        { href: '/files', label: 'Files' },
        { href: '/about', label: 'About' },
    ] as const;

    const isWriting = $derived(page.route.id === '/writing' || page.route.id?.startsWith('/writing/'));
    const isBits = $derived(page.route.id === '/bits');
    const isReading = $derived(page.route.id === '/reading');
    const isFiles = $derived(page.route.id === '/files' || page.route.id?.startsWith('/files/') || isWriting || isBits || isReading);
    const filesItems = $derived([
        { label: 'Writing', href: resolve('/writing'), current: page.route.id === '/files' || isWriting },
        { label: 'Bits', href: resolve('/bits'), current: isBits },
        { label: 'Reading', href: resolve('/reading'), current: isReading },
        { label: 'Setup' },
    ]);
</script>

<header class:home-header={page.route.id === '/'} class="sticky top-0 z-50 flex flex-wrap items-start justify-between gap-6 px-6 py-6 pointer-events-none font-serif text-sm leading-5 lg:block lg:min-h-24">
    <div class="font-serif lg:absolute lg:left-6 lg:top-6">
        <Logo />
    </div>

    <nav aria-label="Main navigation" class="w-min shrink-0 lg:w-full lg:max-w-(--main-nav-width) lg:mx-auto">
        <ul class="flex w-max justify-start list-none m-0 p-0">
            {#each tabs as tab, index}
                {@const href = resolve(tab.href)}
                {@const isActive = page.route.id === tab.href || (tab.href !== '/' && page.route.id?.startsWith(`${tab.href}/`)) || (tab.href === '/files' && isFiles)}
                <li class="flex items-baseline">
                    <a {href} class="menu-link no-underline text-primary font-serif" aria-label={tab.label} aria-current={isActive ? (page.route.id === tab.href ? 'page' : 'location') : undefined}>
                        <span class="menu-label" aria-hidden="true">{tab.label}</span>
                    </a>
                    {#if index < tabs.length - 1}
                        <span aria-hidden="true" class="menu-separator mr-[0.25em] text-primary">,</span>
                    {/if}
                </li>
            {/each}
        </ul>
        {#if page.route.id === '/work' || page.route.id?.startsWith('/work/')}
            <WorkFilters />
        {:else if isFiles}
            <Subnav label="Files sections" items={filesItems} />
        {/if}
    </nav>

    {#if page.route.id === '/'}
        <SocialLinks class="hidden lg:flex lg:absolute lg:right-6 lg:top-6" />
    {/if}

</header>

<style>
    header {
        /* Rasterize dark text first to preserve its edges on white. */
        filter: invert(1);
        mix-blend-mode: difference;
    }

    header :global(a) { pointer-events: auto; }
    @media (max-width: 39.999rem) {
        .home-header { padding-bottom: 0; }
    }

    @media (min-width: 40rem) and (max-width: 63.999rem) {
        .home-header { min-height: 6rem; }
    }

    .menu-label {
        display: inline-flex;
        white-space: nowrap;
        font-family: 'ABC Gramercy Interactive', var(--font-serif);
        font-kerning: normal;
        letter-spacing: normal;
        font-weight: 400;
    }

    .menu-separator {
        font-family: var(--font-serif);
        font-weight: 400;
        font-variation-settings: 'wght' 400;
        cursor: default;
        pointer-events: none;
    }

    .menu-link:focus-visible {
        outline: 1px solid currentColor;
        outline-offset: 3px;
    }

    .menu-link[aria-current] .menu-label,
    .menu-link:focus-visible .menu-label {
        text-decoration: underline;
    }

    @media (hover: hover) and (pointer: fine) {
        .menu-link:hover .menu-label {
            text-decoration: underline;
        }
    }

</style>
