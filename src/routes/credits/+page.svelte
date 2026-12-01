<script>
    import { onMount } from "svelte";

    // Components
    import Card from "#lib/components/Card.svelte";
    import UserPill from "#lib/components/UserPill.svelte";
    import Icon from "#lib/components/Icon/Component.svelte";
</script>

<main>
    <h1>Credits</h1>

    <!-- user credits -->
    <p class="credits-delimiter">Contributors</p>
    <UserPill
        name="JeremyGamer13"
        color="#593900"
        src="/cc-assets/images/pfp.png"
        note="JeremyGamer13"
    />
    <p class="credits-delimiter">Sounds</p>
    <UserPill
        name="qubodup"
        color="#541116"
        src="https://freesound.org/data/avatars/71/71257_L.jpg"
        href="https://freesound.org/people/qubodup/"
        note="CC0 Sounds from freesound.org"
    />
    <UserPill
        name="SilverDubloons"
        color="#541116"
        src="https://freesound.org/data/avatars/15868/15868577_L.jpg"
        href="https://freesound.org/people/SilverDubloons/"
        note="CC0 Sounds from freesound.org"
    />
    <UserPill
        name="PenguinMod Sounds Library"
        color="#002e3d"
        src="/thirdparty/images/users/penguinmod_sounds.svg"
        href="https://studio.penguinmod.com/credits.html"
        note="PenguinMod project sounds"
    />
    <p class="credits-delimiter">Inspiration</p>
    <UserPill
        name="aster"
        color="#234725"
        src="https://tutel.page/avatar.png"
        href="https://tutel.page/"
        note="Absolutely stole your timezone clock"
    />
    <UserPill
        name="Gen1x"
        color="#3b2347"
        src="https://github.com/Gen1xLol.png"
        href="https://gen1x.imsogay.me/"
        note="Hey i wanna make a personal site too"
    />
    <UserPill
        name="devonSoft"
        color="#244a2b"
        src="/thirdparty/images/users/devonSoft.png"
        href="https://devonsoft.nekoweb.org/"
        note="Notifying about Goanna & Firefox debugging"
    />
    <!-- TODO: 0Greatness Webring -->
    <!-- <p class="credits-delimiter">Webrings (the rings of the web)</p>
    <UserPill
        name="Steve0Greatness"
        color="#12423c"
        src="https://github.com/Steve0Greatness.png"
        href="https://steve0greatness.nekoweb.org"
        note="0Greatness Webring"
    /> -->

    <!-- non users -->
    <br />
    <p class="credits-delimiter">Others</p>
    <Card color="#222">
        <p>
            Made with love
            <Icon style="font-size:small" filled={true}>favorite</Icon>
            using <a href="https://svelte.dev/" target="_blank">Svelte</a>
        </p>
        <p>
            Audio Visualizer powered by
            <a href="https://webamp.org/" target="_blank">Webamp</a>
            and
            <a href="https://butterchurnviz.com/" target="_blank">Butterchurn</a>.
        </p>
        <p>
            Sounds within PenguinMod playables may be from the PenguinMod sounds library,
            under the <a href="https://github.com/PenguinMod/PenguinMod-ObjectLibraries/blob/main/LICENSE" target="_blank">MIT license</a>.
        </p>
        <p>
            Walk-cycle animations are heavily based on BFDI walk-cycle animations
            by <a href="https://www.youtube.com/@BFDI" target="_blank">jacknjellify</a>.
        </p>
        <p>Individual project credits can be seen on their respective listings.</p>
        <br />
        <p>
            © 2026 JeremyGamer13 — 
            <a href="/caniuse">Licensing & Usage</a>
        </p>
        <p>
            Thanks for checking out my site! :)
        </p>
    </Card>
</main>

<style>
    main {
        width: calc(100% - 10% * 2);
        padding: 72px 10%;
    }
    main > h1 {
        font-size: 3em;
        text-align: center;
    }
    li {
        margin-block: 0.75em;
    }

    .credits-delimiter {
        opacity: 0.75;
        font-style: italic;
    }
</style>
