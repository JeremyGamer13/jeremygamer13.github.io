<script>
    import { onMount } from "svelte";

    // Components
    import Card from "#lib/components/Card.svelte";
    import Icon from "#lib/components/Icon/Component.svelte";
    import SliderDisplay from "#lib/components/SliderDisplay.svelte";

    import PersonalitySliders from "./PersonalitySliders.svelte";
</script>

<div class="section-background">
    <img
        class="section-background-image"
        src="/cc-assets/images/background-about.png"
        alt="Background"
        loading="lazy"
    />
</div>
<main>
    <div class="section-container">
        <h1>About Me</h1>
        <p>
            They welcome me as one of a "nerd" so i will take that role very proudly 🤓
            (i like technology and have been obsessed with it since i was little)
        </p>
        <p>
            Somewhat chronically online <b>(not proud of that)</b>. The writing here is not going to be professional,
            unless i decide to make this website less personal later.
        </p>
        <p>
            I couldve made a carrd or a pronouns page but
            making a full website is more interesting to me so i did that
            <br />
            I actually had to recode this website because the old
            one sucked and i didnt like editing the code anymore
        </p>
        <p>
            Look at the art i did for my channel banner though isnt it cool
            <a href="/cc-assets/images/background.png" target="_blank">here get a coloser look</a>
        </p>

        <h1>Languages</h1>
        <p>
            I am actually trying to learn some languages, i think it'll be fun and let me talk to more people :)
        </p>
        <SliderDisplay color="#111" header="🇺🇸 English skill (0% to 100%)" value="94">
            <p>This is the language I grew up speaking.</p>
        </SliderDisplay>
        <SliderDisplay color="#111" header="🇲🇽 Spanish skill (0% to 100%)" value="19">
            <p>
                Only really learned how to give basic responses and conversations so far.
                I could possibly translate a little bit of generic writing, but not much.
            </p>
        </SliderDisplay>
        <SliderDisplay color="#111" header="🇯🇵 Japanese skill (0% to 100%)" value="3">
            <p>
                I literally only know small snippets. I'm planning to get more serious with this language,
                but commiting to anything for me is <b>VERY</b> difficult.
            </p>
        </SliderDisplay>
        <p>
            I'm aware that there's no like definitive 0% and 100% for any of these but
            you probably know what i mean when i give a number
        </p>
        
        <h1>Coding/Programming</h1>
        <p>
            I'm mainly a <span style="color:#ff9"><b>JavaScript web developer</b></span>, however I do use languages like
            <span style="color:#bbf"><b>Lua</b></span> (for Roblox projects) and
            <span style="color:#aff"><b>C#</b></span> (for Unity projects).
            I often create <b>non-web applications</b>, however my <b>biggest projects</b> are usually on the web.
            I learned how to <b>code</b> mainly <b>by myself</b>, and didn't really do anything big with it until <b>2019-2023</b>.
        </p>
        <p>
            If I had to use a framework for a website or web application,
            I would use <span style="color:#f96"><b>Svelte</b></span>.
            I <i>have</i> used frameworks like <span style="color:turquoise"><b>Vue</b></span>
            and <span style="color:#7bf"><b>React</b></span> before, but they took some time
            to properly learn and are a bit more involved and complicated for me.
        </p>
        <p>
            I <b>usually create everything myself</b> but I use many <b>open-source libraries</b> to <b>glue things together</b>.
            This website is probably the best example of that since I made all of the website code but
            Svelte is doing all of the work of making that into HTML
        </p>
        <p>
            I would consider myself a <b>full-stack</b> developer, but I'm probably better at <b>prototyping</b> stuff than actually making
            production stuff. Kind of a shame since i do actually like making real projects,
            but everything always ends up janky for whatever reason.
        </p>

        <h1>Generative AI</h1>
        <p>Let's get the big question <b>SCARY</b> out of the way.</p>
        <SliderDisplay color="#700" header="Non-AI 🢀🢂 AI Tolerant" value="43">
            <p>
                Yes, I am <b>tolerant</b> of Generative AI <b>to an extent</b>.
                I have and continue to use certain Generative AI "assistants."
            </p>
        </SliderDisplay>
        <p>However:</p>
        <ul>
            <li><b>I will NEVER intentionally use AI-generated imagery/music in a real piece of work.</b></li>
            <li><b>I will NEVER intentionally support the use of AI-generated imagery in a real piece of work.</b></li>
            <li><b>I will NEVER intentionally support the use of AI-generated videos. 🤢</b></li>
            <li>
                <b>I will NEVER allow an AI agent to genuinely "vibe code" one of my projects that i release to the public.</b>
                <ul>
                    <li>
                        (I mean "vibe code" as in, i tell the AI to do everything, sometimes even run terminal commands,
                        and i just glance at the final output and nothing else)
                    </li>
                    <li>
                        I have tinkered around with vibecoding before. To be transparent, it was done for <i>importing</i> some
                        Adobe Animate animations onto the website. It's not fun or interesting, doesn't allow me to learn anything,
                        and it just dehumanizes the feeling of making stuff.
                    </li>
                </ul>
            </li>
            <li><b>I will ALWAYS inspect and tinker with AI-generated code to make sure it is safe and reliable (to my understanding).</b></li>
            <li>
                I am slowly making my own tooling that will allow me <i>(and possibly others?)</i>
                to use local AI models easier, rather than rely on companies with massive data-centers
                running AI servers 24/7.
                <ul>
                    <li>
                        It's already possible to run AI locally with public tools, i just have some specific
                        use-cases that I want to make my own tools for
                    </li>
                </ul>
            </li>
            <li>
                This website used <b>very minimal</b> amounts of AI-generated code (like some small generic functions, and bug-fixes.)
                <ul>
                    <li>
                        Generated segments are marked with "DISCLOSURE" comments in code.
                        This disclosure schema is consistent across all of my projects (at least, since I started doing it.)
                    </li>
                </ul>
            </li>
        </ul>
        <p>
            Please be understanding here, I don't mean to say that <i>"the future will use AI for everything"</i>😒 or something.
            I still and will always find <b>artists, artistic intent, and human-opinions very valuable</b>.
            I don't think many creative jobs could possibly be replaced with AI without losing all of the soul behind it.
            <b>We've made great, beautiful things for decades without AI. We don't suddenly <i>need</i> it for anything.</b>
        </p>
        <p>
            Generally I believe "vibe coding" should be "slop coding" because just generating an entire project is basically a slop machine
            pumping out line after line until you are satisfied.
        </p>
        <p>Oh my god hes using really big words</p>

        <h1>My Interests</h1>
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
                        <!-- TODO: add item asylum -->
                        <a href="https://store.steampowered.com/app/1313140/Cult_of_the_Lamb/" target="_blank">Cult of the Lamb</a>
                        and
                        <a href="https://store.steampowered.com/app/4162040/Zenless_Zone_Zero/" target="_blank">Zenless Zone Zero</a>
                    </li>
                    <li>
                        I generally enjoy multiplayer games that i can play with friends at any time, like Roblox and Fortnite
                    </li>
                </ul>
            </li>
            <li>I like(d) making Roblox games</li>
            <!-- TODO: maybe apage explaining why? -->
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
                    <!-- TODO: This might be kinda oout of date -->
                    <li>
                        Favorite "normal person" song (currently)?
                        <a href="https://www.youtube.com/watch?v=4JkIs37a2JE" target="_blank">Jamiroquai - Virtual Insanity</a>
                    </li>
                    <!-- TODO: This might be kinda oout of date -->
                    <li>
                        Favorite Vocaloid song (currently)?
                        <a href="https://www.youtube.com/watch?v=2ALF_3aUgJA" target="_blank">john - rabbit</a>
                        (no i don't speak japanese well at all sorry)
                    </li>
                    <!-- TODO: This might be kinda oout of date -->
                    <li>
                        Favorite Nerdcore song (currently)?
                        <a href="https://www.youtube.com/watch?v=k80LWbEkqRE" target="_blank">Chazington - NIGHTMARE NIGHTSHIFT</a>
                        (there's a ton of other people credited for this one on the youtube page)
                    </li>
                </ul>
            </li>
            <li>I am starting to genuinely try out anime rather than just hear about it (currently watching My Hero Academia, reading Re-Zero)</li>
            <!-- TODO: my  favoritefood -->
        </ul>
        
        <h1>My Personality</h1>
        <p>I figured that a slider section would be a fun way of showing these other stats:</p>
        <PersonalitySliders />
        <p>If you want more sliders ask or something i dunno but dont make it weird</p>
    </div>
</main>

<style>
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

        object-fit: cover;
    }

    main {
        position: relative;
        width: 100%;

        display: flex;
        flex-direction: column;
        align-items: center;

        overflow: hidden;
    }
    .section-container {
        width: 70%;
        padding: 48px 48px;
        border-left: 4px solid #444;
        border-right: 4px solid #444;

        background: #111111e5;
    }
    @media screen and (max-width: 600px) {
        .section-container {
            width: calc(100% - 48px);
            padding: 48px 48px;
            border-left: none;
            border-right: none;
        }
    }

    h1 {
        font-size: 3em;
        text-align: center;
    }
    @media screen and (max-width: 800px) {
        h1 {
            font-size: 2em;
        }
    }
    @media screen and (max-width: 450px) {
        h1 {
            font-size: 1.5em;
        }
    }
</style>
