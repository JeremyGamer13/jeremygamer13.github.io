<script>
    import { onMount, tick } from "svelte";

    // Components
    import Card from "#lib/components/Card.svelte";
    import Lottie from "#lib/components/Lottie.svelte";
    import Project from "#lib/components/Project.svelte";
    import Icon from "#lib/components/Icon/Component.svelte";
    import Webamp from "#lib/components/Webamp/Component.svelte";
    import ClockJeremy from "#lib/components/ClockJeremy.svelte";

    import EffectHandler from "#lib/resources/effects.js";
    import { requireFullReload } from '#lib/resources/navigation-reload.js';
    import AchievementHandler from "#lib/resources/achievements/achievement-handler.js";
    
    import stateLegacy from '#lib/state/legacy.svelte.js';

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

    // projects
    let showingToggle = $state("active");
    let showingText = $state("Active Projects");
    const showingSwitch = (newToggle) => {
        showingToggle = newToggle;
        switch (showingToggle) {
            case "active":
                showingText = "Active Projects";
                break;
            case "artifacts":
                showingText = "Artifacts";
                break;
            case "dead":
                showingText = "Dead/Complete Projects";
                break;
            case "graveyard":
                showingText = "Graveyard";
                break;
            default:
                showingText = "All Creations";
                break;
        }
    };

    // fun buttons
    let funLegacyApplied = $state(false);
    const funBloomApply = async () => {
        EffectHandler.pulsate();
        EffectHandler.bloomStdDeviation += 4;
        EffectHandler.bloomAdditive += 0.5;
        await AchievementHandler.awardAchievement("bloom");
    };
    const funLegacyApply = async () => {
        requireFullReload();
        funLegacyApplied = true;
        stateLegacy.enabled = true;
        stateLegacy.navigationBar = true;
        await AchievementHandler.awardAchievement("legacy");
    };

    // running jeremy
    /** @type {HTMLButtonElement} */
    let jeremyButton = null;
    let jeremyRunning = $state(true);
    let jeremyPosition = $state(false);
    const jeremyTrip = async () => {
        if (!jeremyRunning) return;
        jeremyRunning = false;

        // get the position we are at in the animation & make it scale too width
        const rect = jeremyButton.getBoundingClientRect();
        const pageWidth = document.documentElement.clientWidth;
        const leftPercentage = (rect.left / pageWidth) * 100;
        jeremyButton.style.left = `${leftPercentage}%`;
        jeremyPosition = true;
        
        // throw him forwards
        tick().then(() => {
            jeremyButton.animate([
                { left: `${leftPercentage}%` },
                { left: `${leftPercentage + 12}%` },
            ], {
                duration: 300,
                easing: "ease-out",
                fill: "forwards",
            });
        });

        // reward
        await AchievementHandler.awardAchievement("tripped");
    };
</script>

