<script>
    import { page } from "$app/state";

    // Components
    import Footer from "$lib/components/Footer.svelte";
    import NavigationBar from "$lib/components/NavigationBar/Component.svelte";
    
    import stateApplication from '$lib/state/app.svelte.js';

    let props = $props();
</script>

<main>
    <div class="app-background"></div>
    {#if stateApplication.navigationBar}
        <NavigationBar />
        <div style="height:3rem;"></div>
    {/if}
    <div class="app-content" data-margin={stateApplication.navigationBar}>
        {@render props.children?.()}
        {#if stateApplication.footer}
            <Footer />
        {/if}
    </div>
</main>

<style>
    main {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;

        overflow: hidden;
    }
    .app-background {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        
        background: black;
        z-index: -999999;
    }
    .app-content {
        height: calc(100% - 3rem);
        overflow: auto;
    }
    .app-content[data-margin="false"] {
        height: calc(100%);
    }
</style>