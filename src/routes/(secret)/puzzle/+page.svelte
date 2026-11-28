<script>
    import { onMount } from "svelte";

    // Components
    import EnterSubmit from "$lib/components/EnterSubmit.svelte.js";

    import delay from "$lib/resources/delay.js";
    import AchievementHandler from "$lib/resources/achievements/achievement-handler.js";

    /** @type {HTMLDivElement} */
    let background = $state(null);
    const backgroundFlash = (color) => {
        if (!background) return;
        background.animate([
            { "background": `${color}` },
            { "background": "#000" },
        ], {
            duration: 1000,
            easing: "linear",
            fill: "forwards",
        });
    };

    let inputCode = $state("");
    let inputCodeNumbers = $state([]);
    let inputCodeRunning = $state(false);
    let inputCodeWaiting = $state(false);
    let inputCodeCorrect = $state(false);
    const inputCodeDecorateCorrect = () => {
        backgroundFlash("#008800");

        const audio = new Audio("/cc-assets/audio/found_item.mp3");
        audio.volume = 0.25;
        audio.currentTime = 0;
        audio.playbackRate = 0.25;
        audio.play();
    };
    const inputCodeDecorateIncorrect = () => {
        backgroundFlash("#880000");

        const audio = new Audio("/cc-assets/audio/secret/code/incorrect.mp3");
        audio.volume = 0.2;
        audio.currentTime = 0.05;
        audio.playbackRate = 1;
        audio.play();
    };
    const inputCodeDecorateSwatch = () => {
        const color = Math.floor(3 + Math.random() * 6);
        const colorList = ["0", "0", "0"];
        colorList[Math.floor(Math.random() * 3)] = `${color}`;
        if (Math.random() > 0.5)
            colorList[Math.floor(Math.random() * 3)] = `${color}`;
        backgroundFlash(`#${colorList.join("")}`);

        const audio = new Audio("/cc-assets/audio/found_item.mp3");
        audio.volume = 0.25;
        audio.currentTime = 0;
        audio.playbackRate = 1.5;
        audio.play();
    };
    const inputCodeSoundType = () => {
        const audio = new Audio("/cc-assets/audio/secret/code/type.mp3");
        audio.volume = 0.25;
        audio.currentTime = 0;
        audio.playbackRate = 4;
        audio.play();
    };

    const inputCodeProblemDisplay = async () => {
        if (inputCodeRunning) return;
        if (inputCodeWaiting) return;
        if (inputCodeCorrect) return;
        inputCodeRunning = true;
        inputCodeNumbers = [];
        inputCodeDecorateSwatch();

        for (let i = 0; i < 10; i++) {
            await delay(1000);
            inputCodeNumbers.push(Math.floor(Math.random() * 256));
            inputCodeDecorateSwatch();
        }
        
        await delay(3000);
        inputCodeDecorateSwatch();
        inputCodeWaiting = true;
        inputCodeRunning = false;
    };
    
    const inputCodeSubmission = async () => {
        // TODO:  answer & achievemnet
        if (inputCodeWaiting) {
            // add both numbers to the total, and subtract the last number used
            let answer = 0;
            let answerAlmost = 0;
            for (let i = 0; i < inputCodeNumbers.length; i++) {
                const current = inputCodeNumbers[i];
                const last = i === 0 ? 0 : inputCodeNumbers[i - 1];
                answer += current;
                if (i > 1)
                    answer -= last;

                if (i === inputCodeNumbers.length - 2)
                    answerAlmost = answer;
            }

            if (inputCode === `${answer}`) {
                inputCodeDecorateCorrect();
                inputCode = "";
                inputCodeNumbers = [];
                inputCodeCorrect = true;
                inputCodeWaiting = false;
                inputCodeRunning = false;
                return await AchievementHandler.awardAchievement("just_hacked_it");
            } else if (inputCode === `${answerAlmost}`) {
                inputCodeDecorateIncorrect();
                inputCode = "";
                inputCodeNumbers = [];
                inputCodeRunning = false;
                inputCodeWaiting = false;
                return await AchievementHandler.awardAchievement("one_step_away");
            }
        }
        
        inputCodeDecorateIncorrect();
        inputCode = "";
        inputCodeNumbers = [];
        inputCodeRunning = false;
        inputCodeWaiting = false;
        return;
    };
    const inputCodeType = () => {
        inputCodeSoundType();
    };
</script>

<main bind:this={background}>
    {#if !inputCodeRunning && !inputCodeWaiting && !inputCodeCorrect}
        <button onclick={inputCodeProblemDisplay}>
            Begin
        </button>
    {:else if inputCodeRunning}
        {#if inputCodeNumbers.length}
            <p class="code-problem" style={`font-size: ${20 + inputCodeNumbers.length * 4}px;`}>
                {inputCodeNumbers[inputCodeNumbers.length - 1]}
            </p>
        {/if}
    {:else if inputCodeWaiting}
        <input
            type="text"
            placeholder="The Answer"
            oninput={inputCodeType}
            onsubmit={inputCodeSubmission}
            bind:value={inputCode}
            {@attach EnterSubmit()}
        />
        <button onclick={inputCodeSubmission}>
            Check
        </button>
    {:else if inputCodeCorrect}
        <h1>Congratulations</h1>
    {/if}
</main>

<style>
    main {
        width: 100%;
        height: 100%;

        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;

        background: #000;
    }
    input {
        padding: 8px;
        margin: 8px;

        text-align: center;
        background: black;
        border: 1px solid white;
        color: white;
    }
    button {
        padding: 8px;

        background: black;
        border: 1px solid white;

        cursor: pointer;
    }
    button:active {
        filter: brightness(0.8);
    }

    .code-problem {
        user-select: none;
        pointer-events: none;
    }
</style>
