/**
 * Fills unfinished data with defaults for achievements
 * @param {AchievementTypes.Achievement} achievement Unfinished data
 * @returns {AchievementTypes.Achievement}
 */
const createAchievement = (achievement) => {
    if (!achievement.id)
        throw new Error("Achievement must define id");
    // NOTE: achievement must be stringifiable
    JSON.stringify(achievement);
    return {
        id: achievement.id,
        name: achievement.id,
        src: "/assets/images/broken.svg",
        rating: 1,

        description: "Description",
        note: "Someone forgot to write here...",

        ...achievement,
    };
};

/**
 * @type {Map<AchievementTypes.AchievementId, AchievementTypes.Achievement>}
 */
export const Achievements = new Map([
    ["tripped", createAchievement({
        id: "tripped",
        name: "Tripped",
        rating: 1,
        description: "Knock Jeremy over.",
        note: "Well that wasn't very nice was it?",
    })],
    ["404", createAchievement({
        id: "404",
        name: "404: NOT FOUND",
        rating: 1,
        description: "Visit any path that doesn't exist.",
        descriptionLocked: "Go somewhere you shouldn't.",
        note: "How did you get here anyways?",
    })],
]);
