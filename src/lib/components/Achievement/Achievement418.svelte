<script>
    import { page } from "$app/state";
    import { onMount } from "svelte";

    /**
     * @fileoverview To make sure errors in achievements dont Explode the page,
     * the im_a_teapot achievement is separated into this component & conditionally rendered (at least it should be)
     */
    /** cant add typing to this because jsdoc killer */
    let AchievementHandler = null;

    const claimAchievement = async () => {
        if (!AchievementHandler) return;
        await AchievementHandler.awardAchievement("im_a_teapot");
    };
    onMount(async () => {
        // import
        AchievementHandler = (await import("#lib/resources/achievements/achievement-handler.js")).default;
    });
</script>

{#if page.status === 418}
    <button onclick={claimAchievement}>
        <img
            src="/assets/images/secret/teapot.gif"
            alt="Teapot"
            title="cool teapot"
        />
    </button>
{/if}

<style>
    button {
        display: block;
        aspect-ratio: 4 / 3;
        border: 0;
        margin: 0;
        padding: 0;

        background: transparent;

        cursor: pointer;
    }
    button img {
        width: 100%;
        height: 100%;

        aspect-ratio: 4 / 3;
    }
</style>
