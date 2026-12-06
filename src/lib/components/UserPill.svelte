<script>
    import Card from "#lib/components/Card.svelte";
    import Icon from "#lib/components/Icon/Component.svelte";
    
    /**
     * @typedef {Object} Properties
     * @property {string?} href URL for the profile link
     * @property {string?} target For href, but uses _blank if not specified
     * @property {string} src URL for the profile picture
     * @property {string} name Name of the user
     * @property {string?} note Optional note displayed next the user's name
     * @property {string?} color Card color
     * @property {string?} style
     */
    /** @type {Properties} */
    let props = $props();
</script>

<Card style={`margin: 8px 0; border-radius: 64px;${props.style || ""}`} color={props.color} href={props.href} target={props.target || "_blank"}>
    <div class="pill-user">
        <div class="pill-user-info">
            <img
                src={props.src}
                alt={`Profile Picture of ${props.name}`}
                class="pill-user-info-pfp"
                loading="lazy"
            />
            <span>{props.name}</span>
            {#if props.href}
                <Icon>open_in_new</Icon>
            {/if}
        </div>
        {#if props.note}
            <div class="pill-user-note">{props.note}</div>
        {/if}
    </div>
</Card>

<style>
    .pill-user {
        display: flex;
        flex-direction: row;
        justify-content: space-between;
    }
    .pill-user-info {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 0.5rem;

        font-weight: bold;
        font-size: 40px;
    }
    .pill-user-info-pfp {
        width: 64px;
        height: 64px;

        object-fit: cover;
        border-radius: 100%;
    }
    .pill-user-note {
        display: flex;
        flex-direction: row;
        align-items: center;

        font-style: italic;
        font-size: 24px;
        opacity: 0.8;
    }
    @media screen and (max-width: 1000px) {
        .pill-user-info-pfp {
            width: 48px;
            height: 48px;
        }
        .pill-user-info {
            font-size: 24px;
        }
        .pill-user-note {
            font-size: 14pt;
        }
    }
    @media screen and (max-width: 800px) {
        .pill-user-info-pfp {
            width: 32px;
            height: 32px;
        }
        .pill-user-info {
            font-size: 16px;
        }
        .pill-user-note {
            font-size: 12pt;
        }
    }
</style>
