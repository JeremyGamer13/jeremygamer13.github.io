<script>
    import * as cssColor from "@asamuzakjp/css-color";
    
    /**
     * @typedef {Object} Properties
     * @property {string?} href A link to redirect to when the button is clicked
     * @property {string?} target Anchor target (for href)
     * @property {string?} color CSS color for the button
     */
    /** @type {Properties} */
    const props = $props();
</script>

{#snippet card()}
    <div class="card">
        g87o
    </div>
{/snippet}
{#if props.href}
    <a href={props.href} target={props.target}>
        {@render card()}
    </a>
{:else}
    {@render card()}
{/if}

<style>
    .card {
        padding: 8px 16px;
        
        background: darkgreen;
        border-radius: 8px;
        border: 1px solid lightgreen;
    }
</style>