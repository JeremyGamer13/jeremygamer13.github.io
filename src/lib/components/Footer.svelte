<div class="footer">
    <div class="footer-row">
        <div class="footer-column">
            <span class="footer-column-title">Informational</span>
            <a href="/credits">Credits</a>
            <!-- TODO: ToS for the epilepsy stuff and any warnings by using the site or tools on it -->
            <a href="/terms">Terms of Service</a>
            <!-- TODO: If i ever run apis on a domain, this exists -->
            <a href="/privacy">Privacy Policy</a>
            <!-- TODO: Not-affiliated with any parodied brands etc -->
            <a href="/disclaimer">General Disclaimer</a>
            <!-- TODO: what training can be done (this might need to be a txt?) -->
            <a href="/error">TDM (AI Training) Policy</a>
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
    <p>
        TODO: Webrings here, like a O ring with the upper part clipped for the ring's name, prev and next on the L & R, and jeremygamer13 at the bottom
    </p>
    <p><a target="_blank" href="https://github.com/JeremyGamer13/jeremygamer13">
        See the source code for <b>jeremygamer13.github.io</b>
    </a></p>
    <p class="footer-notice">
        © 2026 JeremyGamer13 — 
        <a target="_blank" href="https://github.com/JeremyGamer13/jeremygamer13/blob/main/LICENSE">Repository LICENSE</a>;
        All <a target="_blank" href="https://github.com/JeremyGamer13/jeremygamer13/tree/main/static/cc-assets">CC (Creative Commons) assets</a>
        are under the <a target="_blank" href="https://github.com/JeremyGamer13/jeremygamer13/blob/main/static/cc-assets/LICENSE">Creative Commons CC BY-NC 4.0 license</a>.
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