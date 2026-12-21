<script>
    import opinion from "#lib/assets/work/splash/opinion-splash.webp";
    import WorkProjectHeader from "#lib/components/WorkProjectHeader.svelte";

</script>

<WorkProjectHeader title="Opinion Generator" year="2024" href="https://ananmaysharan.github.io/opinion-generator/">
    <img src={opinion} alt="Opinion Generator preview" class="block w-full h-auto" />
</WorkProjectHeader>

<div class="flex flex-col items-center">
    <section class="prose w-full my-8 flex flex-col gap-16 md:max-w-200">
        <section id="overview">
            <h2>Overview</h2>

            <p>
                A project inspired by some funny tweets that allows people to generate their own NYT Opinion headlines. Allowed me to experiment with using the canvas2html library.
            </p>
        </section>
    </section>
</div>
