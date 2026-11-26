import { browser } from '$app/environment';
import { writable } from 'svelte/store';

import tryCatch from '$lib/resources/try-catch';

/**
 * @type {StoreSettingsInterface}
 */
export const defaultSettings = {
    loggedIn: false,
    token: "",

    achievementsSetup: false,
    achievementKey: "",
    achievements: [],
};

// NOTE: uses localStorage
const StoreSettings = writable(defaultSettings);
if (browser) {
    const stringStored = localStorage.getItem('jg:settings');
    const saved = tryCatch(() => JSON.parse(stringStored));
    if (saved) {
        // NOTE: Make sure we fallback to defaults if the stored data is missing some keys
        StoreSettings.set({
            ...defaultSettings,
            ...(saved ?? {}),
        });

        // NOTE: We use document events incase we have a reason to listen to these updates outside of Svelte
        document.dispatchEvent(new CustomEvent("jg-store-settings-updated"));
    }
    StoreSettings.subscribe((value) => {
        localStorage.setItem('jg:settings', JSON.stringify(value));
        document.dispatchEvent(new CustomEvent("jg-store-settings-updated"));
    });
}

export default StoreSettings;
