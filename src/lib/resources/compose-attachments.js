// DISCLOSURE: Using this AI generated attachment composer until Svelte makes attachments easier to work with on custom components
export function composeAttachments(attachments = []) {
    return (node) => {
        const cleanups = attachments.map(attachment => {
            return attachment(node);
        });

        return () => {
            cleanups.forEach(cleanup => cleanup?.());
        };
    };
}