<!-- background -->
<div class="section-background">
    {#if webampDisplay}
        <Webamp src={webampSong} />
    {:else if !funLegacyApplied}
        <img
            class="section-background-image"
            src="/cc-assets/images/background.png"
            alt="Background"
            loading="lazy"
        />
    {/if}
</div>
<!-- intro segment -->
<div class="section-intro">
    {#if funLegacyApplied}
        <h1 style="font-size:400%;margin-top:64px;">Welcome</h1>
    {/if}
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
                        <img
                            src={`thirdparty/images/logos/${name.toLowerCase()}.svg`}
                            alt={name}
                            draggable="false"
                        />
                    </a>
                {/snippet}

                {@render socialButton("YouTube", "https://youtube.com/@JeremyGamer13")}
                {@render socialButton("GitHub", "https://github.com/JeremyGamer13")}
                {@render socialButton("Discord", "https://discord.com/users/462098932571308033")}
                {@render socialButton("Roblox", "https://www.roblox.com/users/92780775/profile")}
            </div>
        </div>
        <p>
            My <b>timezone</b> is <b>MST (MT / Mountain Time)</b>. This means
            <i>my clock</i> and <i>your clock</i> may be <b>different from each other!</b>
            To compare below:
        </p>
        <ClockJeremy />
        {#if funLegacyApplied}
            <p>if you ever get the chance, dont type <span class="hint">banana</span>! (worst mistake ever)</p>
        {/if}
        <p style="text-align:center;">
            <button class="section-intro-content-modifier" onclick={funBloomApply}>✨</button>
            <button class="section-intro-content-modifier" onclick={funLegacyApply}>🏛️</button>
            ・
            <a href="/caniuse"><b>Can I Use</b></a>
            ・
            <a href="/about"><b>Learn more about me</b></a>
            ・
            <a href="/walloffame"><b>Wall of Fame</b></a>
            ・
            <a href="/socials"><b>More Socials</b></a>
        </p>
    </div>
</div>
<!-- projects -->
<h1 class="section-header" style="margin-block-end: 8px;">
    {showingText}
</h1>
<div class="section-projects">
    <div class="section-projects-switcher">
        <button onclick={() => showingSwitch("all")} style="background: #ffaa00;">
            All Creations
        </button>
        <button onclick={() => showingSwitch("active")} style="background: #5cd12a;">
            Active Projects
        </button>
        <button onclick={() => showingSwitch("artifacts")} style="background: dodgerblue;">
            Artifacts
        </button>
        <button onclick={() => showingSwitch("dead")} style="background: #ba3a1a;">
            Dead/Complete Projects
        </button>
        <button onclick={() => showingSwitch("graveyard")} style="background: #888888;">
            Graveyard
        </button>
    </div>
    <div class="section-projects-content">
        {#if showingToggle === "all" || showingToggle === "active"}
            <!-- TODO: Clamp -->
            <!-- TODO: Quoton -->
            <!-- TODO: Jeremy Stream Bot -->
            <Project
                title="WALLS"
                thumbnail="/cc-assets/images/projects/thumbnails/walls.png"
                icon="/cc-assets/images/projects/icons/walls.png"
                href="/projects/walls"
                color="rgb(58, 30, 0)"
            >
                <p>
                    A Roblox game where you travel through a facility filled with
                    characters created for horror experiences that try to attack you.
                </p>
            </Project>
            <Project
                title="PenguinMod"
                thumbnail="/thirdparty/images/projects/thumbnails/penguinmod.png"
                icon="https://penguinmod.com/favicon.svg"
                href="https://penguinmod.com/"
                target="_blank"
                color="#002e3d"
            >
                <p>
                    An expanded version of Scratch with tons of new features and updates.
                </p>
            </Project>
            <Project
                title="E.X. Boss"
                thumbnail="/cc-assets/images/projects/thumbnails/exboss.png"
                icon="/cc-assets/images/projects/icons/exboss.png"
                href="/projects/exboss"
                color="#450061"
            >
                <p>
                    A game of battling constant enemies and defeating bosses as the game gets harder and harder.
                </p>
            </Project>
            <Project
                title="Final Prototype"
                thumbnail="/cc-assets/images/projects/thumbnails/finalprototype.png"
                href="/projects/finalprototype"
                color="#184f3e"
            >
                <p>
                    An RPG-like game with a distinctive battle system and characters.
                </p>
            </Project>
            <Project
                title="A-90"
                thumbnail="/thirdparty/images/projects/thumbnails/a90.png"
                icon="/thirdparty/images/projects/icons/a90.png"
                href="https://github.com/JeremyGamer13/A90/releases"
                target="_blank"
                color="#851010"
            >
                <p>
                    Based around A-90 from Roblox DOORS, this unofficial program brings his behavior to Windows
                    and attacks you as you use your computer.
                </p>
            </Project>
        {/if}
        {#if showingToggle === "all" || showingToggle === "artifacts"}
            <Project
                title="epic food simulator"
                thumbnail="/assets/images/projects/thumbnails/epicfood.png"
                href="/epicfood"
                color="#003b1c"
            >
                <p>
                    was a rushed school project BUT now its a COMPLETE little minigame
                </p>
            </Project>
            <Project
                title="goober drawing"
                thumbnail="/assets/images/projects/thumbnails/gooberdrawing.png"
                href="https://goober-drawing.vercel.app/"
                target="_blank"
                color="#003d54"
            >
                <p>
                    drawing!!!!!!! in html
                </p>
            </Project>
        {/if}
        {#if showingToggle === "all" || showingToggle === "dead"}
            <Project
                title="Baller Battle"
                thumbnail="/cc-assets/images/projects/thumbnails/ballerbattle.webp"
                icon="/assets/images/projects/icons/ballerbattle.png"
                href="https://www.roblox.com/games/11330719361/Baller-Battle"
                target="_blank"
                color="#851010"
            >
                <p>
                    Inspired by the "Roblox Baller" meme in October 2022, Baller Battle
                    was an experimental "trend-chasing" game made to play with multiplayer
                    features on Roblox.
                </p>
            </Project>
            <Project
                title="E.G.M."
                thumbnail="/thirdparty/images/projects/thumbnails/epicgamerminigames.webp"
                href="https://www.roblox.com/games/8919365057/Epic-Gamer-Minigames"
                target="_blank"
                color="#491E00"
            >
                <p>
                    Inspired by "Epic Minigames" on Roblox, Epic Gamer Minigames was my own
                    fun minigame set to play with friends.
                </p>
            </Project>
            <Project
                title="Mega Showdown"
                thumbnail="/cc-assets/images/projects/thumbnails/megashowdown.png"
                icon="/cc-assets/images/projects/icons/megashowdown.png"
                href="/projects/megashowdown"
                color="#593900"
            >
                <p>
                    Mega Showdown was an animated web-series inspired by BFDI, and had marshmellow characters
                    compete for Orlomination, an island with an actual place to live.
                </p>
            </Project>
        {/if}
        {#if showingToggle === "all" || showingToggle === "graveyard"}
            <Project
                title="SKRINKLE DINKLES"
                thumbnail="/assets/images/projects/thumbnails/skrinkledinkles.png"
                href="https://skrinkle-dinkles.vercel.app/"
                target="_blank"
                color="#404069"
            >
                <p>
                    Just existed for a Project Sekai tool
                </p>
            </Project>
            <Project
                title="SnailTool"
                thumbnail="/thirdparty/images/projects/thumbnails/snailtool.png"
                icon="/assets/images/projects/icons/snailtool.png"
                href="https://github.com/JeremyGamer13/SnailTool-Executable"
                target="_blank"
                color="rgb(36,0,36)"
            >
                <p>
                    Was an unofficial program to quickly edit and convert content for the game "Will You Snail?"
                </p>
            </Project>
        {/if}
    </div>
</div>
<div class="section-running">
    <button
        tabindex="-1"
        onclick={jeremyTrip}
        data-running={!jeremyPosition}
        bind:this={jeremyButton}
    >
        {#if jeremyRunning}
            <Lottie
                src="/assets/images/lottie/jeremy-run.json"
                autoplay
                speed={4}
            />
            <Lottie
                data-preloader="true"
                src="/assets/images/lottie/jeremy-trip.json"
            />
        {:else}
            <Lottie
                src="/assets/images/lottie/jeremy-trip.json"
                autoplay
                loop={false}
            />
        {/if}
    </button>
</div>
<div style="height: 20px"></div>

<style>
    .hint {
        text-decoration: underline dotted;
        cursor: help;
    }

    .section-background {
        position: fixed;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        
        z-index: -10;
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
    :global(main[data-legacy="true"]) .section-intro-content {
        margin-top: 16px;
        border: 0;
        
        background: rgba(255, 255, 255, 0.15);
        border-radius: 30px;
    }
    @media screen and (max-width: 1000px) {
        .section-intro-content {
            width: calc(100% - 48px);
            padding-left: 96px;
            padding-right: 96px;
            border: 0;
        }
    }
    @media screen and (max-width: 800px) {
        .section-intro-content-header {
            font-size: medium;
        }
        .section-intro-content-pfp {
            height: 3em;
        }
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
    .section-intro-content-socials-link img {
        width: 100%;
        height: 100%;
        
        object-fit: contain;
    }
    .section-intro-content-socials-link:active img {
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
    @media screen and (max-width: 800px) {
        .section-intro-content-socials-link {
            width: 128px;
            height: 128px;
            margin: 0 8px;
        }
    }
    @media screen and (max-width: 600px) {
        .section-intro-content-socials-link {
            width: 24px;
            height: 24px;
            padding: 4px;
            margin: 0 8px;
            border: 0;
        }
    .section-intro-content-socials-decoration-start,
    .section-intro-content-socials-decoration-end {
        display: none;
    }
    }

    .section-intro-content-modifier {
        border: 0;
        margin: 0;
        padding: 0;

        background: transparent;
        font-size: 1em;

        cursor: pointer;
    }

    .section-header {
        font-size: 3rem;
        text-align: center;
        
        animation-name: header-glint;
        animation-duration: 10s;
        animation-iteration-count: infinite;
        animation-timing-function: linear;
    }
    :global(main[data-legacy="true"]) .section-header {
        animation: none;
    }
    @keyframes header-glint {
        0% {
            text-shadow: 0px 0px 16px rgba(0, 89, 255, 0.199),
                 2px  2px 2px black,
                -2px -2px 2px black,
                 2px -2px 2px black,
                -2px  2px 2px black,
                 0px  2px 2px black,
                 0px -2px 2px black,
                 2px  0px 2px black,
                -2px  0px 2px black
                ;
        }
        25% {
            text-shadow: 0px 0px 16px rgba(0, 89, 255, 0.651),
                 2px  2px 2px black,
                -2px -2px 2px black,
                 2px -2px 2px black,
                -2px  2px 2px black,
                 0px  2px 2px black,
                 0px -2px 2px black,
                 2px  0px 2px black,
                -2px  0px 2px black
                ;
        }
        50% {
            text-shadow: 0px 0px 16px rgb(82, 186, 255),
                 2px  2px 2px black,
                -2px -2px 2px black,
                 2px -2px 2px black,
                -2px  2px 2px black,
                 0px  2px 2px black,
                 0px -2px 2px black,
                 2px  0px 2px black,
                -2px  0px 2px black
                ;
        }
        75% {
            text-shadow: 0px 0px 16px rgba(0, 89, 255, 0.651),
                 2px  2px 2px black,
                -2px -2px 2px black,
                 2px -2px 2px black,
                -2px  2px 2px black,
                 0px  2px 2px black,
                 0px -2px 2px black,
                 2px  0px 2px black,
                -2px  0px 2px black
                ;
        }
        100% {
            text-shadow: 0px 0px 16px rgba(0, 89, 255, 0.199),
                 2px  2px 2px black,
                -2px -2px 2px black,
                 2px -2px 2px black,
                -2px  2px 2px black,
                 0px  2px 2px black,
                 0px -2px 2px black,
                 2px  0px 2px black,
                -2px  0px 2px black
                ;
        }
    }

    .section-projects {
        width: calc(100% - 48px * 2);
        padding: 0 48px;
        
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
    }

    .section-projects-switcher {
        margin: 8px 0;
    }
    .section-projects-switcher button {
        padding: 4px 16px;

        border: 1px solid rgba(0, 0, 0, 0.5);
        border-radius: 4px;
        font-size: 1em;
        font-weight: bold;

        cursor: pointer;
    }
    .section-projects-switcher button:active {
        filter: brightness(0.9);
    }
    @media screen and (max-width: 1000px) {
        .section-projects-switcher {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 0.5em;
        }
        .section-projects-switcher button {
            width: 100%;
        }
    }

    .section-projects-content {
        width: 100%;
        
        display: flex;
        flex-direction: row;
        justify-content: center;
        flex-wrap: wrap;
        gap: 16px;
    }
    .section-projects-content :global([data-card="true"]) {
        width: calc(400px - ((16px * 2) + (1px * 2)));
    }

    .section-projects-content p {
        font-style: italic;
    }

    .section-running {
        position: relative;
        width: 100%;
        height: 256px;

        overflow: hidden;
    }
    .section-running button {
        position: absolute;
        left: -256px;
        top: 0;
        width: 256px;
        height: 100%;
        padding: 0;
        margin: 0;
        border: 0;

        background: transparent;

        cursor: pointer;
    }
    .section-running button[data-running="true"] {
        animation-name: button-walking;
        animation-duration: 4s;
        animation-timing-function: linear;
        animation-iteration-count: infinite;
    }
    .section-running button :global([data-lottie="true"]) {
        transform: translateY(5%);
    }
    .section-running button :global([data-lottie="true"][data-preloader="true"]) {
        position: absolute;
        width: 4px;
        height: 4px;

        opacity: 0;
    }
    @keyframes button-walking {
        0% {
            left: -256px;
        }
        100% {
            left: 100%;
        }
    }
    
    :global(main[data-legacy="true"] h1),
    :global(main[data-legacy="true"] h2),
    :global(main[data-legacy="true"] h3),
    :global(main[data-legacy="true"] h4),
    :global(main[data-legacy="true"] h5),
    :global(main[data-legacy="true"] h6),
    :global(main[data-legacy="true"] .footer-column-title),
    :global(main[data-legacy="true"] .clock-time > span) {
        transform: scaleX(0.75);
    }
    :global(main[data-legacy="true"] a) {
        color: white;
    }
</style>
