<script>
    import delay from "#lib/resources/delay.js";
    import AchievementHandler from "#lib/resources/achievements/achievement-handler.js";

    let guardianState = $state(0);
    let guardianScared = $state(false);
    const guardianClicked = async () => {
        if (guardianScared) return;
        
        guardianState = Math.min(guardianState + 1, 3);
        if (guardianState >= 3)
            guardianScared = true;

        // spook
        if (!guardianScared) return;
        console.log("spook");

        const audio = new Audio("/assets/audio/secret/guardians/plinky.mp3");
        audio.volume = 0.5;
        audio.currentTime = 0;
        audio.play();
        audio.onended = async () => {
            await AchievementHandler.awardAchievement("too_shy_to_meet_her");
        };
    };
</script>

<svelte:head>
    <title>wow!</title>
</svelte:head>
<main>
    {#if guardianState >= 1 && guardianState <= 2}
        <h1>{guardianState === 1 ? "shes so shy! maybe click on her again?" : "cmon, let her see your face!"}</h1>
    {/if}
    {#if guardianState < 3}
        <button onclick={guardianClicked}>
            <img
                src={`/assets/images/secret/guardians/plinky/${guardianState !== 2 ? "plinky" : "plinky-look"}.png`}
                alt="its her"
                title="its her"
                draggable="false"
            />
        </button>
    {:else}
        <img
            src="/assets/images/secret/guardians/plinky/plinky-jumpscare.gif"
            alt={"A".repeat(999)}
            title={"A".repeat(999)}
            class="guardian-scary"
            draggable="false"
        />
    {/if}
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

    .guardian-scary {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;

        filter: brightness(1.3);
    }
</style>
