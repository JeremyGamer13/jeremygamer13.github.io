import { v4 as uuidv4 } from 'uuid';

import { requireFullReload } from '#lib/resources/navigation-reload.js';

/**
 * @fileoverview Effects to put on the page like just random whatever
 * NOTE: These effects INTENTIONALLY dont play nice with Svelte in some cases for simplicity
 */
class EffectHandler {
    // CORE STUFF
    /** Whether or not effects are setup yet */
    static initialized = false;

    /**
     * Setup effects on this page.
     * NOTE: All effect functions already perform initialization
     */
    static initialize() {
        if (this.initialized)
            return;
        console.log("EffectHandler triggered!");
        requireFullReload();
        this.reset();
        this._fillSupports();

        // target the main element cuz body itself doesnt work
        this._mainElement = document.body.querySelector("main");
        this._disposableElement = document.createElement("div");
        this._disposableElement.style.display = "none";
        this._mainElement.appendChild(this._disposableElement);

        // setup effects
        this._buildEffects();

        this.initialized = true;
        this._scheduleFrame();
    }

    /** @private Main element to target @type {HTMLDivElement} */
    static _mainElement = null;
    /** @private Element containing disposable stuff @type {HTMLDivElement} */
    static _disposableElement = null;
    /** @private */
    static _animationFrame = null;
    /** @private */
    static _lastTimestamp = 0;
    /** @private */
    static _supports = {};
    /** @private */
    static _scheduleFrame() {
        this._animationFrame = requestAnimationFrame((timestamp) => {
            if (!this.initialized) return;

            const delta = !this._lastTimestamp ? 1 : ((timestamp - this._lastTimestamp) / 1000) * 60;
            this._lastTimestamp = timestamp;
            this._update(delta);
        });
    }
    /** @private */
    static _fillSupports() {
        const isGecko = navigator.userAgent.includes('Gecko/') && !navigator.userAgent.includes('like Gecko');
        const isGoanna = navigator.userAgent.includes("Goanna/");
        const isWebKit = navigator.userAgent.includes("AppleWebKit/");

        this._supports = {};
        // NOTE: As of now, Goanna/6.7 and Firefox/158.0 dont play nicely with mixed filters & url() filters
        // NOTE: Not sure if WebKit renders bloom with extreme lag or not? (playwright's webkit on Windows does.) if it does then we should also disable it there
        this._supports.bloom = !(isGecko || isGoanna);
    }

    // EFFECTS
    static _transformed = false;

    static _bloomId = "";
    static _bloomBlurElement = null;
    static _bloomCompositeElement = null;

    static _brightness = 1;
    static _saturate = 1;
    static _contrast = 1;
    static _bloomStdDeviation = 0;
    static _bloomAdditive = 0;
    static _shake = 0;
    static _shakeSmack = 0;
    static _zoom = 1;
    static _zoomSmack = 1;

