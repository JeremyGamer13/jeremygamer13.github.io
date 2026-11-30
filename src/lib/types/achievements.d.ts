declare namespace AchievementTypes {
    /**
     * All the achievement IDs implemented at the moment
     */
    type AchievementId = "tripped"
        | "404"
        | "bloom"
        | "legacy"
        | "code"
        | "jeremy_teaches_typing"
        | "genius"
        | "jake"
        | "super_secret_password"
        | "har_har_har_har"
        | "recall_it_all"
        | "whats_a_javascript"
        | "horrible_cook"
        | "good_cook"
        | "i_love_lua"
        | "one_step_away"
        | "just_hacked_it"
        | "im_a_teapot"
        | "meet_the_nerd"
        | "cheese_disturbance"
        | "the_prism_holder"
        | "completionist"
        | "too_shy_to_meet_her"
        | "finky_dinky"
        | "lumbys_friend"
        | "im_gonna_watch_him_sleep"
        | "found_them_all"
    /**
     * Represents an achievement.
     */
    interface Achievement {
        /** The unique identifier for this achievement. */
        id: AchievementId;
        /** The name of this achievement. */
        name: string;
        /** The icon src of this achievement. */
        src: string;
        /** The difficulty rating of this achievement (1-5) */
        rating: number;

        /** How to get this achievement, hidden when locked if descriptionLocked is set. */
        description: string;
        /** Replaces the description field when the achievement is not owned. */
        descriptionLocked: string|null;

        /** Some flavor text to go alongside the achievement, hidden when locked if noteLocked is set. */
        note: string;
        /** Replaces the note field when the achievement is not owned. */
        noteLocked: string|null;

        /** The audio src for this achievement, if unique. */
        srcAudio: string | null;
        /** The CSS style for the name of this achievement. */
        styleName: string | null;
        /** The CSS style for the icon of this achievement. */
        styleIcon: string | null;
        /** The CSS style for the icon border of this achievement. */
        styleIconBorder: string | null;
    }
    /**
     * Represents a locally saved achievement
     */
    interface AchievementSaved {
        /** The unique identifier for this achievement. */
        id: AchievementId;
        /** The date that the achievement was obtained. */
        date: number;
    }
}