<script>
    // Components
    import TabHolder from "#lib/components/TabHolder.svelte";

    import Intro from "./intro.svx";
</script>

<TabHolder>
    {#snippet swapIntro()}
        Introduction
    {/snippet}
    {#snippet swapDev()}
        Development
    {/snippet}
    {#snippet holderIntro()}
        <Intro />
    {/snippet}
    {#snippet holderDev()}
        <h1>Development</h1>
        <h1>There will be information here soon!</h1>
    {/snippet}
</TabHolder>