    static _pulsateBrightness = 1;
    static _pulsateSaturate = 1;
    /** @private */
    static _update(delta) {
        if (!this.initialized) return;

        // apply filters
        let transformed = false;
        const shakeValue = this._shake + this._shakeSmack;
        const shakeRandom = ((Math.random() - 0.5) * 2) * shakeValue;

        const zoomValue = this._zoom * this._zoomSmack;

        transformed = shakeRandom !== 0 || zoomValue !== 1;
        if (transformed && !this._transformed) {
            this._transformed = true;
            document.body.dataset.transformed = true;
        }

        this._bloomBlurElement.setAttribute("stdDeviation", this._bloomStdDeviation);
        this._bloomCompositeElement.setAttribute("k3", this._bloomAdditive);
        this._mainElement.style.transform = `scale(${zoomValue})`
            + " " + `translateX(${shakeRandom}px)`
            + " " + `translateY(${shakeRandom}px)`
            + " " + `rotateZ(${shakeRandom / 2}deg)`;
        this._mainElement.style.filter = `brightness(${this._brightness})`
            + " " + `saturate(${this._saturate})`
            + " " + `contrast(${this._contrast})`
            // bloom
            + " " + (!this._supports.bloom ? "" : `url(#${this._bloomId})`)
            // pulsate
            + " " + `brightness(${this._pulsateBrightness})`
            + " " + `saturate(${this._pulsateSaturate})`;
        
        // increment/decrement stuff
        this._shakeSmack *= 0.7 ** delta;
        this._zoomSmack = 1 + (this._zoomSmack - 1) * (0.7 ** delta);
        this._pulsateBrightness = 1 + (this._pulsateBrightness - 1) * (0.95 ** delta);
        this._pulsateSaturate = 1 + (this._pulsateSaturate - 1) * (0.95 ** delta);

        // NOTE: If _scheduleFrame is never reached then the loop breaks
        this._scheduleFrame();
    }
    /**
     * Create effect pieces within _disposableElement
     */
    static _buildEffects() {
        const xmlNS = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(xmlNS, "svg");

        // bloom effect
        // NOTE: i believe i got the bloom SVG from SharkPool-SP somewhere
        // https://github.com/PenguinMod/penguinmod.github.io/commit/b9d354bdd3fbaeaf90ea368fa5fe402542599204#diff-8b705ef5c8a0ce9f701cc2fecf0ee37e413e854e2f783fc164236686f674c1f9
        const bloomFilter = document.createElementNS(xmlNS, "filter");
        this._bloomId = `bloom${uuidv4()}`;
        bloomFilter.setAttribute("id", this._bloomId);
        svg.appendChild(bloomFilter);

        const bloomBlur = document.createElementNS(xmlNS, "feGaussianBlur");
        bloomBlur.setAttribute("in", "SourceGraphic");
        bloomBlur.setAttribute("stdDeviation", this._bloomStdDeviation);
        this._bloomBlurElement = bloomBlur;
        bloomFilter.appendChild(bloomBlur);

        const bloomComposite = document.createElementNS(xmlNS, "feComposite");
        bloomComposite.setAttribute("in2", "SourceGraphic");
        bloomComposite.setAttribute("operator", "arithmetic");
        bloomComposite.setAttribute("k2", "1");
        bloomComposite.setAttribute("k3", this._bloomAdditive);
        bloomComposite.setAttribute("color-interpolation-filters", "sRGB");
        this._bloomCompositeElement = bloomComposite;
        bloomFilter.appendChild(bloomComposite);

        // add them to the DOM
        this._disposableElement.appendChild(svg);
    }
    /**
     * Undoes intialization
     */
    static reset() {
        this._transformed = false;
        this._brightness = 1;
        this._saturate = 1;
        this._contrast = 1;
        this._bloomStdDeviation = 0;
        this._bloomAdditive = 0;
        this._shake = 0;
        this._shakeSmack = 0;
        this._zoom = 1;
        this._zoomSmack = 1;
        this._pulsateBrightness = 1;
        this._pulsateSaturate = 1;
        document.body.dataset.transformed = false;
        if (this._mainElement) {
            this._mainElement.style.transform = "";
            this._mainElement.style.filter = "";
        }
        if (this._disposableElement) {
            this._disposableElement.remove();
            this._disposableElement = null;
        }

        this.initialized = false;
        if (this._animationFrame) {
            this._animationFrame = null;
            cancelAnimationFrame(this._animationFrame);
        }
    }

    static get brightness() {
        return this._brightness;
    }
    static set brightness(brightness) {
        this.initialize();
        this._brightness = brightness;
    }
    static get saturate() {
        return this._saturate;
    }
    static set saturate(saturate) {
        this.initialize();
        this._saturate = saturate;
    }
    static get contrast() {
        return this._contrast;
    }
    static set contrast(contrast) {
        this.initialize();
        this._contrast = contrast;
    }
    static get shake() {
        return this._shake;
    }
    static set shake(shake) {
        this.initialize();
        this._shake = shake;
    }
    static get zoom() {
        return this._zoom;
    }
    static set zoom(zoom) {
        this.initialize();
        this._zoom = zoom;
    }

    /**
     * The strength of the bloom blur
     */
    static get bloomStdDeviation() {
        return this._bloomStdDeviation;
    }
    static set bloomStdDeviation(stdDeviation) {
        this.initialize();
        this._bloomStdDeviation = stdDeviation;
    }

    /**
     * How much the original image adds ontop of itself
     */
    static get bloomAdditive() {
        return this._bloomAdditive;
    }
    static set bloomAdditive(additive) {
        this.initialize();
        this._bloomAdditive = additive;
    }

    /**
     * Boost the colors for a small moment
     */
    static pulsate(amount = 1) {
        this.initialize();
        this._pulsateBrightness += amount;
        this._pulsateSaturate += amount;
    }
    /**
     * Shake the screen like a sudden shake that fades quickly
     */
    static smack(amount = 40) {
        this.initialize();
        this._shakeSmack += amount;
    }
    /**
     * Zoom suddenly
     */
    static zoomSmack(amount = 2) {
        this.initialize();
        this._zoomSmack *= amount;
    }
}

export default EffectHandler;
