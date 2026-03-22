<script>
    // Components
    import Icon from "$lib/Icon/Component.svelte";
    
    let props = $props();
</script>

{#snippet button(href)}
    <button tabindex={href ? "-1" : "0"} {...props}>
        <div class="button-highlight"></div>
        {@render props.children?.()}
    </button>
{/snippet}
{#if props.href}
    <a href={props.href} target={props.target}>
        {@render button(props.href)}
    </a>
{:else}
    {@render button(props.href)}
{/if}

<style>
    button {
        position: relative;
        min-width: 48px;
        height: 100%;
        border: 0;

        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
        
        background: transparent;

        cursor: pointer;
    }
    
    .button-highlight {
        position: absolute;
        width: 100%;
        height: 100%;

        background: transparent;
        border-radius: 2024px;

        transition-duration: 0.125s;
        transition-property: background;
        pointer-events: none;
        user-select: none;
        z-index: -1;
    }
    button:hover .button-highlight {
        background: rgba(255, 255, 255, 0.165);
    }
</style>