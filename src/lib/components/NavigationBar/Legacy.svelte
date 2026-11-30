<script>
    import { onMount } from 'svelte';

    import stateApplication from '#lib/state/app.svelte.js';
    
    let props = $props();
</script>

<div class="navbar">
    <a class="navbar-logo" href="/">
        JeremyGamer13
    </a>
    <a class="navbar-achievements" href="/achievements">
        Achievements
    </a>
</div>

<style>
    .navbar {
        position: fixed;
        left: 0;
        top: 0;
        width: 100%;
        height: 64px;

        background: rgb(29, 29, 29);

        z-index: 999999;
    }

    .navbar-logo {
        position: absolute;
        left: -1.2%;
        top: 11%;

        font-weight: 800;
        font-size: 200%;
        text-decoration: none;
        transform: scaleX(0.75);
        animation: infinite navbar-logo 1s;

        transition-duration: 0.25s;
    }
    .navbar-logo:hover {
        left: 0.2%;

        transform: scale(1, 1.25);

        transition-duration: 0.25s;
    }
    .navbar-logo:active {
        left: -1%;

        transform: scale(0.85, 1.1);

        transition-duration: 0.25s;
    }
    @keyframes navbar-logo {
        0%   { color: orange;           }
        50%  { color: rgb(255, 217, 0); }
        100% { color: orange;           }
    }
    
    .navbar-achievements {
        position: absolute;
        right: 0.1%;
        top: 28%;

        color: white;
        font-size: 150%;
        text-decoration: none;
        transform: scaleX(0.75);

        transition-duration: 0.25s;
    }
    .navbar-achievements:hover {
        right: 0.2%;

        transform: scale(1, 1.25);

        transition-duration: 0.25s;
    }
    .navbar-achievements:active {
        right: 0.1%;

        transform: scale(0.8, 1.1);

        transition-duration: 0.25s;
    }
</style>
