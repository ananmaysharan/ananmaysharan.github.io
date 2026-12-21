<script>
    import mms from "#lib/assets/work/mms.webp";
    import WorkProjectHeader from "#lib/components/WorkProjectHeader.svelte";

    const credits = [
        { label: 'Role', values: ["Web Developer", "Data Analyst"] },
        { label: 'Timeline', values: ["September 2023 — July 2025"] },
        { label: 'Skills', values: ["Full Stack Development", "Web Design", "Data Visualization", "GIS"] },
        { label: 'Technologies', values: ["SvelteKit", "Mapbox", "Supabase", "D3"] },
    ];
</script>

<WorkProjectHeader title="Measuring Main Streets" year="2023–2025" href="https://measuring-main-streets.vercel.app/" {credits}>
    <img src={mms} alt="Measuring Main Streets preview" class="block w-full h-auto" />
</WorkProjectHeader>

<div class="flex flex-col items-center">
    <section class="prose w-full my-8 flex flex-col gap-16 md:max-w-200">
        <section id="overview">
            <h2>Overview</h2>

            <p>
                In my role at the Canadian Urban Institute, I was responsible
                for the development of the Measuring Main Streets platform, a
                part of the Research Knowledge Initiative program from Housing,
                Infrastructure and Communities Canada.
            </p>

            <p>
                I worked to architect the platform's structure, as well as
                decide on the core technologies used to develop and host the
                platform.
            </p>

            <p>
                Working with the wider team, I helped develop an interactive map
                of every main street across Canada, as well a set of interactive
                data visuzaliation tools, case studies and reports. I also
                worked with a graphic designer to develop a visual identity for
                the platform.
            </p>
        </section>


        <!-- <div id="solution" class="splash">
            <img src={mms} alt="mms-splash" />
        </div> -->
    </section>
</div>
