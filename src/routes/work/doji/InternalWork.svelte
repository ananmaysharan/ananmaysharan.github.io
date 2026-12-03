<script lang="ts">
    import { onDestroy, tick } from 'svelte';
    import fileUrl from '#lib/assets/work/doji/internal-work.bin?url';
    import { decryptWork, type InternalWork } from './internal-work.ts';

    let password = $state('');
    let pending = $state(false);
    let message = $state('');
    let work = $state.raw<InternalWork | null>(null);
    let heading: HTMLHeadingElement;
    const lifetime = new AbortController();
    const urls: string[] = [];

    function imageUrl(base64: string) {
        const bytes = Uint8Array.from(atob(base64), char => char.charCodeAt(0));
        const url = URL.createObjectURL(new Blob([bytes], { type: 'image/webp' }));
        urls.push(url);
        return url;
    }

    onDestroy(() => {
        lifetime.abort();
        urls.forEach(url => URL.revokeObjectURL(url));
    });

    async function unlock(event: SubmitEvent) {
        event.preventDefault();
        if (pending || !password) return;
        pending = true;
        message = '';
        try {
            const response = await fetch(fileUrl, { signal: lifetime.signal });
            if (!response.ok) throw new Error('Download failed');
            const content = await decryptWork(await response.arrayBuffer(), password);
            await import('img-comparison-slider');
            if (lifetime.signal.aborted) return;
            work = {
                description: content.description,
                comparisons: content.comparisons.map(({ title, before, after }) => ({
                    title, before: imageUrl(before), after: imageUrl(after)
                }))
            };
            password = '';
            await tick();
            heading?.focus({ preventScroll: true });
        } catch (error) {
            if (lifetime.signal.aborted) return;
            message = error instanceof DOMException && error.name === 'OperationError'
                ? 'Incorrect password. Try again.'
                : 'Couldn’t load the internal work. Please try again.';
        } finally {
            pending = false;
        }
    }
</script>

<section id="internal-ui" aria-labelledby="internal-ui-title" class="grid gap-8">
    <div class="case-intro">
        <h2 bind:this={heading} id="internal-ui-title" tabindex="-1">Internal UI</h2>
        {#if work}
            <p>{work.description}</p>
        {:else}
            <form onsubmit={unlock} class="grid justify-items-start gap-2">
                <label for="internal-password">Password</label>
                <div class="flex flex-wrap gap-2">
                    <input id="internal-password" type="password" autocomplete="current-password" required
                        bind:value={password} oninput={() => message = ''} readonly={pending}
                        aria-describedby={message ? 'unlock-error' : undefined}
                        class="min-w-0 max-w-full border border-border px-3 py-2" />
                    <button type="submit" disabled={pending} class="border border-primary px-4 py-2 cursor-pointer disabled:opacity-60">
                        {pending ? 'Unlocking…' : 'Unlock'}
                    </button>
                </div>
                {#if message}<span id="unlock-error" role="alert">{message}</span>{/if}
            </form>
        {/if}
    </div>
    {#each work?.comparisons ?? [] as { title, before, after } (title)}
        <figure class="m-0 min-w-0">
            <figcaption>
                <h3 class="mb-2">{title}</h3>
                <div class="mb-2 flex justify-between text-sm text-text-muted">
                    <a href={before} target="_blank" rel="noreferrer" aria-label={'Open ' + title + ' before the redesign'}>Before</a>
                    <a href={after} target="_blank" rel="noreferrer" aria-label={'Open ' + title + ' after the redesign'}>After</a>
                </div>
            </figcaption>
            <img-comparison-slider aria-label={'Compare ' + title + ' before and after the redesign'} class="block w-full">
                <img slot="first" src={before} alt={title + ' before the redesign'} width="2080" height="1120" loading="lazy" class="block w-full h-auto" />
                <img slot="second" src={after} alt={title + ' after the redesign'} width="2080" height="1120" loading="lazy" class="block w-full h-auto" />
            </img-comparison-slider>
        </figure>
    {/each}
</section>

<style>
    img-comparison-slider { --divider-width: 2px; --default-handle-shadow: 0 1px 3px #0009; }
    img-comparison-slider:not(:defined) [slot="second"] { display: none; }
</style>
