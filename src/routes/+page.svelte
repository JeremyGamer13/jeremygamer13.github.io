<script>
    import { onMount } from "svelte";

    // Components
    import Icon from "$lib/Icon/Component.svelte";

    // time related stuff
    let timeCurrentlyLocal = $state("");
    let timeCurrentlyMountainTime = $state("");
    const timeMountainTime = () => {
        const now = new Date();
        const options = {
            timeZone: 'America/Denver',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
        };

        return new Intl.DateTimeFormat('en-US', options).format(now);
    };
    const timeLocal = () => {
        const now = new Date();
        const options = {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
        };

        return new Intl.DateTimeFormat('en-US', options).format(now);
    };
    const timeRefresh = () => {
        timeCurrentlyLocal = timeLocal();
        timeCurrentlyMountainTime = timeMountainTime();
    };
    onMount(() => {
        timeRefresh();
    });
</script>

<main>
    <div class="section-intro">
        <img
            class="section-intro-background"
            src="/cc-assets/background.png"
            alt="Background"
            loading="lazy"
        />
        <div class="section-intro-content">
            <!-- svelte-ignore a11y_img_redundant_alt -->
            <div class="section-intro-content-header">
                <img
                    class="section-intro-content-pfp"
                    src="/cc-assets/pfp.png"
                    alt="Profile Picture of JeremyGamer13"
                    loading="lazy"
                />
                <h1>Welcome</h1>
            </div>

            <p>
                This is my evil website where i can put whatever i want
                <span style="color:#f99">look at this red text</span>
                actually, thats quite boring
            </p>
            <p>
                I actually had to recode this website because the old
                one sucked and i didnt like editing the code anymore
            </p>

            <br />

            <h1>About Me</h1>
            <p>
                My name is <b>Jeremy</b>. I am a straight male <b>(he/him)</b>.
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
            <div class="section-intro-slider" style="background:#111">
                <h3 style="text-align:center"><b>🇺🇸 English skill (0% to 100%)</b></h3>
                <input style="width:100%" type="range" value="100" disabled>
                <p>This is the language I grew up speaking.</p>
            </div>
            <div class="section-intro-slider" style="background:#111">
                <h3 style="text-align:center"><b>🇲🇽 Spanish skill (0% to 100%)</b></h3>
                <input style="width:100%" type="range" value="28" disabled>
                <p>
                    Only really learned how to give basic responses and conversations so far.
                    I could possibly translate a little bit of generic writing, but not much.
                </p>
            </div>
            <div class="section-intro-slider" style="background:#111">
                <h3 style="text-align:center"><b>🇯🇵 Japanese skill (0% to 100%)</b></h3>
                <input style="width:100%" type="range" value="4" disabled>
                <p>
                    I literally only know small snippets. I'm planning to get more serious with this language,
                    but commiting to anything for me is <b>VERY</b> difficult.
                </p>
            </div>

            <br />
            <p>
                This section gets too long and stretches the banner too much
                if i put anything more, so im gonna continue in the bottom half
            </p>
            <p>
                Look at the art i did for my channel banner though isnt it cool
                <a href="/cc-assets/background.png" target="_blank">here get a coloser look</a>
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
        <p>Oh my god hes using really big words</p>
        
        <details>
            <summary>About my interests</summary>
            <p>
                Mmm i always hate this question because things are gonna get niche and unique really quickly
            </p>
            <ul>
                <li>I like <span style="color:#ffaa00">the color orange (this color is pretty cool)</span></li>
                <li>
                    I like playing video games as leisure (have been playing less recently)
                    <ul>
                        <li>
                            My favorite game currently is
                            <a href="https://store.steampowered.com/app/1313140/Cult_of_the_Lamb/">Cult of the Lamb</a>
                            (ignore the religious imagery!)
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
                            <a href="https://www.youtube.com/watch?v=4JkIs37a2JE">Jamiroquai - Virtual Insanity</a>
                        </li>
                        <li>
                            Favorite Vocaloid song (currently)?
                            <a href="https://www.youtube.com/watch?v=2ALF_3aUgJA">john - rabbit</a>
                            (no i don't speak japanese well at all sorry)
                        </li>
                        <li>
                            Favorite Nerdcore song (currently)?
                            <a href="https://www.youtube.com/watch?v=k80LWbEkqRE">Chazington - NIGHTMARE NIGHTSHIFT</a>
                            (there's a ton of other people credited for this one on the youtube page)
                        </li>
                    </ul>
                </li>
                <li>I am starting to genuinely try out anime rather than just hear about it (currently watching My Hero Academia)</li>
            </ul>
        </details>
        <br />
        <details>
            <summary>About Me (behaviorally, talking about personality &amp; such)</summary>
            <p>I figured that a slider section would be a fun way of showing these other stats:</p>

            <!-- sliders -->
            <div class="section-descriptions-slider" style="background:#700">
                <h3 style="text-align:center"><b>Non-AI &lt;-&gt; AI Tolerant</b></h3>
                <input style="width:100%" type="range" value="43" disabled>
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
            </div>
            <br />
            <div class="section-descriptions-slider" style="background:#036">
                <h3 style="text-align:center"><b>Introverted &lt;-&gt; Extroverted</b></h3>
                <input style="width:100%" type="range" value="47" disabled>
                <p>I'm working on being more extroverted and trying to talk some more :)</p>
            </div>
            <div class="section-descriptions-slider" style="background:#840">
                <h3 style="text-align:center"><b>Disorganized &lt;-&gt; Organized</b></h3>
                <input style="width:100%" type="range" value="67" disabled>
                <p>I organize things in a disorganized way</p>
            </div>
            <div class="section-descriptions-slider" style="background:#050">
                <h3 style="text-align:center"><b>No risks &lt;-&gt; I take risks</b></h3>
                <input style="width:100%" type="range" value="7" disabled>
                <p>I cant even take a wrong turn before i feel like i have ruined something honestly</p>
            </div>
            <div class="section-descriptions-slider" style="background:#008">
                <h3 style="text-align:center"><b>Morning person &lt;-&gt; Night owl</b></h3>
                <input style="width:105%" type="range" value="100" disabled>
                <p>
                    You could offer me 1 thousand dollars or the ability to never sleep and be perfectly fine and im choosing the latter.
                    I do still prefer light mode way over dark mode though
                </p>
            </div>
            <div class="section-descriptions-slider" style="background:#860">
                <h3 style="text-align:center"><b>Minimalist (Simplicity) &lt;-&gt; Granular (Power User)</b></h3>
                <input style="width:100%" type="range" value="75" disabled>
                <p>
                    I don't like clutter, but having everything meaningful available at a finger-tip is VERY nice.
                    I enjoy options menus that have every meaningful option i could want organized into nice categories and subcategories
                </p>
            </div>
            <div class="section-descriptions-slider" style="background:#073">
                <h3 style="text-align:center"><b>Follow the Manual &lt;-&gt; Experimental</b></h3>
                <input style="width:100%" type="range" value="47" disabled>
                <p>I Like to mess with things, but mostly within the constraints of what people have documented</p>
            </div>
            <div class="section-descriptions-slider" style="background:#287">
                <h3 style="text-align:center"><b>Polite, hints at things &lt;-&gt; Blunt &amp; direct speech</b></h3>
                <input style="width:100%" type="range" value="69" disabled>
                <p>I will be honest most of the time unless its like actually really rude or inappropriate to do so</p>
            </div>
            <div class="section-descriptions-slider" style="background:#934">
                <h3 style="text-align:center"><b>Secretive &lt;-&gt; Open</b></h3>
                <input style="width:100%" type="range" value="47" disabled>
                <p>
                    I usually post a lot about what i do and who i am, but some things are too personal.
                    I have been opening some more doors recently though (i take more real-life pictures) which is nice
                </p>
            </div>
            <div class="section-descriptions-slider" style="background:#415">
                <h3 style="text-align:center"><b>Nostalgic &lt;-&gt; Futuristic</b></h3>
                <input style="width:100%" type="range" value="50" disabled>
                <p>
                    I honestly don't know what level i am on this, but i dont usually try most new tech.
                    Most of it is pretty expensive and single-use, or treats you like garbage (excessive advertisements &amp; subscriptions).
                    I at least dont hold onto 16 year old Windows versions like <i>some</i> people do
                </p>
            </div>
            <div class="section-descriptions-slider" style="background:#400">
                <h3 style="text-align:center"><b>Wholesome humor &lt;-&gt; Dark humor</b></h3>
                <input style="width:100%" type="range" value="72" disabled>
                <p>I aint explaining this one ngl i just find less humor in actually painful / horrible things</p>
            </div>
            <div class="section-descriptions-slider" style="background:#128">
                <h3 style="text-align:center"><b>Planned &lt;-&gt; Spontaneous</b></h3>
                <input style="width:100%" type="range" value="31" disabled>
                <p>I really need plans, i cannot just get told the same-day to meet up somewhere or ill freak out</p>
            </div>
            <div class="section-descriptions-slider" style="background:#523">
                <h3 style="text-align:center"><b>Manages time badly &lt;-&gt; Manages time well</b></h3>
                <input style="width:107%;transform:translateX(-7%)" type="range" value="-683" disabled>
                <p>I have actual things to work on other than this website and yet i still made like 67 of these sliders</p>
            </div>
            <div class="section-descriptions-slider" style="background:#255">
                <h3 style="text-align:center"><b>Lurker &lt;-&gt; Chatter</b></h3>
                <input style="width:100%" type="range" value="47" disabled>
                <p>I will lurk in some project chats and just look at what people say unless something pokes out for me to respond to it</p>
            </div>
            <div class="section-descriptions-slider" style="background:#612">
                <h3 style="text-align:center"><b>Culture Assimilation &lt;-&gt; Cultural &amp; Traditional</b></h3>
                <input style="width:100%" type="range" value="25" disabled>
                <p>
                    I really don't like saying that I don't connect with my culture, since I do.
                    But it's never felt like a huge part of myself. It wouldn't be one of the first ten things
                    that I would think of mentioning when someone asked about myself. It's also
                    one of the reasons why I haven't mentioned anything specific about religion so far.
                    I wouldn't want to lose my culture, but I don't have any push or need to do anything with it.
                </p>
            </div>
            <div class="section-descriptions-slider" style="background:#902">
                <h3 style="text-align:center"><b>I think im normal &lt;-&gt; I think im weird</b></h3>
                <input style="width:100%" type="range" value="82" disabled>
                <p>I am probably very weird, not sure if i should be proud of that or not. I dont think i share many things in common with most people</p>
            </div>
            <p>If you want more sliders ask or something i dunno but dont make it weird</p>
        </details>

        <h1 style="text-align:center;font-size: 3rem">Projects</h1>
        <p>Todo</p>
    </div>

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

        font-size: 24px;
    }
    .section-intro-content-pfp {
        height: 4em;
        border-radius: 2026px;
        margin-right: 8px;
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
    .section-intro-time-refresh:active {
        filter: brightness(0.8);
    }

    .section-descriptions {
        width: 80%;
        margin-left: 10%;
    }
    summary {
        font-size: 2rem;
        font-weight: bold;

        cursor: pointer;
    }

    .section-intro-slider,
    .section-descriptions-slider {
        border-radius: 8px;
        padding: 1px 16px;
        margin: 16px 0;
    }
</style>