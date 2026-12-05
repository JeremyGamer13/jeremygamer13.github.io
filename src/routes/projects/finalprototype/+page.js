/** @returns {{ metadata:PageMetaTypes.Metadata }} */
export async function load({ parent }) {
    const data = await parent();
    return {
        metadata: {
            ...(data.metadata || {}),
            title: "JeremyGamer13 - Final Prototype",
            hrefImageCard: "/cc-assets/images/projects/thumbnails/finalprototype.png",
            description: "An RPG-like game with a distinctive battle system and characters.",
        }
    };
}
