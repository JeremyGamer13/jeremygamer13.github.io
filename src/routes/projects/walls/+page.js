/** @returns {{ metadata:PageMetaTypes.Metadata }} */
export async function load({ parent }) {
    const data = await parent();
    return {
        metadata: {
            ...(data.metadata || {}),
            title: "JeremyGamer13 - WALLS",
            hrefImageCard: "/cc-assets/images/projects/thumbnails/walls.png",
            description: "A Roblox game where you travel through a facility filled with characters created for horror experiences that try to attack you.",
        },
        card: {
            ...(data.card || {}),
            text: "Play on Roblox",
            href: "https://www.roblox.com/games/11219669059",
        },
    };
}
