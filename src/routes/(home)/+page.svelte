<script>
    import { onMount } from "svelte";

    // Components
    import Card from "$lib/components/Card.svelte";
    import Icon from "$lib/components/Icon/Component.svelte";
    import ClockJeremy from "$lib/components/ClockJeremy.svelte";
    import Webamp from "$lib/components/Webamp/Component.svelte";

    // webamp display
    let webampDisplay = $state(false);
    let webampSong = $state("");
    const webampToggle = () => {
        const songs = [
            "/cc-assets/audio/music/bringitdown.mp3",
            "/cc-assets/audio/music/deaththeme.mp3",
            "/cc-assets/audio/music/hardmode.mp3",
            "/cc-assets/audio/music/hubroom.mp3",
        ];

        webampSong = songs[Math.floor(Math.random() * songs.length)];
        webampDisplay = !webampDisplay;
    };
</script>

<div class="section-background">
    {#if webampDisplay}
        <Webamp src={webampSong} />
    {:else}
        <img
            class="section-background-image"
            src="/cc-assets/images/background.png"
            alt="Background"
            loading="lazy"
        />
    {/if}
</div>
<main>
    <div class="section-intro">
        <div class="section-intro-content">
            <!-- svelte-ignore a11y_img_redundant_alt -->
            <div class="section-intro-content-header">
                <img
                    class="section-intro-content-pfp"
                    src="/cc-assets/images/pfp.png"
                    alt="Profile Picture of JeremyGamer13"
                    loading="lazy"
                />
                <h1 class="section-intro-content-username">JeremyGamer13</h1>
                <button
                    onclick={webampToggle}
                    class="section-intro-content-music"
                >
                    <Icon>{!webampDisplay ? "music_note" : "music_off"}</Icon>
                </button>
            </div>
            <p>
                My name is <b>Jeremy</b>. I am a male <b>(he/him)</b>.
                I'm a software, game, and web developer who knows JavaScript,
                Lua, C#, and Python.
            </p>
            <div class="section-intro-content-socials">
                <!-- deco -->
                <div class="section-intro-content-socials-decoration-start"></div>
                <div class="section-intro-content-socials-decoration-end"></div>

                <!-- socialButtons -->
                <div class="section-intro-content-socials-buttons">
                    {#snippet socialButton(name, href)}
                        <a href={href} target="_blank" class="section-intro-content-socials-link">
                            <button>
                                <img
                                    src={`thirdparty/logos/${name.toLowerCase()}.svg`}
                                    alt={name}
                                    draggable="false"
                                />
                            </button>
                        </a>
                    {/snippet}

                    {@render socialButton("YouTube", "https://youtube.com/@JeremyGamer13")}
                    {@render socialButton("GitHub", "https://github.com/JeremyGamer13")}
                    {@render socialButton("Discord", "https://discord.com/users/462098932571308033")}
                    {@render socialButton("ROBLOX", "https://www.roblox.com/users/92780775/profile")}
                </div>
            </div>
            <p>
                My <b>timezone</b> is <b>MST (MT / Mountain Time)</b>. This means
                <i>my clock</i> and <i>your clock</i> may be <b>different from each other!</b>
                To compare below:
            </p>
            <ClockJeremy />
            <p style="text-align:center;">
                <a href="/about"><b>Learn more about me</b></a>
            </p>
        </div>
    </div>

    <h1 style="text-align:center;font-size: 3rem">Projects</h1>
    <p>Todo</p>

    <br />
    <p>See my code for this site on <a href="https://github.com/JeremyGamer13/jeremygamer13">GitHub</a></p>
</main>

<style>
    .section-background {
        position: fixed;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        
        z-index: -1;
        pointer-events: none;
        user-select: none;
    }
    .section-background-image {
        width: 100%;
        height: 100%;

        filter: blur(24px);
        object-fit: cover;
    }
    .section-background :global([data-webamp="true"]) {
        width: 100%;
        height: 100%;

        filter: blur(8px) brightness(1.2);
    }

    main {
        position: relative;
    }
    .section-intro {
        position: relative;
        width: 100%;

        display: flex;
        flex-direction: column;
        align-items: center;

        overflow: hidden;
    }
    .section-intro-content {
        width: 70%;
        padding: 48px 96px;
        padding-bottom: 0;
        border-left: 4px solid #444;
        border-right: 4px solid #444;

        background: #111111e5;
    }
    .section-intro-content-header {
        display: flex;
        flex-direction: row;
        align-items: center;

        font-size: 32px;
    }
    .section-intro-content-pfp {
        height: 4em;
        border-radius: 2026px;
        margin-right: 8px;
    }

    .section-intro-content-username {
        color: white;
        background: linear-gradient(180deg, #ffe600, #ff6600);
        background-size: 100% 300%;
        background-clip: text;
        -webkit-background-clip: text;
        
        animation-name: username-gradient;
        animation-duration: 1s;
        animation-timing-function: ease;
        animation-iteration-count: infinite;

        transition-duration: 0.125s;
        transition-property: color;
    }
    .section-intro-content-username:hover {
        color: transparent;
    }
    .section-intro-content-username:active {
        color: white;
    }
    @keyframes username-gradient {
        0% { background-position: 0% 0%; }
        50% { background-position: 0% 50%; }
        100% { background-position: 0% 0%; }
    }

    .section-intro-content-socials {
        position: relative;
        width: 100%;
    }
    .section-intro-content-socials-buttons {
        position: relative;
        width: 100%;
        
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;

        overflow: hidden;
    }
    .section-intro-content-socials-decoration-start,
    .section-intro-content-socials-decoration-end {
        position: absolute;
        width: 12px;
        height: calc(25% - 2px);
        top: calc(75% / 2);

        border: 1px solid #ffffff77;
        background: transparent;

        pointer-events: none;
        user-select: none;
    }
    .section-intro-content-socials-decoration-start {
        left: -1px;
        border-right: 0;

        border-top-left-radius: 2px;
        border-bottom-left-radius: 2px;
    }
    .section-intro-content-socials-decoration-end {
        right: -1px;
        border-left: 0;
        
        border-top-right-radius: 2px;
        border-bottom-right-radius: 2px;
    }
    .section-intro-content-socials-link {
        position: relative;
        display: block;
        width: 128px;
        height: 128px;
        padding: 16px;
        margin: 0 16px;

        border: 1px solid white;
        border-radius: 8px;

        cursor: pointer;
    }
    .section-intro-content-socials-link button {
        width: 100%;
        height: 100%;
        padding: 0;
        border: 0;
        margin: 0;
        
        background: transparent;
        outline: unset;

        cursor: inherit;
    }
    .section-intro-content-socials-link img {
        width: 100%;
        height: 100%;
        
        object-fit: contain;
    }
    .section-intro-content-socials-link button:active img {
        filter: brightness(0.5);
    }
    .section-intro-content-socials-link:first-of-type::before,
    .section-intro-content-socials-link:last-of-type::after {
        position: absolute;
        top: 50%;
        width: 100vw;
        height: 1px;
        
        content: "";
        background: #ffffff77;
    }
    .section-intro-content-socials-link:first-of-type::before {
        right: calc(100% + 8px);
    }
    .section-intro-content-socials-link:last-of-type::after {
        left: calc(100% + 8px);
    }
    
    .section-intro-content-music {
        width: 3.5em;
        height: 3.5em;
        margin-left: 8px;

        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;

        color: black;
        background: #ffaa00;
        border: 1px solid rgba(0, 0, 0, 0.5);
        border-radius: 2026px;
        
        cursor: pointer;
    }
    .section-intro-content-music:active {
        filter: brightness(0.8);
    }
</style>