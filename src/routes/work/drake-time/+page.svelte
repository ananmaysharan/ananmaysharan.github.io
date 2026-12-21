<script>
    import drake from "#lib/assets/work/drake.webp";
    import WorkProjectHeader from "#lib/components/WorkProjectHeader.svelte";

</script>

<WorkProjectHeader title="Drake Time" year="2025" href="https://drake-time.vercel.app/">
    <img src={drake} alt="Drake Time preview" class="block w-full h-auto" />
</WorkProjectHeader>

<div class="flex flex-col items-center">
    <section class="prose w-full my-8 flex flex-col gap-16 md:max-w-200">
        <section id="overview">
            <h2>Overview</h2>

            <p>
                Drake Time is a web clock that tells the time in the style of Drake's timestamp record titles. It displays the current time and a visual of the Nothing Was The Same (2013) album cover. The background sky color changes depending on the time. Like many ideas, something similar had been done before: drakeweather.com (now inactive) was a website created over 10 years ago, by Tom Galle and Bob Jeusett. This project is slightly different in that it focuses on the time instead of the weather, but the concept of changing the album cover background is the same, so I wanted to acknowledge their work. See if you can find the easter eggs hidden in the clock using the Location Change and Time Travel features!
            </p>
        </section>
    </section>
</div>
