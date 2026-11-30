<script>
    import { page } from "$app/state";
    import { onMount } from "svelte";

    /**
     * @fileoverview To make sure errors in achievements dont Explode the page,
     * the 404 achievement is separated into this component & conditionally rendered (at least it should be)
     */
    /** cant add typing to this because jsdoc killer */
    let AchievementHandler = null;

    let shouldBeAchievable = $state(false);
    const claimAchievement = async () => {
        if (!AchievementHandler) return;
        shouldBeAchievable = false;

        await AchievementHandler.awardAchievement("404");
    };
    onMount(async () => {
        // import
        AchievementHandler = (await import("#lib/resources/achievements/achievement-handler.js")).default;

        // check if we can claim
        const achievements = await AchievementHandler.getAchievements();
        shouldBeAchievable = !achievements.find((achievement) => achievement.id === "404");
    });
</script>

{#if page.status === 404 && shouldBeAchievable}
    <button onclick={claimAchievement}>
        Click for an achievement 👀
    </button>
{/if}

<style>
    button {
        display: block;
        border: 0;
        margin-top: 48px;

        background: transparent;
        font-style: italic;
        opacity: 0;
        animation-name: pulse;
        animation-duration: 5s;
        animation-timing-function: ease;
        animation-iteration-count: infinite;

        cursor: pointer;
    }
    button:active {
        filter: brightness(0.5);
    }
    @keyframes pulse {
        0% { opacity: 0; }
        50% { opacity: 0.5; }
        100% { opacity: 0; }
    }
</style>
