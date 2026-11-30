/** @returns {{ metadata:PageMetaTypes.Metadata }} */
export async function load({ parent }) {
    const data = await parent();
    return {
        metadata: {
            ...(data.metadata || {}),
            title: "epic food simulator",
            description: "was a rushed school project BUT now its a COMPLETE little minigame",
            colorTheme: "#01a751",
            hrefImageCard: "/assets/images/projects/thumbnails/epicfood.png",
        }
    };
}
