<script>
    import { onMount } from "svelte";
    
    // Components
    import Lottie from "#lib/components/Lottie.svelte";
    import Icon from "#lib/components/Icon/Component.svelte";

    import EffectHandler from "#lib/resources/effects.js";
    import AchievementHandler from "#lib/resources/achievements/achievement-handler.js";

    const getNumberNotIn = (upToExcluding, list = []) => {
        let result = null;
        while (result === null || list.includes(result)) {
            const idx = Math.floor(Math.random() * upToExcluding);
            result = idx;
        }
        return result;
    };

    /** @type {string} */
    let oracleText = $state("");
    /** @type {import("lottie-web").AnimationItem} */
    let oracleLottie = null;
    let oracleLottieWaitForSmack = false;

    let oracleCurrentTree = [];
    let oracleCurrentTreeIdx = 0;
    let oracleCurrentTreeHasBeenRandomOnce = false;
    let oracleCurrentTreeHasBeenGuardians = [];
    const oracleTreeRandom = [
        [
            "What?",
            "What are you here for?",
            "Do you need something?",
            "Quit clicking on me!",
        ],
        [
            "Oh come on",
            "I don't have much left to say",
            "You just sit here and click",
            "and click",
            "and click",
            "and click",
            "just like that!",
        ],
        [
            "Waiting for something new huh?",
            "Why?",
            "What if I don't have anything new.",
            "You know.",
        ],
    ];
    const oracleTreeGuardians = [
        [
            "Hmm.",
            "Maybe I'll tell you something.",
            "<i>The guardians.</i>",
            "<i>They hide around here, taking care of this place.</i>",
            "<i>But you can meet them yourself, actually.</i>",
            "<i>Most of them don't show themselves around.</i>",
            "<i>But if you play with the paths, the URLs...</i>",
            "<i>...</i>",
            "<i>Well,</i>",
            "<i>You'd need to know their name first.</i>",
            "That's all I can tell you.",
            "Now stop it!",
        ],
        [
            "Okay, okay.",
            "Something helpful I guess.",
            "Or is it?",
            "Don't know.",
            "<i>The pink one.</i>",
            "<i>The pink guardian.</i>",
            "<i>She's not very open to meeting people.</i>",
            "<i>Not in like a,</i>",
            "<i>rude sense but...</i>",
            "<i>She's shy.</i>",
            "<i>Too Shy.</i>",
            "<i>That might help you.</i>",
            "Good luck.",
        ],
        [
            "Hah.",
            "Uhh.",
            "I guess I could tell you something.",
            "Something the orb told me.",
            "<i>The blue one.</i>",
            "<i>The blue guardian.</i>",
            "<i>His name is Skrimby.</i>",
            "<i>But that's not going to help you.</i>",
            "<i>You need to know something else.</i>",
            "<i>Around the pages,</i>",
            "<i>the pages have hints.</i>",
            "<i>When your mouse is questioning,</i>",
            "<i>you should question too.</i>",
            "I hope you find it.",
        ],
    ];
    const oracleClicked = async () => {
        if (!oracleLottie) return;
        
        // continue our dialogue tree or find a new one;
        oracleCurrentTreeIdx += 1;
        if (!oracleCurrentTree[oracleCurrentTreeIdx]) {
            if (oracleCurrentTreeHasBeenRandomOnce && oracleCurrentTreeHasBeenGuardians.length !== oracleTreeGuardians.length && Math.random() > 0.8) {
                const idx = getNumberNotIn(oracleTreeGuardians.length, oracleCurrentTreeHasBeenGuardians);
                oracleCurrentTree = oracleTreeGuardians[idx];
                oracleCurrentTreeHasBeenGuardians.push(idx);
            } else {
                oracleCurrentTree = oracleTreeRandom[Math.floor(Math.random() * oracleTreeRandom.length)];
                oracleCurrentTreeHasBeenRandomOnce = true;
            }

            oracleCurrentTreeIdx = 0;
        }

        oracleText = oracleCurrentTree[oracleCurrentTreeIdx];
        EffectHandler.pulsate();
        EffectHandler.zoomSmack(1.025);
        
        const audio = new Audio("/assets/audio/secret/oracle/slide.ogg");
        audio.volume = 0.25;
        audio.currentTime = 0;
        audio.playbackRate = 2;
        audio.play();

        oracleLottieWaitForSmack = true;
        oracleLottie.goToAndPlay(96, true);
    };

    /** @param {import("lottie-web").AnimationItem} animation */
    const oracleAnimate = (animation) => {
        oracleLottie = animation;

        animation.loop = false;
        animation.goToAndPlay(0, true);
        animation.addEventListener('enterFrame', () => {
            // NOTE: Animate says frame 96 has the end of the loop but lottie-web uses floats & starts at 0
            if (animation.currentFrame >= 95 && !oracleLottieWaitForSmack)
                animation.goToAndPlay(0, true);
        });
        animation.addEventListener("complete", () => {
            oracleLottieWaitForSmack = false;
            animation.goToAndPlay(0, true);
        });
    };
</script>

<svelte:head>
    <title>The Oracle</title>
</svelte:head>
<main>
    {#if oracleText}
        <h1>{@html oracleText}</h1>
    {/if}
    <button
        onclick={oracleClicked}
    >
        <Lottie
            src="/cc-assets/images/lottie/oracle.json"
            animationRef={oracleAnimate}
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
        
        background: black;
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
</style>
