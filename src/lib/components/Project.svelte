<script>
    import Card from "#lib/components/Card.svelte";
    import Hover3D from "#lib/components/Hover3D.svelte.js";
    import Icon from "#lib/components/Icon/Component.svelte";
    
    /**
     * @typedef {Object} Properties
     * @property {string} title title for the project
     * @property {string} thumbnail
     * @property {string?} icon icon next to the title
     * @property {string?} color background color
     * @property {string?} href url
     * @property {string?} target for href, use _blank for non jeremygamer13 urls
     * @property {boolean?} tilt false to disable tilt
     * @property {string?} style
     */
    /** @type {Properties} */
    let props = $props();
</script>

<Card
    color={props.color}
    href={props.href}
    target={props.target}
    attachments={props.tilt !== false ? [Hover3D(0.01, 1.025)] : []}
>
    <img
        src={props.thumbnail}
        alt={props.title}
        title={props.title}
        loading="lazy"
        class="project-thumbnail"
    />

    <h1 class="project-title">
        {#if props.icon}
            <img
                src={props.icon}
                alt={props.title}
                loading="lazy"
            />
        {/if}
        {props.title}

        {#if props.target === "_blank"}
            <Icon>open_in_new</Icon>
        {/if}
    </h1>

    <div class="project-description">
        {@render props.children?.()}
    </div>
</Card>

<style>
    .project-title {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.5em;
    }
    .project-title img {
        height: 1.5em;
        aspect-ratio: 1 / 1;
    }
    .project-description {
        text-align: center;
    }

    .project-thumbnail {
        width: 100%;
        aspect-ratio: 16 / 9;
        margin-top: 8px;

        border-radius: 8px;
        object-fit: cover;
    }
</style>
