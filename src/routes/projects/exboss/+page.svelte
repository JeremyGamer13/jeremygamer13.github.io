<script>
    // Components
    import TabHolder from "#lib/components/TabHolder.svelte";

    import Intro from "./intro.svx";
    import Proto from "./proto.svx";
    import DevProto from "./dev-proto.svx";
</script>

<TabHolder slug={"tab"}>
    {#snippet swapIntro()}
        Introduction
    {/snippet}
    {#snippet swapProto()}
        Prototype
    {/snippet}
    <!-- {#snippet swapDevProto()}
        Development (Prototype)
    {/snippet} -->
    {#snippet holderIntro()}
        <Intro />
    {/snippet}
    {#snippet holderProto()}
        <Proto />
    {/snippet}
    <!-- {#snippet holderDevProto()}
        <DevProto />
    {/snippet} -->
</TabHolder>
