<script>
    import { page } from "$app/state";
    import { beforeNavigate } from '$app/navigation';

    // Components
    import Footer from "#lib/components/Footer.svelte";
    import AchievementDisplay from "#lib/components/Achievement/AchievementDisplay.svelte";
    import NavigationBar from "#lib/components/NavigationBar/Component.svelte";
    import NavigationBarLegacy from "#lib/components/NavigationBar/Legacy.svelte";

    import { consumeFullReload } from '#lib/resources/navigation-reload.js';
    
    import stateLegacy from '#lib/state/legacy.svelte.js';
    import stateApplication from '#lib/state/app.svelte.js';
    
    import StoreSettings from "#lib/stores/settings.js";

    let props = $props();

    // some pages should avoid rendering the navbar & footer like Seecrets eyes emoji
    let navigationBar = $state(true);
    let footer = $state(true);
    let achievementDisplay = $state(true);
    const rerenderElements = () => {
        navigationBar = true;
        footer = true;
        achievementDisplay = true;
        if (page.status === 500) {
            navigationBar = false;
            footer = false;
            achievementDisplay = false;
        }
        if (
            page.error
            || page.url.pathname === "/achievements"
        ) {
            footer = false;
        }

        if (
            page.url.pathname === "/terms"
            || page.url.pathname === "/privacy"
            || page.url.pathname === "/disclaimer"
        ) {
            achievementDisplay = false;
        }
        
        // secrets & games
        if (
            page.url.pathname === "/secret"
            || page.url.pathname === "/puzzle"
            || page.url.pathname === "/nerd"
            || page.url.pathname === "/cheese"
            || page.url.pathname === "/prism"
            || page.url.pathname === "/oracle"
            || page.url.pathname === "/finky"
            || page.url.pathname === "/banana"
            || page.url.pathname === "/sleep"
            || page.url.pathname === "/too shy"
            || page.url.pathname === "/too%20shy"
            || page.url.pathname === "/epicfood"
        ) {
            navigationBar = false;
            footer = false;
        }
    };
    rerenderElements();
    $effect(() => rerenderElements());
    
    // full reload if SPA is borked by effects or other stuff
    // DISCLOSURE: ai generate
    beforeNavigate((navigation) => {
        // NOTE: shallow doesnt replace the page
        if (navigation.shallow) return;
        
        const destination = navigation.to?.url;
        if (!destination) return;
        if (!consumeFullReload()) return;
        window.location.assign(destination.href);
    });
</script>

<main data-legacy={stateLegacy.enabled}>
    <div class="app-background"></div>
    {#if navigationBar}
        {#if !stateLegacy.navigationBar}
            <NavigationBar />
            <div style="height:3rem;"></div>
        {:else}
            <NavigationBarLegacy />
            <div style="height:64px;"></div>
        {/if}
    {/if}

    {#if achievementDisplay}
        <AchievementDisplay />
    {/if}
    <div class="app-content" data-margin={navigationBar} data-margin-legacy={navigationBar && stateLegacy.navigationBar}>
        {@render props.children?.()}
        {#if footer}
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
    main[data-legacy="true"] .app-background {
        background: rgb(20, 20, 20);
    }

    .app-content {
        height: calc(100% - 3rem);
        overflow: auto;
    }
    .app-content[data-margin-legacy="true"] {
        height: calc(100% - 64px);
    }
    .app-content[data-margin="false"] {
        height: calc(100%);
    }
</style>
