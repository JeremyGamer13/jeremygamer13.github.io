export const prerender = true;

/** @returns {{ metadata:PageMetaTypes.Metadata }} */
export async function load({ parent, url }) {
    const data = await parent();

    // NOTE: projects should ALWAYS share the same name as their assets & be at /projects/x
    const project = url.pathname
        .split("/")
        .filter(notTrailing => !!notTrailing)
        .at(-1);
    return {
        metadata: {
            ...(data.metadata || {}),
            hrefDiscordComponent: `/assets/discord-component/projects-${project}.json`
        }
    };
}
