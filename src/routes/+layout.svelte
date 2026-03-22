<script>
    import { page } from "$app/state";

    // Components
    import NavigationBar from "$lib/NavigationBar/Component.svelte";
    import NavigationMargin from "$lib/NavigationBar/Margin.svelte";
    
    import stateApplication from '$lib/state/app.svelte.js';

    let props = $props();
</script>

<main>
    {#if stateApplication.navigationBar}
        <NavigationBar />
        <NavigationMargin />
    {/if}
    {@render props.children?.()}
</main>

<style>
    main {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;

        background: black;
    }
</style>