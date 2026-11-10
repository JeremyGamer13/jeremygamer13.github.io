<script>
    import { onMount } from "svelte";
    
    import { timeLocal, timeMountainTime } from "$lib/resources/time";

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
    <span>It is {timeCurrentlyMountainTime} in Jeremy's time.</span>
    <span class="clock-time-clarification">
        (your computer is saying that your local time is {timeCurrentlyLocal})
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