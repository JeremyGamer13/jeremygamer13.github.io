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
    let pageMetadata = $derived({ ...(page?.data?.metadata || {}) });
    const absoluteUrl = (pathname) => {
        const urlObj = new URL(pathname, page.url.origin);
        return urlObj.href;
    };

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
            || page.url.pathname === "/skullsim"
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

<!-- SEO; pages can opt-in with +page.js -->
<svelte:head>
    <link rel="canonical" href={absoluteUrl(page.url.pathname)} />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="JeremyGamer13" />
    <meta property="og:url" content={absoluteUrl(page.url.pathname)} />
    <meta name="twitter:url" content={absoluteUrl(page.url.pathname)} />
    <meta name="twitter:card" content={pageMetadata.hrefImageCard ? "summary_large_image" : "summary"} />

    <link rel="icon" href={absoluteUrl(pageMetadata.hrefImageFavicon || "/favicon.png")} />
    <meta name="theme-color" content={pageMetadata.colorTheme || "#ffaa00"} />

    <title>{pageMetadata.title || "JeremyGamer13"}</title>
    <meta name="title" content={pageMetadata.title || "JeremyGamer13"} />
    <meta property="og:title" content={pageMetadata.title || "JeremyGamer13"} />
    <meta name="twitter:title" content={pageMetadata.title || "JeremyGamer13"} />
        
    {#if pageMetadata.description}
        <meta name="description" content={pageMetadata.description} />
        <meta property="og:description" content={pageMetadata.description} />
        <meta name="twitter:description" content={pageMetadata.description} />
    {/if}
    {#if pageMetadata.hrefImageCard}
        <meta property="og:image" content={absoluteUrl(pageMetadata.hrefImageCard)} />
		<meta name="twitter:image" content={absoluteUrl(pageMetadata.hrefImageCard)} />
    {/if}

    {#if pageMetadata.hrefDiscordComponent}
        <link rel="discord:component-embed" type="application/json" href={absoluteUrl(pageMetadata.hrefDiscordComponent)} />
    {/if}
</svelte:head>
<!-- the actual page -->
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
        <div class="page-content">
            {@render props.children?.()}
        </div>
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
        
        display: flex;
        flex-direction: column;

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

    /* DISCLOSURE: used an llm to fix footer garbage because i couldn't figure out what was wrong */
    .app-content {
        min-height: 0;

        display: flex;
        flex-direction: column;
        flex: 1;

        overflow: auto;
    }
    .page-content {
        flex: 1 0 auto;
    }
</style>
