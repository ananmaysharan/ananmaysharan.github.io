<script>
    import { onMount } from "svelte";
    import nutmeg from "#lib/assets/work/splash/nutmeg-splash.webp";
    import nutmegOld from "#lib/assets/work/nutmeg/nutmeg_old.webp";
    import nutmegNew from "#lib/assets/work/nutmeg/nutmeg_new.webp";
    import WorkProjectHeader from "#lib/components/WorkProjectHeader.svelte";


    onMount(async () => {
        await import("img-comparison-slider");
    });

    const credits = [
        { label: 'Role', values: ["Web Developer"] },
        { label: 'Timeline', values: ["2025"] },
        { label: 'Skills', values: ["Web Development", "Web Design"] },
        { label: 'Technologies', values: ["WordPress"] },
    ];
</script>

<WorkProjectHeader title="Nutmeg Soccer" year="2025" href="https://nutmegsoccer.org" {credits}>
    <img src={nutmeg} alt="Nutmeg Soccer preview" class="block w-full h-auto" />
</WorkProjectHeader>

<div class="flex flex-col items-center">
    <section class="prose w-full my-8 flex flex-col gap-16 md:max-w-200">
        <section id="overview">
            <h2>Overview</h2>

            <p>
                I redesigned and rebuilt the website for Nutmeg Soccer, a community-based soccer organization I volunteer with. The goal was to modernize the site, improve the user experience, and make it easier for players and families to find information about programs, schedules, and registration.
            </p>
        </section>

        <section id="before-after">
            <h2>Before & After</h2>
            <p>While there is limited documentation of the original website, this comparison tool shows the difference in the home page design. Click and drag the divider to compare.</p>

            <img-comparison-slider>
                <img slot="first" src={nutmegOld} alt="Nutmeg Soccer old website" />
                <img slot="second" src={nutmegNew} alt="Nutmeg Soccer new website" />
            </img-comparison-slider>
        </section>
    </section>
</div>
