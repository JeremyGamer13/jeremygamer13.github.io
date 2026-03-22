<script>
    import { onMount } from 'svelte';

    // Components
    import Icon from "$lib/Icon/Component.svelte";
    import NavigationButton from "$lib/NavigationBar/Button.svelte";

    import stateApplication from '$lib/state/app.svelte.js';
    
    let props = $props();
</script>

<div class="navigation-bar">
    <NavigationButton>
        <Icon>menu</Icon>
    </NavigationButton>
    <NavigationButton href="/">
        <img
            src="/favicon.png"
            alt="Home"
            style="height:calc(3rem - 4px)"
        />
    </NavigationButton>
</div>

<style>
    .navigation-bar {
        position: fixed;
        left: 0;
        top: 0;
        width: 100%;
        height: 3rem;
        padding: 0 4px;

        display: flex;
        align-items: center;

        background: #111;
        overflow: hidden;

        z-index: 999999;
    }
</style>