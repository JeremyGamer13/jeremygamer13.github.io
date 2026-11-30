<script>
    import AchievementHandler from "$lib/resources/achievements/achievement-handler.js";

    let guardianText = $state(false);
    const guardianClicked = async () => {
        guardianText = true;

        const audio = new Audio("/assets/audio/secret/guardians/lumby.ogg");
        audio.volume = 0.25;
        audio.currentTime = 0;
        audio.play();

        await AchievementHandler.awardAchievement("lumbys_friend");
    };
</script>

<svelte:head>
    <title>not what i meant</title>
</svelte:head>
<main>
    {#if guardianText}
        <h1>spidor</h1>
    {/if}
    <button onclick={guardianClicked}>
        <img
            src="/assets/images/secret/guardians/lumby.png"
            alt="aah a spider"
            title="aah a spider"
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
        left: calc(50% - 400px);
        top: calc(50% - 300px);
        width: 800px;
        height: 600px;
        padding: 0;
        border: 0;
        margin: 0;

        background: transparent;

        cursor: pointer;
    }
    button img {
        width: 100%;
        height: 100%;

        object-fit: contain;
    }
</style>
