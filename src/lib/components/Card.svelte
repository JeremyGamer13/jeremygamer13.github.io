<script>
    import * as cssColor from "@asamuzakjp/css-color";

    import { composeAttachments } from "#lib/resources/compose-attachments.js";
    
    /**
     * @typedef {Object} Properties
     * @property {string?} href A link to redirect to when the card is clicked
     * @property {string?} target Anchor target (for href)
     * @property {string?} color CSS color for the card
     * @property {string?} style
     */
    /** @type {Properties} */
    const props = $props();
    let color = $derived(props.color || "rgb(0, 100, 0)");
    
    let borderColor = $state(`rgba(0, 195, 255, 0.35)`);
    const updated = () => {
        const resolved = cssColor.resolve(color);
        const hsl = cssColor.convert.colorToHsl(resolved, {
            alpha: false,
        });
        
        borderColor = `hsl(${hsl[0]}, ${hsl[1]}%, ${hsl[2] + 50}%)`;
    };
    updated();
    $effect(updated);
</script>

{#if props.href}
    <a
        href={props.href}
        target={props.target}
        class="card"
        data-card="true"
        style={`background-color: ${color};border-color: ${borderColor};${props.style || ""}`}
        {@attach composeAttachments(props.attachments || [])}
    >
        {@render props.children?.()}
    </a>
{:else}
    <div
        class="card"
        data-card="true"
        style={`background-color: ${color};border-color: ${borderColor};${props.style || ""}`}
        {@attach composeAttachments(props.attachments || [])}
    >
        {@render props.children?.()}
    </div>
{/if}

<style>
    .card {
        display: block;
        padding: 8px 16px;
        
        background: rgb(0, 100, 0);
        border-radius: 8px;
        border: 1px solid hsl(120, 73%, 75%);
        
        text-decoration: inherit;
        color: inherit;
    }
    a:active {
        filter: brightness(0.8);
    }
</style>
