<script>
    import { page } from "$app/state";

    import Webring from "#lib/components/Webring.svelte";
    import Icon from "#lib/components/Icon/Component.svelte";

    import stateLegacy from "#lib/state/legacy.svelte.js";

    let webringsAppropriate = $state(true);
    let secretsAppropriate = $state(true);
    const rerenderElements = () => {
        webringsAppropriate = true;
        secretsAppropriate = true;
        if (
            page.url.pathname === "/terms"
            || page.url.pathname === "/privacy"
            || page.url.pathname === "/disclaimer"
        ) {
            webringsAppropriate = false;
            secretsAppropriate = false;
        }
    };
    rerenderElements();
    $effect(() => rerenderElements());
</script>

<div class="footer">
    <div class="footer-row">
        <div class="footer-column">
            <span class="footer-column-title">Socials</span>
            <a target="_blank" href="https://www.youtube.com/@JeremyGamer13">YouTube</a>
            <a target="_blank" href="https://github.com/JeremyGamer13">GitHub</a>
            <a target="_blank" href="https://discord.com/users/462098932571308033">Discord</a>
            <a target="_blank" href="https://www.roblox.com/users/92780775/profile">Roblox</a>
            <a href="/socials">(more...)</a>
        </div>
        <div class="footer-column">
            <span class="footer-column-title">Licensing</span>
            <a href="/caniuse">Can I Use</a>
            <a target="_blank" href="https://github.com/JeremyGamer13/jeremygamer13.github.io/blob/main/static/cc-assets/LICENSE">CC Assets</a>
            <a target="_blank" href="https://github.com/JeremyGamer13/jeremygamer13.github.io/blob/main/LICENSE">Repository LICENSE</a>
        </div>
        <div class="footer-column">
            <span class="footer-column-title">Informational</span>
            <a href="/credits">Credits</a>
            {#if secretsAppropriate && stateLegacy.enabled}
                <a href="/oracle">The Oracle</a>
            {/if}
            <a href="/terms">Terms of Service</a>
            <a href="/privacy">Privacy Policy</a>
            <a href="/disclaimer">General Disclaimer</a>
        </div>
    </div>
    {#if webringsAppropriate}
        <div class="footer-row-webrings">
            <Webring
                hrefPrevious="https://steve0greatness.github.io/webring/sites/jeremygamer13/prev.xhtml"
                hrefNext="https://steve0greatness.github.io/webring/sites/jeremygamer13/next.xhtml"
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
        </div>
    {/if}
    <p><a target="_blank" href="https://github.com/JeremyGamer13/jeremygamer13.github.io">
        See the source code for <b>jeremygamer13.github.io</b>
    </a></p>
    <div class="footer-notice">
        <p>
            © 2026 JeremyGamer13 — 
            <a href="/caniuse">Licensing & Usage</a>
        </p>
        {#if secretsAppropriate}
            <p>
                <a href="/prism">
                    ?
                </a>
            </p>
        {/if}
    </div>
</div>

<style>
    .footer {
        position: relative;
        width: calc(100% - (48px + 48px));
        padding: 24px 48px;
        
        flex-shrink: 0;
        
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
    :global(main[data-legacy="true"]) .footer,
    :global(main[data-legacy="true"]) .footer::before {
        background: transparent;
    }

    .footer-row,
    .footer-row-webrings {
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
    @media screen and (max-width: 730px) {
        .footer-row,
        .footer-row-webrings {
            flex-direction: column;
            gap: 0.5em;
        }
        .footer-row-webrings {
            align-items: center;
        }
    }

    .footer-notice {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;

        font-size: small;
        font-style: italic;
        opacity: 0.7;
    }
    .footer-notice p {
        margin-block-start: 0;
    }
</style>
