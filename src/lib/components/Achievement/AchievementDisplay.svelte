<script>
    import { onMount, tick } from "svelte";
    
    import { v4 as uuidv4 } from 'uuid';

    // Components
    import Icon from "#lib/components/Icon/Component.svelte";

    import delay from "#lib/resources/delay.js";
    import AchievementHandler from "#lib/resources/achievements/achievement-handler.js";
    
    import stateApplication from '#lib/state/app.svelte.js';
    
    import StoreSettings from "#lib/stores/settings.js";
    
    const achievementPlaySound = (srcAudio) => {
        const audio = new Audio(srcAudio || "/cc-assets/audio/achievement_get.mp3");
        audio.volume = 0.25;
        audio.currentTime = 0;
        audio.play();
    };

    const achievements = $state([]);
    const achievementElements = $state([]);
    const achievementDisplay = async (event) => {
        // NOTE: we need to use a manual reference because Svelte doesnt like us using the achievement reference over ticks
        /** @type {AchievementTypes.Achievement} */
        const achievement = event.detail;
        const reference = uuidv4();
        
        // add the achievement to the DOM
        achievements.push({ ...achievement, reference });
        achievementPlaySound(achievement.srcAudio);
        await tick();

        // find where the achieevement ended up
        const newIdx = achievements.findIndex(achievement => achievement.reference === reference);

        /** @type {HTMLDivElement} */
        const element = achievementElements[newIdx];
        if (!element) return;
        element.animate([
            { transform: "translateX(calc(100% + 16px))" },
            { transform: "translateX(0%)" },
        ], {
            duration: 800,
            easing: "ease-in-out",
            fill: "forwards",
        });

        // let the user read the achievement and hten bring it back in & delete
        await delay(8000);
        if (!element.parentNode) return;
        element.animate([
            { transform: "translateX(0%)" },
            { transform: "translateX(calc(100% + 16px))" },
        ], {
            duration: 1000,
            easing: "ease-in",
            fill: "forwards",
        });
        
        // delete
        await delay(1000);
        const achievementDefinitionIdx = achievements.findIndex(achievement => achievement.reference === reference);
        if (achievementDefinitionIdx !== -1)
            achievements.splice(achievementDefinitionIdx, 1);
    };
    onMount(() => {
        document.addEventListener("jg-achievements-display", achievementDisplay);
        return () => {
            document.removeEventListener("jg-achievements-display", achievementDisplay);
        };
    });
</script>

{#if achievements.length}
    <div class="achievement-column">
        <!-- DISCLOSURE: ai used; we need to key with achievement.reference or they randomly get left behind -->
        {#each achievements as achievement, i (achievement.reference)}
            <div class="achievement-column-achievement" style="transform: translateX(calc(100% + 16px));" bind:this={achievementElements[i]}>
                <div class="achievement-column-achievement-icon">
                    <div
                        class="achievement-column-achievement-icon-border"
                        style={achievement.styleIconBorder}
                    ></div>
                    <img
                        src={achievement.src}
                        alt={achievement.name}
                        style={achievement.styleIcon}
                        draggable="false"
                    />
                </div>
                <div class="achievement-column-achievement-details">
                    <h1>
                        <span style={achievement.styleName}>{achievement.name}</span>
                        <span>
                            {#each Array(achievement.rating) as _}
                                <Icon filled="true">star</Icon>
                            {/each}
                        </span>
                    </h1>
                    <p class="achievement-column-achievement-details-description">{achievement.description}</p>
                    <p class="achievement-column-achievement-details-note">{achievement.note}</p>
                </div>
            </div>
        {/each}
    </div>
{/if}

<!-- TODO: Legacy style achievements also -->
<style>
    .achievement-column {
        position: absolute;
        top: 0;
        right: 0;
        width: 768px;
        max-width: 100%;
        height: 100%;

        overflow: hidden;
        
        pointer-events: none;
        user-select: none;
        z-index: 999999;
    }

    .achievement-column-achievement {
        width: calc(100% - ((16px * 2) + (12px * 2)));
        margin: 16px;
        padding: 12px;

        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 8px;

        background: rgba(168, 76, 0, 0.651);
        backdrop-filter: blur(10px) brightness(0.35);
        border-radius: 24px;
        border: 4px solid #ffffff;
        font-size: 20px;
    }
    .achievement-column-achievement-icon {
        position: relative;
        width: 150px;
        height: 150px;
        
        flex-shrink: 0;
    }
    .achievement-column-achievement-icon img,
    .achievement-column-achievement-icon-border {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;

        border-radius: 100%;
    }
    .achievement-column-achievement-icon-border {
        background: transparent;
    }
    .achievement-column-achievement-details {
        width: calc(100% - (8px + 150px));
    }
    .achievement-column-achievement-details h1 {
        margin-block: 0;
        
        display: flex;
        align-items: center;
        gap: 4px;
        
        word-break: break-all;
    }
    .achievement-column-achievement-details h1 span:last-child {
        display: flex;
        align-items: center;

        opacity: 0.75;
    }
    .achievement-column-achievement-details-description {
        margin-block: 0;
        
        overflow-wrap: break-word;
    }
    .achievement-column-achievement-details-note {
        margin-block: 0;

        overflow-wrap: break-word;
        font-size: medium;
        font-style: italic;
        opacity: 0.65;
    }
</style>
