// NOTE: this is adjusted from poopoo-api
const calculateTransform = (targetElement, mouseX, mouseY, strength, scale) => {
    let bounds = targetElement.getBoundingClientRect();
    let rotateX = -(mouseY - bounds.y - (bounds.height / 2)) * strength;
    let rotateY = (mouseX - bounds.x - (bounds.width / 2)) * strength;

    return "perspective(200px) rotateX(" + rotateX + "deg) rotateY(" + rotateY + "deg) scale(" + scale + ")";
};

/**
 * Creates a 3D tilt effect attachment that responds to mouse movement.
 * @returns {import('svelte/attachments').Attachment}
 */
function hover3d(strength = 0.01, scale = 1.2) {
    return (node) => {
        const mouseMove = (event) => {
            window.requestAnimationFrame(() => {
                node.style.transform = calculateTransform(node, event.clientX, event.clientY, strength, scale);
            });
        };
        const mouseLeave = () => {
            node.style.transform = "";
        };
        node.addEventListener("mousemove", mouseMove);
        node.addEventListener("mouseleave", mouseLeave);

        return () => {
            node.style.transform = "";
            node.removeEventListener("mousemove", mouseMove);
            node.removeEventListener("mouseleave", mouseLeave);
        };
    };
}

export default hover3d;