import { browser } from "$app/env";
import { get } from "svelte/store";

import * as base64 from 'base64-js';
import { AESCryptor } from 'aescryptor-ts';
import { v4 as uuidv4, validate as uuidValidate } from 'uuid';

import StoreSettings from "#lib/stores/settings.js";

import Queue from "#lib/resources/queue.js";
import { Achievements } from "#lib/resources/achievements/achievements.js";

// NOTE: new Uint8Array([0x6a, 0x67, 0x13, 0x13])
const signature = 'amcTEw==';

/**
 * @fileoverview P.S. You are a cheapskate if you cheat achievements,
 * Complete them legitimately or you are a loser :)
 * 
 * Encryption is NOT meant to be cybersecurity secure or whatever,
 * it's just a deterrent for fun
 */
class AchievementHandler {
    /**
     * Reads the list of user's achievements
     * @returns {Promise<AchievementTypes.AchievementSaved[]>}
     */
    static async getAchievements() {
        if (!browser) throw new Error("Achievements found in SSR");
        
        // locked so achievements cant be added in the middle of fetching them
        const action = async () => {
            await this._setupIfNotDone();
            return await this._decryptAchievements();
        };
        return await this._queue.push(action);
    }
    /**
     * Awards the user with an achievement, and any connected achievements.
     * 
     * Does nothing if the user already has it
     * @param {AchievementTypes.AchievementId} id The achievement ID
     * @param {boolean?} visual Whether or not to show the achievement display (hides connected displays also)
     * @returns {boolean} false if the user already has it 
     */
    static async awardAchievement(id, visual = true) {
        const awarded = await this._awardAchievement(id, visual);
        if (!awarded) return false;

        const achievements = await this.getAchievements();
        const achievementIds = achievements.map(achievement => achievement.id);
        if (
            achievementIds.includes("too_shy_to_meet_her")
            && achievementIds.includes("finky_dinky")
            && achievementIds.includes("lumbys_friend")
            && achievementIds.includes("im_gonna_watch_him_sleep")
        )
            await this.awardAchievement("found_them_all", visual);
        if (achievementIds.length >= Achievements.size - 1)
            await this.awardAchievement("completionist", visual);
        return true;
    }
    /**
     * Display an achievement on-screen
     * @param {AchievementTypes.AchievementId} id The achievement ID
     */
    static displayAchievement(id) {
        if (!id) throw new Error("Invalid ID");
        if (!Achievements.has(id)) throw new Error("Invalid ID");
        if (!browser) throw new Error("Achievements found in SSR");

        // dispatch the eevent with the achievement metadata
        const achievementInfo = Achievements.get(id);
        document.dispatchEvent(new CustomEvent("jg-achievements-display", { detail: achievementInfo }));
    }

