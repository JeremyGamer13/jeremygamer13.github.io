<script>
    import { onMount, tick } from "svelte";
    import { page } from "$app/state";
    import { goto } from "$app/navigation";

    const props = $props();
    let holderFirst = $derived(
        Object.keys(props)
            .filter((key) => key.startsWith("swap"))[0]
            .slice(4),
    );
    // svelte-ignore state_referenced_locally
    let holderSelected = $state(holderFirst);
    const holderSelect = async (holderName) => {
        holderSelected = holderName;

        if (props.slug) {
            const url = new URL(page.url);
            url.searchParams.set(props.slug, holderName);

            await goto(url, {
                replace: true,
                reset: false,
            });
        }
        if (props.onchange)
            props.onchange(holderName);
    };
    onMount(async () => {
        if (props.slug) {
            holderSelected = page.url.searchParams.get(props.slug) ?? holderFirst;
            
            // TODO: This fix sucks because it makes SSR not work on slugs and linking to tabs within tabs also doesnt work
            // DISCLOSURE: llm fix, ssr cant do the tab swap on load so for slugs we need to do this
            await tick();

            if (!location.hash) return;
            const id = decodeURIComponent(location.hash.slice(1));
            const header = document.getElementById(id);
            if (!header) return;
            header.scrollIntoView();
        }
    });
</script>

<div class="tabholder">
    <div class="tabholder-header">
        {#each Object.keys(props) as snippet}
            {#if snippet.startsWith("swap")}
                <button
                    class="tabholder-header-tab"
                    data-checked={snippet.slice(4) === holderSelected}
                    data-jg-tabholder-swapper="true"
                    onclick={() => holderSelect(snippet.slice(4))}
                >
                    {@render props[snippet]()}
                </button>
            {/if}
        {/each}
    </div>
    <div>
        {#each Object.keys(props) as snippet}
            {#if snippet.startsWith("holder") && snippet.slice(6) === holderSelected}
                {@render props[snippet]()}
            {/if}
        {/each}
    </div>
</div>

<style>
    .tabholder {
        width: 100%;
    }
    .tabholder-header {
        width: 100%;
        height: 32px;

        display: flex;
        flex-direction: row;
        justify-content: space-between;
    }
    .tabholder-header-tab {
        height: 100%;
        border: 0;
        padding: 8px 0;

        flex: 1;

        background: transparent;
        border-right: 1px solid white;
        border-bottom: 1px solid white;

        cursor: pointer;
    }
    .tabholder-header-tab:last-child {
        border-right: none;
    }
    .tabholder-header-tab:active {
        filter: brightness(0.75);
    }
    @media screen and (max-width: 800px) {
        .tabholder-header {
            height: auto;

            flex-direction: column;
        }

        .tabholder-header-tab {
            width: 100%;
            min-height: 32px;
            border-right: none;

            flex: initial;
        }
    }
</style>
