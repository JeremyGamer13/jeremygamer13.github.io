<script>
    import { onMount } from "svelte";

    let counterr = $state(0);
    onMount(() => {
        const interval = setInterval(() => {
            counterr++;
        }, 1000);
        return () => {
            clearInterval(interval);
        };
    });
</script>

<div class="gaga">
    <h1>you have been wasting your time for</h1>
    <img
        src="/thirdparty/images/secret/spinning-skull-skull.gif"
        alt="spinning skull"
        title="spinning skull"
        draggable="false"
    />
    <h1>{counterr} seconds</h1>
</div>

<style>
    .gaga {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;

        color: white;
        font-family: initial;

        user-select: none;
        pointer-events: none;
    }
</style>
