<script>
    import Icon from "#lib/components/Icon/Component.svelte";
    
    /**
     * @typedef {Object} Properties
     * @property {string} hrefPrevious href for previous button
     * @property {string} hrefNext href for next button
     * @property {string?} filter The filter to apply to all colorable elements.
     * @property {string?} style
     */
    /** @type {Properties} */
    let props = $props();
</script>

<div class="webring" style={`--filter: ${props.filter};${props.style || ""}`}>
    <img
        src="/assets/images/webring.svg"
        alt="Webring"
        class="webring-background"
        draggable="false"
    />
    <a href={props.hrefPrevious} class="webring-previous">
        <Icon style="font-size: 48px">keyboard_double_arrow_left</Icon>
    </a>
    <a href={props.hrefNext} class="webring-next">
        <Icon style="font-size: 48px">keyboard_double_arrow_right</Icon>
    </a>
    <div class="webring-container">
        {@render props.children?.()}
    </div>
</div>

<style>
    .webring {
        position: relative;
        width: 360px;
        height: 120px;
    }
    .webring-background {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;

        filter: var(--filter);
        object-fit: fill;

        user-select: none;
    }

    .webring-previous,
    .webring-next {
        position: absolute;
        top: calc(50% - (56px / 2));
        width: 56px;
        height: 56px;
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        line-height: 1;

        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;

        border: 2px outset red;
        border-radius: 100%;
        background: red;
        color: black;
        text-decoration: none;
        filter: var(--filter);

        cursor: pointer;
    }
    .webring-previous:active,
    .webring-next:active {
        border-style: inset;
        filter: var(--filter) brightness(0.9);
    }
    .webring-previous:active > :global(*),
    .webring-next:active > :global(*) {
        transform: translateY(2px);
    }
    .webring-previous {
        left: 0;
    }
    .webring-next {
        right: 0;
    }

    .webring-container {
        position: absolute;
        left: calc(10% + 56px);
        width: calc(100% - (10% + 56px) * 2);
        height: 100%;
    }
    .webring-container > :global(img),
    .webring-container > :global(a),
    .webring-container > :global(a > img) {
        width: 100%;
        height: 100%;
        object-fit: contain;
    }
</style>
