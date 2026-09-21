<script>
    import { onMount } from "svelte";

    import { timeLocal, timeMountainTime } from "$lib/resources/time";

    // Components
    import Card from "$lib/components/Card.svelte";
    import Icon from "$lib/components/Icon/Component.svelte";
    import SliderDisplay from "$lib/components/SliderDisplay.svelte";

    // webamp display
    let webampDisplay = $state(false);

    // time related stuff
    let timeCurrentlyLocal = $state(timeLocal());
    let timeCurrentlyMountainTime = $state(timeMountainTime());
    const timeRefresh = () => {
        timeCurrentlyLocal = timeLocal();
        timeCurrentlyMountainTime = timeMountainTime();
    };
</script>

<main>
    <div class="section-intro">
        {#if webampDisplay}
            <iframe
                title="Background"
                tabindex="-1"
                aria-disabled="true"
                frameborder="0"
                class="section-intro-background section-intro-background-webamp"
                src={`/assets/html/webamp.html?t=${encodeURIComponent(`/cc-assets/audio/music/bringitdown.mp3`)}`}
            ></iframe>
        {:else}
            <img
                class="section-intro-background"
                src="/cc-assets/images/background.png"
                alt="Background"
                loading="lazy"
            />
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
                <h1>JeremyGamer13</h1>
            </div>
            <p>
                My name is <b>Jeremy</b>. I am a male <b>(he/him)</b>.
                <br />
                software, game, and web developer who knows JavaScript,
                Lua, C#, and Python.
            </p>
            <div class="section-intro-content-socials">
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

            <p>
                This is my evil website where i can put whatever i want
                <span style="color:#f99">look at this red text</span>
                actually, thats quite boring
            </p>
            <button
                onclick={() => { webampDisplay = true; }}
                class="section-intro-music"
            >
                Click me for some music and a cool visualizer in the background with maybe flashing colors
            </button>
            <p style="opacity:0.75;font-style: italic;margin-block-start: 4px;">
                Visualizer powered by
                <a href="https://webamp.org/" target="_blank">Webamp</a>
                and
                <a href="https://butterchurnviz.com/" target="_blank">Butterchurn</a>.
                Visuals may induce epilepsy. Plays audio at 50% volume, mute the tab or reload
                to stop the audio.
            </p>
            <p>
                I actually had to recode this website because the old
                one sucked and i didnt like editing the code anymore
            </p>

            <br />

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
                My <b>timezone</b> is <b>MST (MT / Mountain Time)</b>.
                Click the buttons below to get an example of what that means.
            </p>
            <div class="section-intro-time">
                <span>It is {timeCurrentlyMountainTime} in Jeremy's time.</span>
                <span class="section-intro-time-clarification">
                    (your computer is saying that your local time is {timeCurrentlyLocal})
                </span>
            </div>
            <button onclick={timeRefresh} class="section-intro-time-refresh">
                <Icon>refresh</Icon>
            </button>
            <p>
                yea you needa click the button otherwise someone will complain
                i drained their 2017 nokia's battery or somethin by putting an
                infinite loop on my website
            </p>
            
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

            <!-- sliders -->
            <SliderDisplay color="#036" header="Introverted 🢀🢂 Extroverted" value="47">
                <p>I'm working on being more extroverted and trying to talk some more :)</p>
            </SliderDisplay>
            <SliderDisplay color="#840" header="Disorganized 🢀🢂 Organized" value="67">
                <p>I organize things in a disorganized way</p>
            </SliderDisplay>
            <SliderDisplay color="#050" header="No risks 🢀🢂 I take risks" value="7">
                <p>I cant even take a wrong turn before i feel like i have ruined something honestly</p>
            </SliderDisplay>
            <SliderDisplay color="#008" header="Morning person 🢀🢂 Night owl"
            value="100" styleSlider="width:105%">
                <p>
                    You could offer me 1 thousand dollars or the ability to never sleep and be perfectly fine and im choosing the latter.
                    I do still prefer light mode way over dark mode though
                </p>
            </SliderDisplay>
            <SliderDisplay color="#860" header="Minimalist (Simplicity) 🢀🢂 Granular (Power User)" value="75">
                <p>
                    I don't like clutter, but having everything meaningful available at a finger-tip is VERY nice.
                    I enjoy options menus that have every meaningful option i could want organized into nice categories and subcategories.
                    If you thought this was about like home design or something then that also kinda applies, i dont like messy stuff
                    but having everything out yet organized is nice for me
                </p>
            </SliderDisplay>
            <SliderDisplay color="#073" header="Follow the Manual 🢀🢂 Experimental" value="47">
                <p>I Like to mess with things, but mostly within the constraints of what people have documented</p>
            </SliderDisplay>
            <SliderDisplay color="#287" header="Polite, hints at things 🢀🢂 Blunt & direct speech" value="69">
                <p>I will be honest most of the time unless its like actually really rude or inappropriate to do so</p>
            </SliderDisplay>
            <SliderDisplay color="#934" header="Secretive 🢀🢂 Open" value="47">
                <p>
                    I usually post a lot about what i do and who i am, but some things are too personal.
                    I have been opening some more doors recently though (i take more real-life pictures) which is nice
                </p>
            </SliderDisplay>
            <SliderDisplay color="#415" header="Nostalgic 🢀🢂 Futuristic" value="50">
                <p>
                    I honestly don't know what level i am on this, but i dont usually try most new tech.
                    Most of it is pretty expensive and single-use, or treats you like garbage (excessive advertisements &amp; subscriptions).
                    I at least dont hold onto 16 year old Windows versions like <i>some</i> people do
                </p>
            </SliderDisplay>
            <SliderDisplay color="#400" header="Wholesome humor 🢀🢂 Dark humor" value="72">
                <p>Mostly mixes with really stupid humor like YTPs but i find less humor in actually painful / horrible things</p>
            </SliderDisplay>
            <SliderDisplay color="#128" header="Planned 🢀🢂 Spontaneous" value="31">
                <p>I really need plans, i cannot just get told the same-day to meet up somewhere or ill freak out</p>
            </SliderDisplay>
            <SliderDisplay color="#523" header="Manages time badly 🢀🢂 Manages time well"
            value="-683" styleSlider="width:107%;transform:translateX(-7%)">
                <p>I have actual things to work on other than this website and yet i still made like 67 of these sliders</p>
            </SliderDisplay>
            <SliderDisplay color="#255" header="Lurker 🢀🢂 Chatter" value="47">
                <p>I will lurk in some project chats and just look at what people say unless something pokes out for me to respond to it</p>
            </SliderDisplay>
            <SliderDisplay color="#612" header="Culture Assimilation 🢀🢂 Cultural & Traditional" value="25">
                <p>
                    I really don't like saying that I don't connect with my culture, since I do.
                    But it's never felt like a huge part of myself. It wouldn't be one of the first ten things
                    that I would think of mentioning when someone asked about myself. It's also
                    one of the reasons why I haven't mentioned anything specific about religion so far.
                    I wouldn't want to lose my culture, but I don't have any push or need to do anything with it.
                </p>
            </SliderDisplay>
            <SliderDisplay color="#902" header="I think im normal 🢀🢂 I think im weird" value="82">
                <p>I am probably very weird, not sure if i should be proud of that or not. I dont think i share many things in common with most people</p>
            </SliderDisplay>
            <p>If you want more sliders ask or something i dunno but dont make it weird</p>
        </details>
    </div>

    <h1 style="text-align:center;font-size: 3rem">Projects</h1>
    <p>Todo</p>

    <br />
    <p>See my code for this site on <a href="https://github.com/JeremyGamer13/jeremygamer13">GitHub</a></p>
</main>

<style>
    .section-intro {
        position: relative;
        width: 100%;

        display: flex;
        flex-direction: column;
        align-items: center;

        overflow: hidden;
    }
    .section-intro-background {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;

        object-fit: cover;
        filter: blur(24px);

        z-index: 0;
    }
    .section-intro-background-webamp {
        filter: brightness(1.2) blur(24px);

        pointer-events: none;
        user-select: none;
    }

    .section-intro-content {
        width: 70%;
        padding: 48px 96px;
        border-left: 4px solid #444;
        border-right: 4px solid #444;

        background: #111111e5;

        z-index: 1;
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

    .section-intro-content-socials {
        width: 100%;

        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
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
    
    .section-intro-music,
    .section-intro-time-refresh {
        width: calc(100% - 2px);
        padding: 8px 0;

        color: black;
        background: #ffaa00;
        border: 1px solid rgba(0, 0, 0, 0.5);
        border-radius: 2026px;
        margin-top: 8px;
        
        cursor: pointer;
    }
    .section-intro-music:active,
    .section-intro-time-refresh:active {
        filter: brightness(0.8);
    }
    .section-intro-music {
        font-weight: bold;
    }

    .section-intro-time {
        display: block;
        width: 100%;
        padding: 24px 0;

        display: flex;
        flex-direction: column;
        align-items: center;

        background: black;
        border-radius: 24px;
        text-align: center;
        font-size: 36px;
        font-weight: bold;
    }
    .section-intro-time-clarification {
        display: block;
        margin-top: 4px;

        font-weight: normal;
        font-style: italic;
        font-size: medium;
        opacity: 0.75;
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