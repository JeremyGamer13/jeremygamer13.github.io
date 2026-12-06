<script>
    import { onMount } from "svelte";

    // Components
    import Card from "#lib/components/Card.svelte";
    import UserPill from "#lib/components/UserPill.svelte";
</script>

<!-- heasders -->
{#snippet platformHeader(name, displayName)}
    <h1>
        <img
            src={`/thirdparty/images/logos/${name.toLowerCase()}.svg`}
            alt={displayName || name}
            title={displayName || name}
            style="object-fit: contain;"
            width="64"
            height="64"
        />
        <span>{displayName || name}</span>
    </h1>
{/snippet}

<!-- platforms -->
<div class="section-platform" style="background: #043812;">
    <Card color="#043812">
        {@render platformHeader("GitHub")}
        <UserPill
            name="JeremyGamer13"
            color="#043812"
            href="https://github.com/JeremyGamer13"
            src="https://github.com/JeremyGamer13.png"
        />
    </Card>
</div>
<div class="section-platform" style="background: #520010;">
    <Card color="#520010">
        {@render platformHeader("YouTube")}
        <UserPill
            name="JeremyGamer13"
            color="#520010"
            href="https://www.youtube.com/@JeremyGamer13"
            src="/cc-assets/images/users/JeremyGamer13_youtube.jpg"
            note="Development/Showcase channel"
        />
        <UserPill
            name="JeremyGamerYT"
            color="#520010"
            href="https://www.youtube.com/@JeremyGamerYT"
            src="/cc-assets/images/users/JeremyGamerYT.jpg"
            note="Gaming Channel"
        />
        <UserPill
            name="JeremyAnimates"
            color="#520010"
            href="https://www.youtube.com/@JeremyAnimates"
            src="/cc-assets/images/users/JeremyAnimates.jpg"
            note="Animation Channel"
        />
        <UserPill
            name="JeremyYTP"
            color="#520010"
            href="https://www.youtube.com/@JeremyYTP"
            src="/thirdparty/images/users/JeremyYTP.jpg"
            note="Nonsensical Videos & Edits"
        />
        <UserPill
            name="Electoknight"
            color="#520010"
            href="https://www.youtube.com/@electoknight"
            src="/thirdparty/images/users/Electoknight.jpg"
            note="Geometry Dash Channel"
        />
        <UserPill
            name="JeremyGamerLazy"
            color="#520010"
            href="https://www.youtube.com/@JeremyGamerLazy"
            src="/cc-assets/images/users/JeremyGamerLazy.jpg"
            note="Garbage Dumping Channel"
        />
    </Card>
</div>
<div class="section-platform" style="background: #202559;">
    <Card color="#202559">
        {@render platformHeader("Discord")}
        <UserPill
            name="JeremyGamer13"
            color="#202559"
            href="https://discord.com/users/462098932571308033"
            src="/cc-assets/images/pfp.png"
        />
    </Card>
</div>
<div class="section-platform" style="background: #101e52;">
    <Card color="#101e52">
        {@render platformHeader("Roblox")}
        <UserPill
            name="JeremyGamer13"
            color="#101e52"
            href="https://www.roblox.com/users/92780775/profile"
            src="/thirdparty/images/users/JeremyGamer13_roblox.webp"
        />
    </Card>
</div>
<div class="section-platform" style="background: #000000;">
    <Card color="#000000">
        {@render platformHeader("Twitter", "Twitter / X")}
        <UserPill
            name="JeremyTweets13"
            color="#000000"
            href="https://twitter.com/JeremyTweets13"
            src="/cc-assets/images/users/JeremyGamer13_twitter.jpg"
            note="Generally Inactive"
        />
    </Card>
</div>
<div class="section-platform" style="background: #052d57;">
    <Card color="#052d57">
        {@render platformHeader("Bluesky")}
        <UserPill
            name="jeremygamer13.bsky.social"
            color="#052d57"
            href="https://bsky.app/profile/jeremygamer13.bsky.social"
            src="/cc-assets/images/pfp.png"
            note="Very Inactive"
        />
    </Card>
</div>
<!-- TODO: Instagram -->
<!-- TODO: TikTok -->
<!-- TODO: Threads -->
<div class="section-platform" style="background: #4f3006;">
    <Card color="#4f3006">
        {@render platformHeader("Scratch")}
        <p>
            Do <b>not</b> discuss <b>PenguinMod</b> on my Scratch profiles.
            You could get banned or warned.
        </p>
        <UserPill
            name="JeremyGamer13"
            color="#4f3006"
            href="https://scratch.mit.edu/users/JeremyGamer13/"
            src="/cc-assets/images/pfp.png"
            note="Very Inactive"
        />
        <UserPill
            name="JGamerTesting"
            color="#4f3006"
            href="https://scratch.mit.edu/users/JGamerTesting/"
            src="/cc-assets/images/users/JGamerTesting.png"
            note="Old Experimental Account"
        />
    </Card>
</div>
<div class="section-platform" style="background: #002e3d;">
    <Card color="#002e3d">
        {@render platformHeader("PenguinMod")}
        <p><i>Internal accounts are not listed here</i></p>
        <UserPill
            name="JeremyGamer13"
            color="#002e3d"
            href="https://penguinmod.com/profile?user=JeremyGamer13"
            src="/cc-assets/images/pfp.png"
        />
    </Card>
</div>
<div class="section-platform" style="background: #523412;">
    <Card color="#523412">
        {@render platformHeader("Newgrounds")}
        <p><i>Other users' content on Newgrounds may not be appropriate for all ages</i></p>
        <UserPill
            name="JeremyGamer13"
            color="#523412"
            href="https://jeremygamer13.newgrounds.com/"
            src="/cc-assets/images/pfp.png"
            note="Very Inactive"
        />
    </Card>
</div>
<div style="text-align: center;">
    <p>
        Also see <a href="/disclaimer">the disclaimer about Account Authenticity</a>
        and others for more info.
    </p>
</div>

<style>
    .section-platform h1 {
        display: flex;
        align-items: center;
        gap: 0.5em;
    }
    .section-platform {
        width: calc(100% - 20% * 2);
        padding: 16px 20%;
    }
    @media screen and (max-width: 1500px) {
        .section-platform {
            width: calc(100% - 4% * 2);
            padding: 16px 4%;
        }
    }
</style>
