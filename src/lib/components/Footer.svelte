<script>
    import Webring from "$lib/components/Webring.svelte";
</script>

<div class="footer">
    <div class="footer-row">
        <div class="footer-column">
            <span class="footer-column-title">Informational</span>
            <a href="/credits">Credits</a>
            <a href="/terms">Terms of Service</a>
            <a href="/privacy">Privacy Policy</a>
            <a href="/disclaimer">General Disclaimer</a>
        </div>
        <div class="footer-column">
            <span class="footer-column-title">Socials</span>
            <a target="_blank" href="https://www.youtube.com/@JeremyGamer13">YouTube</a>
            <a target="_blank" href="https://github.com/JeremyGamer13">GitHub</a>
            <a target="_blank" href="https://discord.com/users/462098932571308033">Discord</a>
            <a target="_blank" href="https://www.roblox.com/users/92780775/profile">ROBLOX</a>
            <a href="/socials">(more...)</a>
        </div>
        <div class="footer-column">
            <span class="footer-column-title">Licensing</span>
            <!-- TODO: outlining what people can use from my work and how -->
            <a href="/caniuse">Can I Use</a>
            <a target="_blank" href="https://github.com/JeremyGamer13/jeremygamer13/blob/main/static/cc-assets/LICENSE">CC Assets</a>
            <a target="_blank" href="https://github.com/JeremyGamer13/jeremygamer13/blob/main/LICENSE">Repository LICENSE</a>
        </div>
    </div>
    <!-- TODO: 0Greatness Webring -->
    <!-- <div class="footer-row">
        <Webring
            hrefPrevious="https://steve0greatness.github.io/webring/sites/:slug:/prev.xhtml"
            hrefNext="https://steve0greatness.github.io/webring/sites/:slug:/next.xhtml"
            filter="hue-rotate(180deg) brightness(1.7)"
        >
            <a target="_blank" href="https://steve0greatness.github.io/webring">
                <img
                    src="https://steve0greatness.github.io/webring/logo2-light-500.webp"
                    draggable="false"
                    title="0Greatness Webring"
                    alt="0Greatness Webring"
                />
            </a>
        </Webring>
    </div> -->
    <p><a target="_blank" href="https://github.com/JeremyGamer13/jeremygamer13">
        See the source code for <b>jeremygamer13.github.io</b>
    </a></p>
    <p class="footer-notice">
        © 2026 JeremyGamer13 — 
        <a target="_blank" href="https://github.com/JeremyGamer13/jeremygamer13/blob/main/LICENSE">Repository LICENSE</a>;
        All <a target="_blank" href="https://github.com/JeremyGamer13/jeremygamer13/tree/main/static/cc-assets">CC (Creative Commons) assets</a>
        are under the <a target="_blank" href="https://github.com/JeremyGamer13/jeremygamer13/blob/main/static/cc-assets/LICENSE">Creative Commons CC BY-NC-SA 4.0 license</a>.
    </p>
</div>

<style>
    .footer {
        position: relative;
        width: calc(100% - (48px + 48px));
        padding: 24px 48px;
        
        background: black;
    }
    .footer::before {
        position: absolute;
        left: 0;
        top: -20px;
        width: 100%;
        height: 20px;

        content: "";
        background: transparent;
        background: linear-gradient(180deg, #00000000, black);

        pointer-events: none;
        user-select: none;
    }

    .footer-row {
        margin: 16px 0;

        display: flex;
        flex-direction: row;
        justify-content: space-evenly;
    }
    .footer-column {
        display: flex;
        flex-direction: column;
    }
    .footer-column-title {
        margin-bottom: 4px;

        font-weight: bold;
        font-size: 1.5em;
    }

    .footer-notice {
        font-size: small;
        font-style: italic;
        opacity: 0.7;
    }
</style>