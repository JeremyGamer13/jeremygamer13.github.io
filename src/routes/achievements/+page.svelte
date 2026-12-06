<script>
    import { onMount } from "svelte";

    // Components
    import Card from "#lib/components/Card.svelte";
    import Lottie from "#lib/components/Lottie.svelte";
    import Icon from "#lib/components/Icon/Component.svelte";
    
    import Locale from "#lib/resources/locale.js";
    import { Achievements } from "#lib/resources/achievements/achievements.js";
    import AchievementHandler from "#lib/resources/achievements/achievement-handler.js";

    /** @type {AchievementTypes.Achievement} */
    let achievement = $state({
        id: "_",
        name: "Achievements",
        src: "/cc-assets/images/achievements/none.png",
        description: "These can be found by opening secret pages, entering codes, typing and other things.",
        note: "Achievements are saved locally! They can (and most likely will) reset after a couple days.",
    });
    let achievementSelected = $state(false);
    let achievementListLoaded = $state(false);
    /** @type {AchievementTypes.Achievement[]} */
    let achievementListContent = $state([]);
    /** @type {string[]} */
    let achievementListUnlocked = $state([]);
    /** @type {Record<AchievementTypes.AchievementId, AchievementTypes.AchievementSaved>} */
    let achievementListUnlockedInfo = $state({});
    const achievementSelect = (achievementId) => {
        const achievementData = Achievements.get(achievementId);
        achievement = achievementData;
        achievementSelected = true;

        // if not unlocked, show the locked info
        if (!achievementListUnlocked.includes(achievementId)) {
            if (achievementData.descriptionLocked)
                achievement.description = achievementData.descriptionLocked;
            if (achievementData.noteLocked)
                achievement.note = achievementData.noteLocked;
        }
    };
    onMount(async () => {
        const achievementsUnlocked = await AchievementHandler.getAchievements();
        const achievementIdsUnlocked = achievementsUnlocked.map(achievement => achievement.id);
        achievementListUnlocked = achievementIdsUnlocked;
        achievementListUnlockedInfo = {};
        for (const achievement of achievementsUnlocked)
            achievementListUnlockedInfo[achievement.id] = achievement;

        const achievements = Array.from(Achievements.values());
        achievementListContent = achievements.sort((a, b) => (a.rating - b.rating) || a.name.localeCompare(b.name));
        achievementListLoaded = true;
    });
</script>

<div class="section-background">
    <img
        class="section-background-image"
        src="/cc-assets/images/background-achievements.png"
        alt="Background"
        loading="lazy"
    />
