<script>
    // Components
    import TabHolder from "#lib/components/TabHolder.svelte";

    import Intro from "./intro.svx";
    import Dev from "./dev.svx";
    import DevSewers from "./dev-sewers.svx";
</script>

<TabHolder slug={"tab"}>
    {#snippet swapIntro()}
        Introduction
    {/snippet}
    {#snippet swapDev()}
        Development
    {/snippet}
    {#snippet swapDevSewers()}
        Development (The Sewers)
    {/snippet}
    {#snippet holderIntro()}
        <Intro />
    {/snippet}
    {#snippet holderDev()}
        <Dev />
    {/snippet}
    {#snippet holderDevSewers()}
        <DevSewers />
    {/snippet}
</TabHolder>
