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
                My name is <b>Jeremy</b>. I am a straight male <b>(he/him)</b>. They welcome me as one of a "nerd" so i will take that role very proudly 🤓
                <br />
                Somewhat chronically online <b>(not proud of that)</b> so the writing here is not going to be professional,
                unless i decide to make this website less personal later.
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
        </div>
    </div>

    
            <h1>Coding/Programming</h1>
            <p>
                I'm mainly a <span style="color:#ff9"><b>JavaScript web developer</b></span>, however I do use languages like
                <span style="color:#bbf"><b>Lua</b></span> (for roblox projects) and
                <span style="color:#aff"><b>C#</b></span> (for unity projects).
                I often create <b>non-web applications</b>, however my <b>biggest projects</b> are usually on the web.
                I learned how to <b>code</b> mainly <b>by myself</b>, and didn't really do anything big with it until <b>2019-2023</b>.
            </p>
            <p>
                If I had to use a framework for a website or web application, I would use Svelte.
                I have used frameworks like Vue and React before, but they took some time
                to properly learn and are a bit more involved and complicated for me.
            </p>
            <p>Oh my god hes using really big words</p>

    <h1></h1>
    
            <p>I figured that a slider would be a fun way of showing these other stats:</p>
            <!-- sliders -->
            <div class="section-intro-slider" style="background:#036">
                <h3 style="text-align:center"><b>Introverted &lt;-&gt; Extroverted</b></h3>
                <input style="width:100%" type="range" value="47" disabled>
                <p>I'm working on being more extroverted and trying to talk some more :)</p>
            </div>
            <div class="section-intro-slider" style="background:#840">
                <h3 style="text-align:center"><b>Disorganized &lt;-&gt; Organized</b></h3>
                <input style="width:100%" type="range" value="67" disabled>
                <p>I organize things in a disorganized way</p>
            </div>
            <div class="section-intro-slider" style="background:#050">
                <h3 style="text-align:center"><b>No risks &lt;-&gt; I take risks</b></h3>
                <input style="width:100%" type="range" value="7" disabled>
                <p>I cant even take a wrong turn before i feel like i have ruined something honestly</p>
            </div>
            <div class="section-intro-slider" style="background:#008">
                <h3 style="text-align:center"><b>Morning person &lt;-&gt; Night owl</b></h3>
                <input style="width:120%" type="range" value="100" disabled>
                <p>You could offer me 1 thousand dollars or the ability to never sleep and be perfectly fine and im choosing the latter</p>
            </div>
            <div class="section-intro-slider" style="background:#860">
                <h3 style="text-align:center"><b>Minimalist (Simplicity) &lt;-&gt; Granular (Power User)</b></h3>
                <input style="width:100%" type="range" value="75" disabled>
                <p>
                    I don't like clutter, but having everything meaningful available at a finger-tip is VERY nice.
                    I enjoy options menus that have every meaningful option i could want organized into nice categories and subcategories
                </p>
            </div>
            <div class="section-intro-slider" style="background:#073">
                <h3 style="text-align:center"><b>Follow the Manual &lt;-&gt; Experimental</b></h3>
                <input style="width:100%" type="range" value="47" disabled>
                <p>I Like to mess with things, but mostly within the constraints of what people have documented</p>
            </div>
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

        z-index: 0;
    }

    .section-intro-content {
        width: 70%;
        padding: 48px 96px;
        border-left: 4px solid #444;
        border-right: 4px solid #444;

        background: #111;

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

    .section-intro-slider {
        border-radius: 8px;
        padding: 1px 16px;
        margin: 16px 0;
    }
</style>