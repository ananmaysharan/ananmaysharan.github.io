<script>
    import adaptive from "#lib/assets/work/splash/adaptive-splash.webp";
    import WorkProjectHeader from "#lib/components/WorkProjectHeader.svelte";

    const credits = [
        { label: 'Role', values: ["Web Developer"] },
        { label: 'Timeline', values: ["2023"] },
        { label: 'Skills', values: ["Data Visualization"] },
        { label: 'Technologies', values: ["Plotly Dash", "Python (Pandas)", "Render"] },
    ];
</script>

<WorkProjectHeader title="Adaptive Artifacts" year="2023" href="https://adaptive-artifacts.onrender.com/" {credits}>
    <img src={adaptive} alt="Adaptive Artifacts preview" class="block w-full h-auto" />
</WorkProjectHeader>

<div class="flex flex-col items-center">
    <section class="prose w-full my-8 flex flex-col gap-16 md:max-w-200">
        <section id="overview">
            <h2>Overview</h2>

            <p>
                As part of my internship with The Bentway, I worked on an interactive data dashboard that displays data collected by 4 weather stations as part of Adaptive Artifacts, an installation at The Bentway. It is a research project investigating the way computers, natural systems and fabrication processes can work together to create welcoming and inspiring spaces that are highly adaptive, responsive and resilient.
            </p>

            <p>
                Note: The Render instance takes a little time to spin up on first load, so open the project in a new tab or browse my other projects!
            </p>
        </section>
    </section>
</div>
