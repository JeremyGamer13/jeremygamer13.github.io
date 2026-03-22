<script>
    let props = $props();
</script>

<div class="display-container" style={`background:${props.color};${props.styleContainer}`}>
    <h3
        class="display-header"
        style={props.styleHeader}
    >
        {props.header}
    </h3>
    <input
        class="display-slider"
        style={props.styleSlider}
        type="range"
        value={props.value}
        disabled
    />
    {@render props.children?.()}
</div>

<style>
    .display-container {
        border-radius: 8px;
        padding: 1px 16px;
        margin: 16px 0;
    }
    .display-header {
        text-align: center;
        font-weight: bold;
    }
    .display-slider {
        width: 100%;
    }
</style>