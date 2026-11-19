<script>
    import { onMount } from "svelte";

    // Components
    import Card from "$lib/components/Card.svelte";
    import Icon from "$lib/components/Icon/Component.svelte";
    import ClockJeremy from "$lib/components/ClockJeremy.svelte";
    import Webamp from "$lib/components/Webamp/Component.svelte";
    import SliderDisplay from "$lib/components/SliderDisplay.svelte";

    import PersonalitySliders from "./PersonalitySliders.svelte";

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
            <h1>About Me</h1>
            <p>
                <br />
                They welcome me as one of a "nerd" so i will take that role very proudly 🤓
                (i like technology and have been obsessed with it since i was little)
                <br />
                <br />
                Somewhat chronically online <b>(not proud of that)</b>. The writing here is not going to be professional,
                unless i decide to make this website less personal later.
                <br />
                I couldve made a carrd or a pronouns page but
                making a full website is more interesting to me so i did that
            </p>
            <p>
                My <b>timezone</b> is <b>MST (MT / Mountain Time)</b>. Here's my current time:
            </p>
            <ClockJeremy />
            
            <br />
            <p>
                I am an American currently. I am <b>not interested</b> in politics or political discussion.
                <br />
                I am actually trying to learn some languages, i think it'll be fun and let me talk to more people :)
            </p>
            <SliderDisplay color="#111" header="🇺🇸 English skill (0% to 100%)" value="94">
                <p>This is the language I grew up speaking.</p>
            </SliderDisplay>
            <SliderDisplay color="#111" header="🇲🇽 Spanish skill (0% to 100%)" value="28">
                <p>
                    Only really learned how to give basic responses and conversations so far.
                    I could possibly translate a little bit of generic writing, but not much.
                </p>
            </SliderDisplay>
            <SliderDisplay color="#111" header="🇯🇵 Japanese skill (0% to 100%)" value="4">
                <p>
                    I literally only know small snippets. I'm planning to get more serious with this language,
                    but commiting to anything for me is <b>VERY</b> difficult.
                </p>
            </SliderDisplay>
            <p>
                I'm aware that there's no like definitive 0% and 100% for any of these but
                you probably know what i mean when i give a number
            </p>

            <br />
            <p>
                This section gets too long and stretches the banner too much
                if i put anything more, so im gonna continue in the bottom half
            </p>
            <p>
                Look at the art i did for my channel banner though isnt it cool
                <a href="/cc-assets/images/background.png" target="_blank">here get a coloser look</a>
            </p>
        </div>
    </div>

    <div class="section-descriptions">
        <h1>Coding/Programming</h1>
        <p>
            I'm mainly a <span style="color:#ff9"><b>JavaScript web developer</b></span>, however I do use languages like
            <span style="color:#bbf"><b>Lua</b></span> (for roblox projects) and
            <span style="color:#aff"><b>C#</b></span> (for unity projects).
            I often create <b>non-web applications</b>, however my <b>biggest projects</b> are usually on the web.
            I learned how to <b>code</b> mainly <b>by myself</b>, and didn't really do anything big with it until <b>2019-2023</b>.
        </p>
        <p>
            If I had to use a framework for a website or web application,
            I would use <span style="color:#f96"><b>Svelte</b></span>.
            I have used frameworks like <span style="color:turquoise"><b>Vue</b></span>
            and <span style="color:#7bf"><b>React</b></span> before, but they took some time
            to properly learn and are a bit more involved and complicated for me.
        </p>
        <p>
            I <b>usually create everything myself</b> but I use many <b>open-source libraries</b> to <b>glue things together</b>.
            This website is probably the best example of that since I made all of the website code but
            svelte is doing all of the work of making that into HTML
        </p>
        <p>
            I would consider myself a <b>full-stack</b> developer, but I'm probably better at <b>prototyping</b> stuff than actually making
            production stuff. Kind of a shame since i do actually like making real projects,
            but everything always ends up janky for whatever reason.
        </p>
        <details>
            <summary>Also probably important thing to say about generative AI</summary>
            <SliderDisplay color="#700" header="Non-AI 🢀🢂 AI Tolerant" value="43">
                <p>Let's get the big question <b>SCARY</b> out of the way.</p>
                <p>
                    Yes, I am <b>tolerant</b> of Generative AI <b>to an extent</b>.
                    I have and continue to use certain Generative AI "assistants."
                </p>
                <p>However:</p>
                <ul>
                    <li><b>I will NEVER intentionally use AI-generated imagery/music in a real piece of work.</b></li>
                    <li><b>I will NEVER intentionally support the use of AI-generated imagery in a real piece of work.</b></li>
                    <li><b>I will NEVER intentionally support the use of AI-generated videos. 🤢</b></li>
                    <li><b>
                        I will NEVER allow an AI agent to genuinely "vibe-code" one of my projects that i release to the public.
                        <br>
                        (I mean "vibe-code" as in, i tell the AI to do everything, sometimes even run terminal commands,
                        and i just glance at the final output and nothing else)
                    </b></li>
                    <li><b>I will ALWAYS inspect and tinker with AI-generated code to make sure it is safe and reliable (to my understanding).</b></li>
                    <li>
                        I am slowly making my own tooling that will allow me <i>(and possibly others?)</i>
                        to use local AI models easier, rather than rely on companies with massive data-centers
                        running AI servers 24/7.
                        <br>
                        It's already possible to run AI locally with public tools, i just have some specific
                        use-cases that I want to make my own tools for
                    </li>
                    <li>This website used very minimal amounts of AI-generated code (like some small generic functions)</li>
                </ul>
                <p>
                    Please be understanding here, I don't mean to say that <i>"the future will use AI for everything"</i>😒 or something.
                    I still and will always find <b>artists, artistic intent, and human-opinions very valuable</b>.
                    I don't think many creative jobs could possibly be replaced with AI without losing all of the soul behind it.
                </p>
            </SliderDisplay>
        </details>
        <p>Oh my god hes using really big words</p>

        <details>
            <summary data-big="true">About my interests</summary>
            <p>
                Mmm i always hate this question because things are gonna get niche and unique really quickly
            </p>
            <ul>
                <li>I like <span style="color:#ffaa00">the color orange (this color is pretty cool)</span></li>
                <li>
                    I like playing video games as leisure (have been playing less recently)
                    <ul>
                        <li>
                            My favorite games currently are
                            <a href="https://store.steampowered.com/app/1313140/Cult_of_the_Lamb/" target="_blank">Cult of the Lamb</a>
                            and
                            <a href="https://store.steampowered.com/app/4162040/Zenless_Zone_Zero/" target="_blank">Zenless Zone Zero</a>
                        </li>
                        <li>
                            I generally enjoy multiplayer games that i can play with friends at any time, like ROBLOX and fortnite
                        </li>
                    </ul>
                </li>
                <li>I like(d) making ROBLOX games</li>
                <li>I like interacting with people with similar personality / traits</li>
                <li>I like playing around with computers, stuff like installing new programs and seeing what they can do</li>
                <li>
                    I like music
                    <ul>
                        <li>
                            By far this is the question i hate when normal people ask me
                            because i know nothing about genres or what people usually listen to
                        </li>
                        <li>
                            I usually listen to Vocaloid and Nerdcore; they make up most of my favorite songs
                        </li>
                        <li>
                            Favorite "normal person" song (currently)?
                            <a href="https://www.youtube.com/watch?v=4JkIs37a2JE" target="_blank">Jamiroquai - Virtual Insanity</a>
                        </li>
                        <li>
                            Favorite Vocaloid song (currently)?
                            <a href="https://www.youtube.com/watch?v=2ALF_3aUgJA" target="_blank">john - rabbit</a>
                            (no i don't speak japanese well at all sorry)
                        </li>
                        <li>
                            Favorite Nerdcore song (currently)?
                            <a href="https://www.youtube.com/watch?v=k80LWbEkqRE" target="_blank">Chazington - NIGHTMARE NIGHTSHIFT</a>
                            (there's a ton of other people credited for this one on the youtube page)
                        </li>
                    </ul>
                </li>
                <li>I am starting to genuinely try out anime rather than just hear about it (currently watching My Hero Academia, reading Re-Zero)</li>
            </ul>
        </details>
        <br />
        <details>
            <summary data-big="true">About Me (behaviorally, talking about personality &amp; such)</summary>
            <p>I figured that a slider section would be a fun way of showing these other stats:</p>
            <PersonalitySliders />
            <p>If you want more sliders ask or something i dunno but dont make it weird</p>
        </details>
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

        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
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
        left: 0;
        border-right: 0;

        border-top-left-radius: 2px;
        border-bottom-left-radius: 2px;
    }
    .section-intro-content-socials-decoration-end {
        right: 0;
        border-left: 0;
        
        border-top-right-radius: 2px;
        border-bottom-right-radius: 2px;
    }
    .section-intro-content-socials-link {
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

    .section-descriptions {
        width: 80%;
        margin-left: 10%;
    }
    summary {
        font-weight: bold;

        cursor: pointer;
    }
    summary[data-big="true"] {
        font-size: 2rem;
    }
</style>