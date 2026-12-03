<script>
    import PhoneVideo from './PhoneVideo.svelte';
    import education from '#lib/assets/home/doji-education-loop.mp4';
    import settings from '#lib/assets/home/doji-settings.mp4';

    let { showSettings = false } = $props();
</script>

<div class="recordings">
    <div class="device"><PhoneVideo /></div>
    {#if showSettings}
        <div class="device"><PhoneVideo src={settings} label="Doji settings demo" /></div>
    {/if}
    <div class="device"><PhoneVideo src={education} label="Doji share extension setup demo" /></div>
</div>

<style>
    .recordings {
        display: flex;
        justify-content: space-between;
        gap: 24px;
    }

    .device {
        flex: 1;
        min-width: 0;
        max-width: min(304px, calc(65svh * 442 / 914));
        aspect-ratio: 442 / 914;
    }
</style>
