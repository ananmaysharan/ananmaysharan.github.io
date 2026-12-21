<script>
    import gardiner from "#lib/assets/work/splash/under-gardiner-splash.webp";
    import WorkProjectHeader from "#lib/components/WorkProjectHeader.svelte";

    const credits = [
        { label: 'Role', values: ["Web Developer", "Data Analyst"] },
        { label: 'Timeline', values: ["2023"] },
        { label: 'Skills', values: ["Web Development", "GIS", "Data Collection", "Archival Research"] },
        { label: 'Technologies', values: ["Mapbox", "HTML", "CSS", "Javascript"] },
    ];
</script>

<WorkProjectHeader title="Under Gardiner Archival Map" year="2023" href="https://thebentway.github.io/gardinerwebmap/" {credits}>
    <img src={gardiner} alt="Under Gardiner Archival Map preview" class="block w-full h-auto" />
</WorkProjectHeader>

<div class="flex flex-col items-center">
    <section class="prose w-full my-8 flex flex-col gap-16 md:max-w-200">
        <section id="overview">
            <h2>Overview</h2>

            <p>
                I worked as an intern at The Bentway, a non-profit that operates a public space and programming platform under the Gardiner Expressway in Toronto. 
                The Bentway and the City of Toronto have collaborated on the Under Gardiner Public Realm Plan, a vision for underutilized public spaces below and adjacent to the Gardiner Expressway.
            </p>

            <p>
                As part of the Under Gardiner Public Realm Plan, I worked with another intern to create an interactive web map drawing on photographic records from the City of Toronto Archive and Toronto Public Library.
            </p>

            <p>
                We were responsible for the data collection, manipulation, web development and design of the project, which included geocoding and tagging 400+ photos by theme. I built features to filter the images by time and theme.
            </p>
        </section>
    </section>
</div>
