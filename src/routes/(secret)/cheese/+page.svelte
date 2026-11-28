<script>
    import AchievementHandler from "$lib/resources/achievements/achievement-handler.js";

    let cheeseText = $state(false);
    const cheeseClicked = async () => {
        cheeseText = true;
        await AchievementHandler.awardAchievement("cheese_disturbance");
    };
    const cheeseClickDown = () => {
        const audio = new Audio("/assets/audio/secret/cheese_down.ogg");
        audio.volume = 0.25;
        audio.currentTime = 0;
        audio.play();
    };
    const cheeseClickUp = () => {
        const audio = new Audio("/assets/audio/secret/cheese_up.ogg");
        audio.volume = 0.25;
        audio.currentTime = 0;
        audio.play();
    };
</script>

<svelte:head>
    <title>cheese</title>
</svelte:head>
<main>
    {#if cheeseText}
        <h1>Don't disturb him!</h1>
    {/if}
    <button
        onclick={cheeseClicked}
        onmousedown={cheeseClickDown}
        onmouseup={cheeseClickUp}
    >
        <img
            src="/thirdparty/images/secret/cheese.gif"
            alt="cheese"
            title="cheese"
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

        object-fit: contain;
        transform: scale(1);

        transition-duration: 0.5s;
        transition-property: transform;
        transition-timing-function: cubic-bezier(0.175, 0.885, 0.32, 1.275);
    }
    button:active img {
        transform: scaleX(1.35) scaleY(0.65);
        
        transition-duration: 0.125s;
    }
</style>
