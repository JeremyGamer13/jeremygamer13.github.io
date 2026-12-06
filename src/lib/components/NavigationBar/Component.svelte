<script>
    import { onMount } from 'svelte';
    import { afterNavigate } from '$app/navigation';

    // Components
    import Icon from "#lib/components/Icon/Component.svelte";
    import NavigationButton from "#lib/components/NavigationBar/Button.svelte";

    import stateApplication from '#lib/state/app.svelte.js';
    
    let props = $props();
    let navigationMenuOpen = $derived(stateApplication.navigationMenu);
    const openNavigationMenu = () => {
        navigationMenuOpen = true;
    };
    const closeNavigationMenu = () => {
        navigationMenuOpen = false;
    };

    const toggleNavigationMenu = () => {
        if (navigationMenuOpen) {
            return closeNavigationMenu();
        }
        openNavigationMenu();
    };
    afterNavigate((navigation) => {
        if (navigation.shallow) return;
        
        const destination = navigation.to?.url;
        if (!destination) return;
        closeNavigationMenu();
    });
</script>

<div class="navigation-bar">
    <div class="navigation-bar-left">
        <NavigationButton onclick={toggleNavigationMenu}>
            <Icon>menu</Icon>
        </NavigationButton>
        <NavigationButton href="/">
            <img
                src="/favicon.png"
                alt="Home"
                style="height:calc(3rem - 4px)"
            />
        </NavigationButton>

        <NavigationButton data-collapse="true" href="https://github.com/JeremyGamer13" target="_blank">
            <span class="navigation-button-text">GitHub</span>
        </NavigationButton>
        <NavigationButton data-collapse="true" href="https://www.youtube.com/@JeremyGamer13" target="_blank">
            <span class="navigation-button-text">YouTube</span>
        </NavigationButton>
        <NavigationButton data-collapse="true" href="https://discord.com/users/462098932571308033" target="_blank">
            <span class="navigation-button-text">Discord</span>
        </NavigationButton>
    </div>
    <div class="navigation-bar-right">
        <NavigationButton data-collapse="true" href="/achievements">
            <span class="navigation-button-text">Achievements</span>
        </NavigationButton>
    </div>
</div>
<!-- svelte-ignore a11y_no_static_element_interactions -->
<!-- svelte-ignore a11y_click_events_have_key_events -->
<div
    class="navigation-menu-backing"
    data-visible={navigationMenuOpen}
    onclick={closeNavigationMenu}
></div>
<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<div
    class="navigation-menu"
    tabindex={navigationMenuOpen ? "0" : "-1"}
    data-visible={navigationMenuOpen}
