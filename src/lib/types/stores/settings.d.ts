declare interface StoreSettingsInterface {
    /** Whether or not the user is logged in */
    loggedIn: boolean,
    /** The logged-in user's token */
    token: string,

    /** Whether or not achievements are setup */
    achievementsSetup: boolean,
    /** The key used for encrypting achievements */
    achievementKey: "",
    /** The list of encrypted achievements obtained */
    achievements: [string],
};