</div>
<main>
    <Card color="#111">
        <div class="section-achievements">
            <div class="section-achievements-row">
                <div class="section-achievements-row-icon">
                    <div
                        class="section-achievements-row-icon-border"
                        style={achievement.styleIconBorder}
                    ></div>
                    <img
                        src={achievement.src}
                        alt={achievement.name}
                        title={achievement.name}
                        style={achievement.styleIcon}
                    />
                </div>
                <div class="section-achievements-row-details">
                    <h1>
                        <span style={achievement.styleName}>{achievement.name}</span>
                        <span>
                            {#if achievementSelected}
                                {#each Array(achievement.rating) as _}
                                    <Icon filled="true">star</Icon>
                                {/each}
                            {/if}
                        </span>
                    </h1>
                    <p class="section-achievements-row-details-description">{achievement.description}</p>
                    <p class="section-achievements-row-details-note" data-selected={achievementSelected}>
                        {#if !achievementSelected}
                            <Icon>sync_problem</Icon>
                        {/if}
                        {achievement.note}
                    </p>
                    {#if achievementSelected}
                        <p
                            class="section-achievements-row-details-unlocked"
                            data-unlocked={achievementListUnlocked.includes(achievement.id)}
                        >
                            {#if achievementListUnlocked.includes(achievement.id)}
                                You own this achievement as of {Locale.timestampToDateWithTime(achievementListUnlockedInfo[achievement.id].date)}.
                            {:else}
                                You do not own this achievement.
                            {/if}
                        </p>
                    {/if}
                </div>
            </div>
            <div class="section-achievements-list">
                {#if !achievementListLoaded}
                    <Lottie
                        src="/assets/images/lottie/jeremy-run.json"
                        style="height:128px;margin:8px;"
                        autoplay
                        speed={4}
                    />
                {:else}
                    {#each achievementListContent as achievement}
                        <button
                            onclick={() => achievementSelect(achievement.id)}
                            data-unlocked={achievementListUnlocked.includes(achievement.id)}
                        >
                            <img
                                src={achievement.src}
                                alt={achievement.name}
                                draggable="false"
                            />
                        </button>
                    {/each}
                {/if}
            </div>
        </div>
    </Card>
</main>

<style>
    .section-background {
        position: fixed;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        
        z-index: -10;
        pointer-events: none;
        user-select: none;
    }
    .section-background-image {
        width: 100%;
        height: 100%;

        object-fit: cover;
        object-position: right;
        filter: brightness(0.5);
    }

    main {
        width: calc(100% - 15% * 2);
        height: calc(80% - 72px * 2);
        padding: 72px 15%;

        display: flex;
        flex-direction: column;
        justify-content: flex-start;
    }
    main h1 {
        display: flex;
        align-items: center;
        gap: 0.5em;
    }
    @media screen and (max-width: 1200px) {
        main {
            width: calc(100% - 4% * 2);
            padding-left: 4%;
            padding-right: 4%;
        }
    }
    
    .section-achievements-row {
        width: calc(100% - ((16px * 2) + (12px * 2)));
        margin: 16px;
        padding: 12px;

        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 24px;

        font-size: 24px;
    }
    .section-achievements-row-icon {
        position: relative;
        width: 150px;
        height: 150px;
        
        flex-shrink: 0;
    }
    .section-achievements-row-icon img,
    .section-achievements-row-icon-border {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;

        border-radius: 100%;
    }
    .section-achievements-row-icon-border {
        background: transparent;
    }
    .section-achievements-row-details {
        width: calc(100% - (8px + 150px));
    }
    .section-achievements-row-details h1 {
        margin-block: 0;
        
        display: flex;
        align-items: center;
        gap: 4px;
        
        word-break: break-all;
    }
    .section-achievements-row-details h1 span:last-child {
        display: flex;
        align-items: center;

        opacity: 0.75;
    }
    .section-achievements-row-details-description {
        margin-block: 4px;
        
        overflow-wrap: break-word;
    }
    .section-achievements-row-details-note {
        margin-block: 6px;

        overflow-wrap: break-word;
        font-size: medium;
        font-style: italic;
        opacity: 0.65;
    }
    .section-achievements-row-details-note[data-selected="false"] {
        display: flex;
        align-items: center;
        gap: 0.25em;

        color: gold;
        font-weight: bold;
        font-style: normal;
        opacity: 1;
    }
    .section-achievements-row-details-unlocked {
        margin-block: 6px;

        font-size: medium;
        font-weight: bold;
    }
    .section-achievements-row-details-unlocked[data-unlocked="false"] {
        color: #fcc;
    }
    .section-achievements-row-details-unlocked[data-unlocked="true"] {
        color: rgb(185, 255, 183);
        font-weight: normal;
        opacity: 0.65;
    }
    @media screen and (max-width: 1000px) {
        .section-achievements-row {
            padding: 0;

            flex-direction: column;
        }
        .section-achievements-row-details {
            width: calc(100%);
        }
    }
    @media screen and (max-width: 800px) {
        .section-achievements-row {
            font-size: 12pt;
        }
    }

    .section-achievements-list {
        width: 100%;
        
        display: flex;
        flex-direction: row;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
        
        background: rgba(0, 0, 0, 0.5);
    }
    .section-achievements-list button {
        width: 128px;
        height: 128px;
        border: 0;
        margin: 8px;
        padding: 0;

        background: transparent;

        cursor: pointer;
    }
    .section-achievements-list button[data-unlocked="false"] {
        opacity: 0.5;
    }
    .section-achievements-list button img {
        width: 100%;
        height: 100%;
        
        border-radius: 100%;
        transform: scale(1);

        transition-property: transform;
        transition-duration: 0.25s;
        transition-timing-function: cubic-bezier(0.175, 0.885, 0.32, 1.275);
    }
    .section-achievements-list button:hover img {
        transform: scale(1.1);
    }
    .section-achievements-list button:active img {
        filter: brightness(0.75);
        transform: scale(0.8);
    }
    @media screen and (max-width: 800px) {
        .section-achievements-list button {
            width: 96px;
            height: 96px;
            margin: 4px;
        }
    }
</style>
