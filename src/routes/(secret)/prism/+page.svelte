<script>
    import { onMount } from "svelte";

    import EffectHandler from "#lib/resources/effects.js";
    import AchievementHandler from "#lib/resources/achievements/achievement-handler.js";

    let prismText = $state(false);
    const prismCrackEffect = () => {
        const audio = new Audio("/assets/audio/secret/prism/crack.ogg");
        audio.volume = 0.25;
        audio.currentTime = 0;
        audio.play();

        EffectHandler.smack(4);
        EffectHandler.zoomSmack(1.02);
    };
    const prismCrackClicked = async () => {
        prismText = true;
        prismCrackEffect();
        await AchievementHandler.awardAchievement("the_prism_holder");
    };

    /** @type {AudioContext} NOTE: want to fade in the music nicely as they enter the page so audio ctx time */
    let audioCtx = null;
    const audioCtxResume = () => {
        if (audioCtx.state !== "running")
            audioCtx.resume();
    };
    onMount(() => {
        audioCtx = new AudioContext();
        audioCtxResume();
        
        let isPlaying = false;
        const ready = async () => {
            if (isPlaying) return;
            if (audioCtx.state !== "running") return;
            isPlaying = true;

            // create everything
            const fetchMusicResponse = await fetch("/cc-assets/audio/secret/prism/prism.ogg");
            const fetchMusicBuffer = await fetchMusicResponse.arrayBuffer();
            audioCtx.decodeAudioData(fetchMusicBuffer, (audioBuffer) => {
                const audioGainNode = audioCtx.createGain();
                audioGainNode.gain.value = 0;
                audioGainNode.connect(audioCtx.destination);
                const audioNode = audioCtx.createBufferSource();
                audioNode.loop = true;
                audioNode.loopStart = 51.2;
                audioNode.buffer = audioBuffer;
                audioNode.connect(audioGainNode);

                // play
                audioNode.start();
                audioGainNode.gain.linearRampToValueAtTime(0.25, audioCtx.currentTime + 10);
            });
        };

        ready();
        audioCtx.addEventListener("statechange", ready);
        window.addEventListener("mousedown", audioCtxResume);
        window.addEventListener("keydown", audioCtxResume);
        return () => {
            audioCtx.removeEventListener("statechange", ready);
            window.removeEventListener("mousedown", audioCtxResume);
            window.removeEventListener("keydown", audioCtxResume);
            audioCtx.close();
        };
    });
</script>

<svelte:head>
    <title>The Prism</title>
</svelte:head>

<main>
    <div class="prism-gradient"></div>
    <button onclick={prismCrackClicked}>
        <img
            src="/assets/images/secret/prism/crack.png"
            alt="The Crack"
            title="The Crack"
            draggable="false"
        />
    </button>
    <div class="prism-darkness"></div>
    
    {#if prismText}
        <h1>The crack is too small, it cannot be opened yet.</h1>
    {/if}
</main>

<style>
    main {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;

        background: rgb(62, 63, 63);
    }
    .prism-gradient {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;

        background: linear-gradient(#00ffff00, #00ffff00, #00ffffff);
        opacity: 0.1;
        
        user-select: none;
        pointer-events: none;
    }
    .prism-darkness {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;

        background: #000;
        opacity: 0.5;

        user-select: none;
        pointer-events: none;
    }

    h1 {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;

        color: white;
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

        user-select: none;
    }
</style>
