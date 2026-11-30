<script>
    // Components
    import GameCard from "#lib/components/GameCard.svelte";

    let gameReady = $state(false);
</script>

<svelte:head>
    <title>epic food simulator</title>
</svelte:head>
<main data-card={!gameReady}>
    {#if !gameReady}
        <GameCard
            title="epic food simulator"
            thumbnail="/assets/images/projects/thumbnails/epicfood.png"
            onplay={() => { gameReady = true; }}
        />
    {:else}
        <iframe
            src="/assets/playable/epicfood/index.html"
            title="epic food simulator"
        ></iframe>
    {/if}
</main>

<style>
    main {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;

        background: #01a751;
        overflow: hidden;
    }
    main[data-card="true"] {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        
        overflow: auto;
    }
    iframe {
        width: 100%;
        height: 100%;
        border: 0;
        margin: 0;
        padding: 0;
    }
</style>
