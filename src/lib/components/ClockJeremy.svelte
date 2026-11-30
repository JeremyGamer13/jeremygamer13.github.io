<script>
    import { onMount } from "svelte";
    
    import { timeLocal, timeMountainTime } from "#lib/resources/time.js";

    let timeCurrentlyLocal = $state(timeLocal());
    let timeCurrentlyMountainTime = $state(timeMountainTime());
    const timeRefresh = () => {
        timeCurrentlyLocal = timeLocal();
        timeCurrentlyMountainTime = timeMountainTime();
    };

    onMount(() => {
        const interval = setInterval(() => timeRefresh(), 1000);
        return () => clearInterval(interval);
    });
</script>

<div class="clock-time">
    <span>It's {timeCurrentlyMountainTime} on Jeremy's clock.</span>
    <span class="clock-time-clarification">
        {#if timeCurrentlyLocal !== timeCurrentlyMountainTime}
            (your computer says your local clock is {timeCurrentlyLocal})
        {:else}
            (you have the same timezone as me!)
        {/if}
    </span>
</div>

<style>
    .clock-time {
        display: block;
        width: 100%;
        padding: 24px 0;

        display: flex;
        flex-direction: column;
        align-items: center;

        background: black;
        border-radius: 24px;
        text-align: center;
        font-size: 36px;
        font-weight: bold;
    }
    .clock-time-clarification {
        display: block;
        margin-top: 4px;

        font-weight: normal;
        font-style: italic;
        font-size: medium;
        opacity: 0.75;
    }
</style>
