<script>
    import { onMount } from 'svelte';

    /**
     * @typedef {Object} Properties
     * @property {string?} src The audio path to play
     */
    /** @type {Properties} */
    const props = $props();

    /**
     * @type {HTMLIFrameElement}
     */
    let iframe = null;
</script>

<iframe
    title="Webamp Audio Player"
    tabindex="-1"
    aria-disabled="true"
    frameborder="0"
    style={props.style}
    src={`/assets/html/webamp.html?t=${encodeURIComponent(props.src)}`}
    data-webamp="true"
    bind:this={iframe}
></iframe>

<style>
    iframe {
        margin: 0;
        padding: 0;
        border: 0;

        background: black;
    }
</style>
