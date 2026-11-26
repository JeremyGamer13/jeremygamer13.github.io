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
 * @type {Map<string, AchievementTypes.Achievement>}
 */
export const Achievements = new Map([
    ["tripped", createAchievement({
        id: "tripped",
        name: "Tripped",
        rating: 1,
        description: "Knock Jeremy over.",
        note: "Well that wasn't very nice was it?",
    })],
]);