>
    <!-- Pages -->
    <p class="navigation-menu-title">Pages</p>
    <NavigationButton
        href="/"
        tabindex={navigationMenuOpen ? "0" : "-1"}
        data-navigationmenu-button={true}
        data-navigationmenu-separated={true}
    >
        <span class="navigation-button-text">Home</span>
    </NavigationButton>
    <NavigationButton
        href="/about"
        tabindex={navigationMenuOpen ? "0" : "-1"}
        data-navigationmenu-button={true}
    >
        <span class="navigation-button-text">About Me</span>
    </NavigationButton>
    <NavigationButton
        href="/caniuse"
        tabindex={navigationMenuOpen ? "0" : "-1"}
        data-navigationmenu-button={true}
    >
        <span class="navigation-button-text">Can I Use</span>
    </NavigationButton>
    <NavigationButton
        href="/achievements"
        tabindex={navigationMenuOpen ? "0" : "-1"}
        data-navigationmenu-button={true}
    >
        <span class="navigation-button-text">Achievements</span>
    </NavigationButton>
    
    <!-- Projects -->
    <br />
    <p class="navigation-menu-title">Projects</p>
    <NavigationButton
        href="/projects/walls"
        tabindex={navigationMenuOpen ? "0" : "-1"}
        data-navigationmenu-separated={true}
        data-navigationmenu-button={true}
    >
        <span class="navigation-button-text">WALLS</span>
    </NavigationButton>
    <NavigationButton
        href="/projects/exboss"
        tabindex={navigationMenuOpen ? "0" : "-1"}
        data-navigationmenu-button={true}
    >
        <span class="navigation-button-text">E.X. Boss</span>
    </NavigationButton>
    <NavigationButton
        href="/projects/finalprototype"
        tabindex={navigationMenuOpen ? "0" : "-1"}
        data-navigationmenu-button={true}
    >
        <span class="navigation-button-text">Final Prototype</span>
    </NavigationButton>
    <NavigationButton
        href="/projects/megashowdown"
        tabindex={navigationMenuOpen ? "0" : "-1"}
        data-navigationmenu-button={true}
    >
        <span class="navigation-button-text">Mega Showdown</span>
    </NavigationButton>
    
    <!-- Socials -->
    <br />
    <p class="navigation-menu-title">Socials</p>
    <NavigationButton
        href="https://github.com/JeremyGamer13"
        target="_blank"
        tabindex={navigationMenuOpen ? "0" : "-1"}
        data-navigationmenu-button={true}
        data-navigationmenu-separated={true}
    >
        <span class="navigation-button-text">GitHub</span>
        <Icon>open_in_new</Icon>
    </NavigationButton>
    <NavigationButton
        href="https://youtube.com/@JeremyGamer13"
        target="_blank"
        tabindex={navigationMenuOpen ? "0" : "-1"}
        data-navigationmenu-button={true}
    >
        <span class="navigation-button-text">YouTube</span>
        <Icon>open_in_new</Icon>
    </NavigationButton>
    <NavigationButton
        href="https://discord.com/users/462098932571308033"
        target="_blank"
        tabindex={navigationMenuOpen ? "0" : "-1"}
        data-navigationmenu-button={true}
    >
        <span class="navigation-button-text">Discord</span>
        <Icon>open_in_new</Icon>
    </NavigationButton>
    <NavigationButton
        href="https://www.roblox.com/users/92780775/profile"
        target="_blank"
        tabindex={navigationMenuOpen ? "0" : "-1"}
        data-navigationmenu-button={true}
    >
        <span class="navigation-button-text">Roblox</span>
        <Icon>open_in_new</Icon>
    </NavigationButton>
    <NavigationButton
        href="/socials"
        tabindex={navigationMenuOpen ? "0" : "-1"}
        data-navigationmenu-button={true}
    >
        <span class="navigation-button-text">(more...)</span>
    </NavigationButton>
</div>

<style>
    .navigation-bar {
        position: fixed;
        left: 0;
        top: 0;
        width: calc(100% - 8px);
        height: calc(3rem);
        padding: 0 4px;

        display: flex;
        align-items: center;
        justify-content: space-between;

        background: #111;
        overflow: hidden;

        z-index: 999999;
    }
    .navigation-bar-left,
    .navigation-bar-right {
        height: 100%;
        
        display: flex;
        align-items: center;
    }
    .navigation-button-text {
        padding: 0 8px;

        font-weight: bold;
        font-size: 15px;
    }
    @media screen and (max-width: 600px) {
        .navigation-bar :global(button[data-collapse="true"]) {
            display: none;
        }
    }

    .navigation-menu-backing {
        position: fixed;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;

        background: transparent;

        transition-duration: 0.25s;
        transition-property: background;
        pointer-events: none;
        user-select: none;
        z-index: 999990;
    }
    .navigation-menu-backing[data-visible="true"] {
        background: rgba(0, 0, 0, 0.5);

        pointer-events: initial;
    }

    .navigation-menu {
        position: fixed;
        top: 0;
        width: 356px;
        height: calc(100% - 3rem);
        margin-top: 3rem;

        background: #ffaa00;
        overflow-x: hidden;
        overflow-y: auto;
        
        z-index: 999995;
    }
    .navigation-menu[data-visible="false"] {
        left: -356px;
        transition: 0.25s;

        pointer-events: none;
        user-select: none;
    }
    .navigation-menu[data-visible="true"] {
        left: 0;
        transition: 0.25s;
    }
    @media screen and (max-width: 600px) {
        .navigation-menu {
            width: 100%;
        }
        .navigation-menu[data-visible="false"] {
            left: -100%;
        }
    }

    .navigation-menu-title {
        margin-block: 0;
        padding: 4px 4px;

        font-weight: bold;
        font-style: italic;
        opacity: 0.75;

        user-select: none;
    }
    
    .navigation-menu :global(button[data-navigationmenu-button="true"]) {
        width: 100%;
        height: 48px;
        border-bottom: 1px solid rgba(255, 72, 0, 0.5);
        
        text-align: left;
        justify-content: flex-start;
    }
    .navigation-menu :global(button[data-navigationmenu-separated="true"]) {
        border-top: 1px solid rgba(255, 72, 0, 0.5);
    }
    .navigation-menu :global(button[data-navigationmenu-button="true"] div) {
        width: calc(100% - 16px);

        border-radius: 8px;
    }
</style>
