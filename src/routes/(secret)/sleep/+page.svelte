<script>
    import AchievementHandler from "$lib/resources/achievements/achievement-handler.js";

    let guardianText = $state(false);
    const guardianClicked = async () => {
        guardianText = true;
        await AchievementHandler.awardAchievement("im_gonna_watch_him_sleep");
    };
</script>

<svelte:head>
    <title>sleepy sleepy</title>
</svelte:head>
<main>
    {#if guardianText}
        <h1>you're being weird here</h1>
    {/if}
    <button onclick={guardianClicked}>
        <img
            src="/assets/images/secret/guardians/skrimby.png"
            alt="who is that"
            title="who is that"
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
