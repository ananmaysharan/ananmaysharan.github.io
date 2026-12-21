<script lang="ts">
    import '../styles.css'
    import { page } from '$app/state';
    import { pageTitle } from '#lib/site.ts';
    import Navbar from '#lib/components/Navbar.svelte';
    import gramercyRegular from '#lib/assets/fonts/ABCGramercyStandardVariable-Trial.woff2?url';
    import gramercyItalic from '#lib/assets/fonts/ABCGramercy-RegularItalic-Trial.woff2?url';
    interface Props {
        children?: import('svelte').Snippet;
    }

    let { children }: Props = $props();
    const title = $derived(pageTitle(page.route.id, page.data.title));
</script>

<svelte:head>
    <title>{title}</title>
    <meta property="og:title" content={title} />
    <link rel="preload" href={gramercyRegular} as="font" type="font/woff2" crossorigin="anonymous" />
    <link rel="preload" href={gramercyItalic} as="font" type="font/woff2" crossorigin="anonymous" />
</svelte:head>

<div class="site-shell" class:home={page.route.id === '/'}>
    <Navbar></Navbar>

    <main class="site-content">
        {@render children?.()}
    </main>
</div>

<style>
    :global(html) { scroll-padding-top: 7rem; }
    @media (max-width: 23rem) { :global(html) { scroll-padding-top: 10rem; } }

    @media (min-width: 64rem) {
        /* Keep the homepage gallery fitted to the remaining viewport. */
        .site-shell.home {
            display: flex;
            height: 100svh;
            flex-direction: column;
        }

        .home .site-content {
            min-height: 0;
            flex: 1;
        }
    }
</style>
