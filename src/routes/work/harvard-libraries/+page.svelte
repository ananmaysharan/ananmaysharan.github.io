<script lang="ts">
    import harvard from '#lib/assets/work/harvard.webp';
    import WorkProjectHeader from '#lib/components/WorkProjectHeader.svelte';
    import { description, year } from './overview.ts';
</script>

<WorkProjectHeader title="Harvard Libraries" href="https://harvard-libraries.vercel.app/" {year} {description}>
    <img src={harvard} width="1920" height="1080" alt="Interactive map of Harvard libraries" class="block w-full h-auto" />
</WorkProjectHeader>
