<script>
    import { onMount } from "svelte";

    // Components
    import Card from "#lib/components/Card.svelte";
    import UserPill from "#lib/components/UserPill.svelte";
    import Icon from "#lib/components/Icon/Component.svelte";
</script>

<main>
    <h1>Wall of Fame</h1>

    <!-- user credits -->
    <p class="credits-delimiter">Hey, It's Me, It's Jeremy</p>
    <UserPill
        name="JeremyGamer13"
        color="#593900"
        src="/cc-assets/images/pfp.png"
        note="The best one"
    />
    <p class="credits-delimiter">The Groups (We kill each other)</p>
    <UserPill
        name="Breakdoor Studios"
        color="#422300"
        src="/cc-assets/images/breakdoorstudios.png"
        href="https://www.roblox.com/communities/4103750"
        note="Top ten anime deaths"
    />
    <UserPill
        name="Cheese Squad"
        color="#383200"
        src="/thirdparty/images/users/OS_CheeseSquad.jpg"
        href="https://www.youtube.com/@OS_CheeseSquad"
        note="Top 5 People Who Should Be KILLED"
    />
    <p class="credits-delimiter">The Coolestest People (you will never be here haha)</p>
    <UserPill
        name="X."
        color="#224f27"
        src="/assets/images/broken.svg"
        note="10,000 elo demon"
    />
    <UserPill
        name="n0_wT0"
        color="#4a4721"
        src="/thirdparty/images/users/n0_wT0.jpg"
        href="https://www.youtube.com/@n0_wT0"
        note="worlds biggest larping geek"
    />
    <UserPill
        name="luvminks"
        color="#253436"
        src="/thirdparty/images/users/luvminks.jpg"
        href="https://www.youtube.com/@luvminks"
        note="akitokisser123"
    />
    <UserPill
        name="W1nnp0p"
        color="#4b224f"
        src="/thirdparty/images/users/W1nnp0p.jpg"
        href="https://www.youtube.com/@W1nnp0p"
        note="Continnue to grow its really cool actually"
    />
    <UserPill
        name="K."
        color="#1b343b"
        src="/assets/images/broken.svg"
        note="2fort is the only map ever"
    />
    <UserPill
        name="F."
        color="#42341c"
        src="/assets/images/broken.svg"
        note="Opsec level: 0"
    />
    <p class="credits-delimiter">The list of Notable people</p>
    <UserPill
        name="Ianyourgod"
        color="#2f5663"
        src="https://github.com/Ianyourgod.png"
        href="https://ianyourgod.dev/"
        note="Noob vs Pro vs God vs Hacker"
    />
    <UserPill
        name="jwklong"
        color="#3d215e"
        src="https://github.com/jwklong.png"
        href="https://jwklong.dev/"
        note="The smartest deve ever?"
    />
    <UserPill
        name="godslayerakp"
        color="#002540"
        src="https://godslayerakp.gay/my-pfp.png"
        href="https://godslayerakp.gay/"
        note="Professional Bullshittery generator 3000"
    />
    <UserPill
        name="anonygoose"
        color="#2f4c63"
        src="https://github.com/anonygoose547.png"
        href="https://anonygoose.vercel.app/"
        note="bro.png"
    />
    <UserPill
        name="Steve0Greatness"
        color="#12423c"
        src="https://github.com/Steve0Greatness.png"
        href="https://steve0greatness.nekoweb.org"
        note="Smarter than Einstein?"
    />
    <UserPill
        name="derpygamer2142"
        color="#632f2f"
        src="https://github.com/derpygamer2142.png"
        href="https://derpygamer2142.com/"
        note="Holy goat"
    />
    <UserPill
        name="DogeisCut"
        color="#063d52"
        src="https://github.com/DogeisCut.png"
        href="https://dogeiscut.nekoweb.org/"
        note="Imagine being unc"
    />
    <UserPill
        name="the-can-of-soup"
        color="#4a2424"
        src="https://github.com/the-can-of-soup.png"
        href="https://github.com/the-can-of-soup"
        note="The no penguinslop person"
    />
    <UserPill
        name="catto.4"
        color="#40244a"
        src="/thirdparty/images/users/catto4.webp"
        href="https://penguinmod.com/profile?user=catto4"
        note="Breaks everything"
    />
    <!-- trollface -->
    {#each Array(20) as _, i}
        {#if i === 7}
            <UserPill
                name=""
                color="#000"
                src="/assets/images/black.svg"
                href="/secret"
                target="_self"
                note=""
            />
        {:else}
            <UserPill
                name="JeremyGamer13"
                color="#593900"
                src="/cc-assets/images/pfp.png"
                note="It's Me"
            />
        {/if}
    {/each}
</main>

<style>
    main {
        width: calc(100% - 10% * 2);
        padding: 72px 10%;
    }
    main > h1 {
        font-size: 3em;
        text-align: center;
    }
    li {
        margin-block: 0.75em;
    }

    .credits-delimiter {
        opacity: 0.75;
        font-style: italic;
    }
</style>
