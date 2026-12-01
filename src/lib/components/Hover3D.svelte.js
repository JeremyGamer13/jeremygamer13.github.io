import { isMobile } from '#lib/resources/is-mobile.js';

// NOTE: this is adjusted from poopoo-api & https://armandocanals.com/posts/CSS-transform-rotating-a-3D-object-perspective-based-on-mouse-position.html
// DISCLOSURE: bugfixes are assisted because the effect just breaks too much otherwise
const calculateTransform = (targetElement, mouseX, mouseY, strength, scale) => {
    let bounds = targetElement.getBoundingClientRect();
    const x = ((mouseX - bounds.left) / bounds.width) * 2 - 1;
    const y = ((mouseY - bounds.top) / bounds.height) * 2 - 1;
    const rotateX = Math.max(-15, Math.min(15, -y * strength * 100));
    const rotateY = Math.max(-15, Math.min(15, x * strength * 100));

    return "perspective(200px) rotateX(" + rotateX + "deg) rotateY(" + rotateY + "deg) scale(" + scale + ")";
};

/**
 * Creates a 3D tilt effect attachment that responds to mouse movement.
 * @returns {import('svelte/attachments').Attachment}
 */
function hover3d(strength = 0.01, scale = 1.2) {
    return (node) => {
        if (isMobile()) return;

        let animationFrame;
        const mouseMove = (event) => {
            if (animationFrame) cancelAnimationFrame(animationFrame);
            animationFrame = window.requestAnimationFrame(() => {
                node.style.transition = "none";
                node.style.transform = calculateTransform(node, event.clientX, event.clientY, strength, scale);
            });
        };
        const mouseEnter = () => {
            node.style.transition = "transform 0.25s ease-out";
        };
        const mouseLeave = () => {
            if (animationFrame) cancelAnimationFrame(animationFrame);
            node.style.transition = "transform 0.125s ease-in-out";
            node.style.transform = "";
        };
        node.addEventListener("mouseenter", mouseEnter);
        node.addEventListener("mousemove", mouseMove);
        node.addEventListener("mouseleave", mouseLeave);

        return () => {
            if (animationFrame) cancelAnimationFrame(animationFrame);
            node.style.transform = "";
            node.style.transition = "";
            node.removeEventListener("mouseenter", mouseEnter);
            node.removeEventListener("mousemove", mouseMove);
            node.removeEventListener("mouseleave", mouseLeave);
        };
    };
}

export default hover3d;