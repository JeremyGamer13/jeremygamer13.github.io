<script>
    import { page } from "$app/state";

    // Components
    import Card from "#lib/components/Card.svelte";
    import Icon from "#lib/components/Icon/Component.svelte";

    let props = $props();
    const pageMetadata = $derived({ ...(page?.data?.metadata || {}) });
    const pageCard = $derived({ ...(page?.data?.card || {}) });
    const project = $derived(page.url.pathname
        .split("/")
        .filter(notTrailing => !!notTrailing)
        .at(-1));
    $effect(() => console.log(pageCard));
</script>


<div class="section-background">
    <img
        class="section-background-image"
        src={pageMetadata.hrefImageCard}
        alt="Background"
        loading="lazy"
    />
</div>
<main>
    <div class="section-container">
        <Card color="#222">
            <div class="section-container-card">
                <img
                    class="section-container-card-image"
                    src={pageMetadata.hrefImageCard}
                    alt="Card"
                    loading="lazy"
                />
                {#if pageCard && pageCard.href}
                    <a href={pageCard.href} target="_blank">
                        {pageCard.text}
                        <Icon>open_in_new</Icon>
                    </a>
                {/if}
            </div>
        </Card>
        <Card color="#222">
            {@render props.children?.()}
        </Card>
    </div>
</main>

<style>
    .section-background {
        position: fixed;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        
        z-index: -10;
        pointer-events: none;
        user-select: none;
    }
    .section-background-image {
        width: 100%;
        height: 100%;

        filter: blur(24px);
        object-fit: cover;
    }

    .section-container {
        padding: 32px 72px;
    }
    .section-container-card {
        width: 256px;

        display: flex;
        flex-direction: column;
        align-items: center;
    }
    .section-container-card a {
        width: calc(100% - 16px * 2);
        padding: 8px 16px;

        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
        gap: 0.5em;

        color: inherit;
        font-weight: bold;
        text-decoration: inherit;
        border: 1px solid white;
        border-radius: 8px;
    }
    .section-container-card a:active {
        filter: brightness(0.75);
    }
    .section-container-card a :global(span) {
        font-size: inherit;
    }
    .section-container-card-image {
        width: 100%;
        margin: 8px 0;

        border-radius: 4px;
    }
    .section-container :global([data-card="true"]:first-child) {
        position: fixed;
    }
    .section-container :global([data-card="true"]:last-child) {
        margin-left: calc(256px + 16px + (16px + 1px) * 2);
    }
</style>
