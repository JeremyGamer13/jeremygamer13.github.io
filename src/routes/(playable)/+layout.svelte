<script>
    import { onMount } from "svelte";
    import { page } from "$app/state";
    
    import AchievementHandler from "#lib/resources/achievements/achievement-handler.js";
    
    let props = $props();
    
    // listen for achievements on some games
    const getTargetOrigin = () => {
        const isLocal = location.hostname === "localhost";
        return isLocal ? "http://localhost:5173" : "https://jeremygamer13.github.io";
    }
    const handleWindowMessage = async (e) => {
        const intendedOrigin = getTargetOrigin();
        console.log('Recieved message from', e.origin, e);

        if (!e.origin.startsWith(intendedOrigin))
            return console.warn('Message is not from set origin', intendedOrigin, e.origin);
        const eventData = e.data;
        if (!eventData.type)
            return console.warn('No data type attached to message');

        switch (eventData.type) {
            case "jg-award-achievement": {
                /** @type {AchievementTypes.AchievementId} */
                const achievementId = eventData.detail;

                // epicfood achievements:
                if (page.url.pathname === "/epicfood" && (
                    achievementId === "good_cook"
                    || achievementId === "horrible_cook"
                )) {
                    await AchievementHandler.awardAchievement(achievementId);
                }
                break;
            }
        }
    }
    onMount(() => {
        window.addEventListener("message", handleWindowMessage);
        return () => {
            window.removeEventListener("message", handleWindowMessage);
        };
    });
</script>

{@render props.children?.()}
