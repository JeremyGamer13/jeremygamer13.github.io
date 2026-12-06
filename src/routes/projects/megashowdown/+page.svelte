<script>
    // Components
    import TabHolder from "#lib/components/TabHolder.svelte";

    import Intro from "./intro.svx";
    import Media from "./media.svx";
    import Cast from "./cast.svx";
</script>

<TabHolder slug={"tab"}>
    {#snippet swapIntro()}
        Introduction
    {/snippet}
    {#snippet swapMedia()}
        Media listing
    {/snippet}
    {#snippet swapCast()}
        The Cast
    {/snippet}
    {#snippet holderIntro()}
        <Intro />
    {/snippet}
    {#snippet holderMedia()}
        <Media />
    {/snippet}
    {#snippet holderCast()}
        <Cast />
    {/snippet}
</TabHolder>
