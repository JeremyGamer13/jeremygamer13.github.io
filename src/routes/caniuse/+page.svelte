<script>
    import { onMount } from "svelte";

    // Components
    import Card from "#lib/components/Card.svelte";
</script>

<div class="section-allowed">
    <h1>Can I do, use, create, remix...</h1>
    <Card color="rgb(0, 80, 0)">
        <h1>
            <img
                src="/assets/images/icons/check.svg"
                alt="✓"
                title="Allowed"
                height="64"
            />
            <span>Allowed</span>
        </h1>
        <ul>
            <li>
                You can use the <i>code</i> for this website under the terms of the
                <a target="_blank" href="https://github.com/JeremyGamer13/jeremygamer13.github.io/blob/main/LICENSE">Repository LICENSE</a>.
            </li>
            <!-- TODO: Need to clarify asset licensing under /static/assets because its pretty unclear rn (most of them are MIT or just public domain or "i dont care" licensed) -->
            <li>
                You can use the <i>drawn assets, music, and other media</i> from this website
                (all of my <a target="_blank" href="https://github.com/JeremyGamer13/jeremygamer13.github.io/tree/main/static/cc-assets">CC (Creative Commons) assets</a>)
                under the terms of the
                <a target="_blank" href="https://github.com/JeremyGamer13/jeremygamer13.github.io/blob/main/static/cc-assets/LICENSE">Creative Commons CC BY-NC-SA 4.0 license</a>.
            </li>
            <li>
                You can create <i>reaction videos, translations/localizations, video edits, and other creative remixes</i> of any of my
                <a href="/socials">YouTube content</a>
                on YouTube or elsewhere as long as you properly mention the relevant channel handles, usernames, and video link(s) in the video description.
                <ul>
                    <li>I have no problem with monetization, though I can't prevent you from being claimed for something <i>I did</i> in something you used.</li>
                    <li>Reaction videos and video edits should add meaningful content on your end, or I will deem it as a reupload.</li>
                    <li>Feel free to <a href="/socials">share your content with me</a>.</li>
                </ul>
            </li>
            <li>
                You can use the
                <a target="_blank" href="https://www.youtube.com/playlist?list=PLR9CWHHL7rp3VliT358TzWYgZOOILno5t">WALLS OST</a>
                in <i>your own videos, clips, songs, remixes, and other creative content</i> as long as you leave
                <a target="_blank" href="https://creativecommons.org/licenses/by-nc-sa/4.0/">proper credit</a>
                to me and
                <a target="_blank" href="https://www.roblox.com/communities/4103750">Breakdoor Studios</a>
                as a whole.
                <ul>
                    <li>YouTube Content ID claims can be inconsistent and you shouldn't assume any claim from using my work is caused by something <i>you</i> did.</li>
                </ul>
            </li>
            <li>
                You can use the <i>3D assets, animations, textures, and sounds</i> (that I created) within the
                <a target="_blank" href="https://www.roblox.com/games/11219669059">WALLS</a>
                Build Kit(s) <i>(distributed upon request)</i>
                in your own projects as long as you leave
                <a target="_blank" href="https://creativecommons.org/licenses/by-nc-sa/4.0/">proper credit</a>
                to me and
                <a target="_blank" href="https://www.roblox.com/communities/4103750">Breakdoor Studios</a>
                as a whole.
            </li>
            <li>
                You can always
                <a href="/socials">contact me online</a>
                for your use case and I'll be willing to give you permission to use or get something if it's reasonable.
            </li>
        </ul>
        <p>
            If this list seems inconsistent with something I've stated before, please
            <a href="/socials">let me know</a>
            ASAP.
        </p>
    </Card>
</div>
<div class="section-disallowed">
    <Card color="rgb(80, 0, 0)">
        <h1>
            <img
                src="/assets/images/icons/cross.svg"
                alt="X"
                title="Disallowed"
                height="64"
            />
            <span>Disallowed</span>
        </h1>
        <ul>
            <li>
                You <b>cannot</b> use anything I didn't explicitly allow for commercial usage without asking me first.
                <ul>
                    <li>Commercial usage may be allowed upon request. Just ask first.</li>
                </ul>
            </li>
            <li>
                You <b>cannot</b> use ripped scripts/assets I created for my games in your own projects.
                <ul>
                    <li>
                        This only applies to projects released with those assets under
                        <a target="_blank" href="https://en.wikipedia.org/wiki/All_rights_reserved">All Rights Reserved</a>.
                    </li>
                    <li>
                        Any
                        <a target="_blank" href="https://www.roblox.com/games/11219669059">WALLS</a>
                        assets I <i>did not explicitly release</i> for free use or
                        <a target="_blank" href="https://en.wikipedia.org/wiki/Attribution_(copyright)">usage with attribution</a>
                        are under All Rights Reserved, even if you can extract them in public versions of the game.
                    </li>
                </ul>
            </li>
            <li>
                You <b>cannot</b> use <i>scripts</i> within the
                <a target="_blank" href="https://www.roblox.com/games/11219669059">WALLS</a>
                Build Kit(s) <i>(distributed upon request)</i>
                in your own projects.
            </li>
            <li>
                You <b>cannot</b> directly reupload my
                <a href="/socials">YouTube content</a>
                on other YouTube channels if it is <i>still publicly visible on my channel</i>.
            </li>
        </ul>
        <p>
            If this list seems inconsistent with something I've stated before, please
            <a href="/socials">let me know</a>
            ASAP.
        </p>
    </Card>
</div>
<div style="text-align: center;">
    <h1>
        This is a general outline and doesn't exhaustively cover every case.
    </h1>
    <p>
        These permissions only cover content I own or am authorized to share under my own terms.
        Some content may have separate licensing or usage requirements, and some of my own work contains
        assets I don't have the rights to share under my own terms.
    </p>
    <p>
        I reserve the right to modify or revoke permissions granted directly through this page at any time.
        Changes will not retroactively affect permissions already granted under applicable irrevocable licenses.
    </p>
    <p>
        You can always
        <a href="/socials">contact me online</a>
        for your use case and I'll be willing to give you permission to use or get something if it's reasonable.
    </p>
</div>

<style>
    li {
        margin-block: 0.75em;
    }

    .section-allowed h1,
    .section-disallowed h1 {
        display: flex;
        align-items: center;
        gap: 0.5em;
    }
    .section-allowed,
    .section-disallowed {
        width: calc(100% - 10% * 2);
        padding: 72px 10%;
    }
    .section-allowed {
        background: rgb(0, 31, 0);
    }
    .section-disallowed {
        background: rgb(31, 0, 0);
    }
    @media screen and (max-width: 500px) {
        .section-allowed,
        .section-disallowed {
            width: calc(100% - 4% * 2);
            padding: 32px 4%;
        }
    }
</style>
