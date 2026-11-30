/** @returns {{ metadata:PageMetaTypes.Metadata }} */
export async function load({ parent }) {
    const data = await parent();
    return {
        metadata: {
            ...(data.metadata || {}),
            title: "JeremyGamer13 - Achievements",
            description: "Earn achievements for checking out random secrets on my website. These can be found by opening secret pages, entering codes, typing and other things.",
            hrefImageCard: "/cc-assets/images/background-embed.png",
        }
    };
}