    // NOTE: This is basically how to create your own keys so reading anything BELOW here is cheating if you want to crack them yourself
    /** @private @type {Queue} */
    static _queue = new Queue();
    /** @private */
    static get _currentOrigin() {
        // NOTE: server should never try to make keys but whatever
        return browser ? location.origin : "serverside";
    }
    /**
     * Awards the user with a single achievement
     * @private
     * @param {AchievementTypes.AchievementId} id The achievement ID
     * @param {boolean?} visual Whether or not to show the achievement display
     * @returns {Promise<boolean>} false if the user already has it
     */
    static async _awardAchievement(id, visual = true) {
        if (!id) throw new Error("Invalid ID");
        if (!Achievements.has(id)) throw new Error("Invalid ID");
        if (!browser) throw new Error("Achievements found in SSR");

        const action = async () => {
            await this._setupIfNotDone();

            // check that we dont have this achievement already
            // NOTE: Apparently some types of encryption can differ even if the key & id are the same so we have to decrypt achievements first
            const decryptedAchievements = await this._decryptAchievements();
            if (decryptedAchievements.find((achievement) => achievement.id === id))
                return false;

            // encrypt the achievement
            const oldAchievementSettings = get(StoreSettings);
            const achievementSaved = JSON.stringify({ id, date: Date.now() });
            const encryptedAchievement = await AESCryptor.encrypt(achievementSaved, oldAchievementSettings.achievementKey);

            // push the achievement
            const achievementSettings = get(StoreSettings);
            StoreSettings.set({
                ...achievementSettings,
                achievements: [
                    ...achievementSettings.achievements,
                    encryptedAchievement
                ],
            });

            if (visual)
                this.displayAchievement(id);
            return true;
        };

        // Lock queue so other achievements cant be added in the middle of us doing things
        return await this._queue.push(action);
    }
    /** @private NOTE: A lot of this could definitely be unnecessarily complicated but im proud of it this way so */
    static async _setup() {
        if (!browser) throw new Error("Achievements found in SSR");

        // wipe & reset achievmeent key
        const achievementKey = await this._generateAchievementKey(this._currentOrigin);
        const currentSettings = get(StoreSettings);
        StoreSettings.set({
            ...currentSettings,
            achievementsSetup: true,
            achievementKey: achievementKey,
            achievements: [],
        });
    }
    /** @private */
    static async _setupIfNotDone() {
        if (!browser) throw new Error("Achievements found in SSR");

        // setup achievements if not done already
        const nakedSettings = get(StoreSettings);
        const hasAchievementKey = nakedSettings.achievementsSetup
            && (await this._isKeyValid(nakedSettings.achievementKey, this._currentOrigin));
        if (!hasAchievementKey)
            await this._setup();
    }
    /** @private @returns {AchievementTypes.AchievementSaved[]} Assumes achievements are setup already */
    static async _decryptAchievements() {
        const achievementSettings = get(StoreSettings);
        const decryptedAchievements = [];
        for (const encryptedAchievement of achievementSettings.achievements) {
            const decryptedAchievement = await AESCryptor.decrypt(encryptedAchievement, achievementSettings.achievementKey);
            decryptedAchievements.push(JSON.parse(decryptedAchievement));
        }
        return decryptedAchievements;
    }
    /** @private @param {string} origin */
    static async _generateAchievementKey(origin) {
        // NOTE: We put the signature, a random num from 1-9, then write (random num) bytes of noise
        const noiseAmount = ((uuidv4().split("").map(char => char.charCodeAt(0)).reduce((a, b) => a + b)) % 9) + 1;
        const encodedNoiseAmount = base64.fromByteArray(new Uint8Array([noiseAmount]));
        const noise = new Uint8Array(noiseAmount);
        for (let i = 0; i < noiseAmount; i++)
            noise[i] = Math.floor(Math.random() * 256);

        // <signature><num><noise>
        const prefix = `${signature}${encodedNoiseAmount}${base64.fromByteArray(noise)}`;
        const encryptionKey = uuidv4();

        // encrypt the origin with the key
        const encryptedOrigin = await AESCryptor.encrypt(origin, encryptionKey);
        const finalKey = encodeURIComponent(`${prefix}${encryptionKey}${encryptedOrigin}`);
        return finalKey;
    }
    /** @private @param {string} key @param {string} origin */
    static async _isKeyValid(key, origin) {
        try {
            return await this._validateKey(key, origin);
        } catch {
            return false;
        }
    }
    /** @private @param {string} key @param {string} origin */
    static async _validateKey(key, origin) {
        // NOTE: reading this function is cheating if you want to crack them yourself
        // NOTE: We need to start by dealing with the prefix: <signature><num><noise>
        // decode the URI and deal with the signature
        const decodedUri = decodeURIComponent(key);
        if (!decodedUri.startsWith(signature)) throw new Error("Invalid or missing signature");
        const slicedSignature = decodedUri.slice(signature.length);
        if (!slicedSignature) throw new Error("No more data beyond signature left to read");

        // grab the noise value (4 chars)
        const encodedNoiseAmount = slicedSignature.slice(0, 4);
        const encodedNoiseAmountBuffer = base64.toByteArray(encodedNoiseAmount);
        const noiseAmount = encodedNoiseAmountBuffer[0];
        if (!noiseAmount || noiseAmount < 1 || noiseAmount > 9)
            throw new Error("Invalid noise amount");

        // skip the noise base64; we calculate how long a string of that length would be in base64
        const payloadWithNoise = slicedSignature.slice(4);
        if (!payloadWithNoise) throw new Error("No more data beyond noise amount left to read");
        const calculatedNoise = new Uint8Array(noiseAmount);
        const calculatedNoiseBase64 = base64.fromByteArray(calculatedNoise);
        const skippedPrefix = payloadWithNoise.slice(calculatedNoiseBase64.length);
        if (!skippedPrefix) throw new Error("No more data beyond noise left to read");

        // get the key and encrypted origin
        const encryptionKey = skippedPrefix.slice(0, 36);
        if (encryptionKey.length !== 36) throw new Error("Encryption key is of invalid length");
        if (!uuidValidate(encryptionKey)) throw new Error("Invalid encryption key");
        const encryptedOrigin = skippedPrefix.slice(36);
        if (!encryptedOrigin) throw new Error("No origin attached");

        // decrypt the origin
        const decryptedOrigin = await AESCryptor.decrypt(encryptedOrigin, encryptionKey);
        const decryptedOriginUrl = new URL(decryptedOrigin);
        if (decryptedOriginUrl.protocol !== "https:" && decryptedOriginUrl.protocol !== "http:")
            throw new Error("Origin URL protocol is invalid");
        if (origin !== decryptedOrigin)
            throw new Error("Origin does not match");
        return true;
    }
}

export default AchievementHandler;
