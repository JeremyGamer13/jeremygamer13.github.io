<script>
    import AchievementHandler from "$lib/resources/achievements/achievement-handler.js";

    let nerdText = $state(false);
    const nerdClicked = async () => {
        nerdText = true;

        const audio = new Audio("/assets/audio/secret/nerd.mp3");
        audio.volume = 0.25;
        audio.currentTime = 0;
        audio.playbackRate = 2;
        audio.play();

        await AchievementHandler.awardAchievement("meet_the_nerd");
    };
</script>

<svelte:head>
    <title>the nerd</title>
</svelte:head>
<main>
    {#if nerdText}
        <h1>boy what the</h1>
    {/if}
    <button onclick={nerdClicked}>
        <img
            src="/assets/images/secret/nerd.png"
            alt="the nerd"
            title="the nerd"
            draggable="false"
        />
    </button>
</main>

<style>
    main {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        
        background: white;
    }
    h1 {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;

        color: black;
        text-align: center;
        font-size: 200%;
    }
    button {
        position: absolute;
        left: calc(50% - 200px);
        top: calc(50% - 200px);
        width: 400px;
        height: 400px;
        padding: 0;
        border: 0;
        margin: 0;

        background: transparent;

        cursor: pointer;
    }
    button img {
        width: 100%;
        height: 100%;
    }
</style>
