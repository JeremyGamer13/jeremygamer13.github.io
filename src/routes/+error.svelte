<script>
    import { onMount } from "svelte";
    import { page } from "$app/state";
    import { beforeNavigate } from "$app/navigation";

    // Components
    import Icon from "$lib/components/Icon/Component.svelte";

    import stateApplication from "$lib/state/app.svelte";

    const errorCustomMessage = (status) => {
        switch (status) {
            case 404:
                return "∗ But nobody came.";
            default:
                return null;
        }
    };
    const errorCustomStyle = (status) => {
        switch (status) {
            case 404:
                return "font-size:small;font-family:monospace;";
            default:
                return null;
        }
    };

    stateApplication.footer = false;
    beforeNavigate(() => {
        stateApplication.footer = true;
    });
</script>

<main>
    <div class="section-center">
        <h1>{page.status}</h1>
        <p style={errorCustomStyle(page.status)}>
            {errorCustomMessage(page.status) || page.error.message}
        </p>
    </div>
    <h3>
        <a href="/">Back to Home</a>
    </h3>
</main>

<style>
    main {
        display: flex;
        flex-direction: column;
        align-items: center;
    }
    .section-center {
        padding: 16px 64px;
        margin-top: 6rem;

        background: #111;
        text-align: center;
        border: 1px solid white;
        border-radius: 8px;
    }
</style>