<script>
    // Components
    import Lottie from "#lib/components/Lottie.svelte";

    const props = $props();
</script>

<div class="container">
    {#if !props.img}
        <Lottie src={props.src} autoplay />
    {:else}
        <img src={props.src} alt="Cast member" />
    {/if}
    {@render props.children?.()}
</div>

<style>
    .container {
        display: flex;
        align-items: center;
    }
    .container > :global([data-lottie="true"]) {
        width: 64px;
        height: 64px;
        margin-right: 0.5em;
    }
    .container > img {
        width: 64px;
        height: 64px;
        margin-right: 0.5em;
        
        object-fit: contain;
    }
</style>
