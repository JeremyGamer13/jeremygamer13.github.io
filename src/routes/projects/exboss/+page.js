/** @returns {{ metadata:PageMetaTypes.Metadata }} */
export async function load({ parent }) {
    const data = await parent();
    return {
        metadata: {
            ...(data.metadata || {}),
            title: "JeremyGamer13 - E.X. Boss",
            hrefImageCard: "/cc-assets/images/projects/thumbnails/exboss.png",
            description: "A game of battling constant enemies and defeating bosses as the game gets harder and harder.",
        }
    };
}
