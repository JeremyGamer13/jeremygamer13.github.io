<script>
    import Card from "#lib/components/Card.svelte";
    import Icon from "#lib/components/Icon/Component.svelte";
    
    /**
     * @typedef {Object} Properties
     * @property {string?} title title for the game
     * @property {string?} thumbnail
     * @property {string?} color background color
     * @property {string?} style
     */
    /** @type {Properties} */
    let props = $props();
</script>

<Card color={props.color}>
    <div class="game">
        {#if props.thumbnail}
            <img
                src={props.thumbnail}
                alt={props.title || ""}
                title={props.title || ""}
            />
        {/if}
        {#if props.title}
            <h1>{props.title}</h1>
        {/if}
        {@render props.children?.()}
        <button onclick={props.onplay}>
            <Icon filled={true}>play_arrow</Icon>
        </button>
    </div>
</Card>

<style>
    .game {
        padding: 8px 0;

        display: flex;
        flex-direction: column;
        align-items: center;
    }
    img {
        height: 240px;

        border-radius: 8px;
    }
    button {
        padding: 4px 40px;

        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 0.5em;

        border: 1px solid rgba(0, 0, 0, 0.25);
        border-radius: 4px;
        background: green;
        font-weight: bold;

        cursor: pointer;
    }
    button :global(span) {
        font-size: 48px;
    }
    button:active {
        filter: brightness(0.8);
    }
</style>
