<script>
    import { onMount } from "svelte";
    import { goto } from '$app/navigation';

    // Components
    import EnterSubmit from "#lib/components/EnterSubmit.svelte.js";

    import delay from "#lib/resources/delay.js";
    import AchievementHandler from "#lib/resources/achievements/achievement-handler.js";

    // achievement for visiting the page triggers when clicking on the input box
    let achievementVisitedTriggered = $state(false);
    const achievementVisited = async () => {
        if (achievementVisitedTriggered)
            return;
        achievementVisitedTriggered = true;
        await AchievementHandler.awardAchievement("code");
    };

    // input box secrets
    let inputCode = $state("");
    let inputJake = $state(false);
    const inputCodeSoundCorrect = () => {
        const audio = new Audio("/cc-assets/audio/found_item.mp3");
        audio.volume = 0.25;
        audio.currentTime = 0;
        audio.playbackRate = 0.5;
        audio.play();
    };
    const inputCodeSoundIncorrect = () => {
        const audio = new Audio("/cc-assets/audio/secret/code/incorrect.mp3");
        audio.volume = 0.2;
        audio.currentTime = 0.05;
        audio.playbackRate = 1;
        audio.play();
    };
    const inputCodeSoundType = () => {
        const audio = new Audio("/cc-assets/audio/secret/code/type.mp3");
        audio.volume = 0.25;
        audio.currentTime = 0;
        audio.playbackRate = 4;
        audio.play();
    };

    const inputCodeCorrectAndReset = () => {
        inputCodeSoundCorrect();
        inputCode = "";
    };
    const inputCodeSubmission = async () => {
        const normalizedCode = inputCode.toLowerCase().trim().replace(/\s/g, "");
        const programmingCode = normalizedCode.replace(/;/g, "");
        if (inputCode === "C O D E ?") {
            inputCodeCorrectAndReset();
            return await AchievementHandler.awardAchievement("genius");
        }
        if (normalizedCode === "banana") {
            inputCodeCorrectAndReset();
            return await AchievementHandler.awardAchievement("jeremy_teaches_typing");
        }
        if (normalizedCode.match(/(0|)12345678(9|0|)/)) {
            inputCodeCorrectAndReset();
            return await AchievementHandler.awardAchievement("super_secret_password");
        }
        if (normalizedCode.startsWith("3.14159265358") || normalizedCode.startsWith("3.14159265359")) {
            inputCodeCorrectAndReset();
            return await AchievementHandler.awardAchievement("recall_it_all");
        }
        if (normalizedCode === "11141987") {
            inputCodeCorrectAndReset();
            return await AchievementHandler.awardAchievement("har_har_har_har");
        }
        if (
            // yandere dev competitor
            programmingCode === "((x,y)=>{return(x+y)*2})" ||
            programmingCode === "(function(x,y){return(x+y)*2})" ||
            programmingCode === "(x,y)=>(x+y)*2" ||
            programmingCode === "(x,y)=>{return(x+y)*2}" ||
            programmingCode === "(x,y)=>{return2*(x+y)}" ||
            programmingCode === "(x,y)=>{return2*x+2*y}" ||
            programmingCode === "(x,y)=>2*(x+y)" ||
            programmingCode === "(x,y)=>2*x+2*y" ||
            programmingCode === "function(x,y){return(x+y)*2}" ||
            programmingCode === "function(x,y){return2*(x+y)}" ||
            programmingCode === "function(x,y){return2*x+2*y}" ||
            programmingCode === "return((function(x,y){return(x+y)*2}))" ||
            programmingCode === "return((x,y)=>(x+y)*2)" ||
            programmingCode === "return((x,y)=>{return(x+y)*2})" ||
            programmingCode === "return((x,y)=>2*(x+y))" ||
            programmingCode === "return(function(x,y){return(x+y)*2})" ||
            programmingCode === "return(x,y)=>(x+y)*2" ||
            programmingCode === "return(x,y)=>{return(x+y)*2}" ||
            programmingCode === "return(x,y)=>2*(x+y)" ||
            programmingCode === "return(x,y)=>2*x+2*y" ||
            programmingCode === "returnfunction(x,y){return(x+y)*2}" ||
            programmingCode === "returnfunction(x,y){return2*(x+y)}"
        ) {
            inputCodeCorrectAndReset();
            return await AchievementHandler.awardAchievement("whats_a_javascript");
        }
        if (
            programmingCode === "returnfunction(x,y)returnx+y,x*yend" ||
            programmingCode === "returnfunction(x,y)return(x+y),x*yend" ||
            programmingCode === "returnfunction(x,y)returnx+y,(x*y)end" ||
            programmingCode === "returnfunction(x,y)return(x+y),(x*y)end" ||
            programmingCode === "return(function(x,y)returnx+y,x*yend)" ||
            programmingCode === "return(function(x,y)return(x+y),x*yend)" ||
            programmingCode === "return(function(x,y)returnx+y,(x*y)end)" ||
            programmingCode === "return(function(x,y)return(x+y),(x*y)end)"
        ) {
            inputCodeCorrectAndReset();
            return await AchievementHandler.awardAchievement("i_love_lua");
        }
        if (normalizedCode === "ijustwannahearthesound")
            return inputCodeSoundCorrect();
        if (normalizedCode === "jake" && !inputJake) {
            inputJake = true;

            const audio = new Audio("/cc-assets/audio/secret/code/boo_did_i_scare_you.mp3");
            audio.currentTime = 0;
            audio.play();
            audio.onended = async () => {
                await delay(1000);
                await AchievementHandler.awardAchievement("jake");
            };
        }
        if (normalizedCode === "tooshy") {
            inputCodeCorrectAndReset();
            return await goto('/too shy');
        }
        
        return inputCodeSoundIncorrect();
    };

    const inputCodeType = () => {
        const normalizedCode = inputCode.toLowerCase().trim().replace(/\s/g, "");
        if (normalizedCode.startsWith("gaste"))
            return location.reload();

        inputCodeSoundType();
    };
</script>

{#if inputJake}
    <img src="/assets/images/secret/code/jake.png" alt="Jake" title="Jake" />
{:else}
    <input
        type="text"
        placeholder="C O D E ?"
        onclick={achievementVisited}
        oninput={inputCodeType}
        onsubmit={inputCodeSubmission}
        bind:value={inputCode}
        {@attach EnterSubmit()}
    />
    <button onclick={inputCodeSubmission}>
        Submit
    </button>
{/if}

<style>
    input {
        margin: 8px;
    }
    button {
        color: black;
    }
</style>
