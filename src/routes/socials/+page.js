/** @returns {{ metadata:PageMetaTypes.Metadata }} */
export async function load({ parent }) {
    const data = await parent();
    return {
        metadata: {
            ...(data.metadata || {}),
            title: "JeremyGamer13 - Socials",
            description: "All the links to my accounts on platforms I use, like GitHub, YouTube, Discord, Roblox, etc.",
            hrefImageCard: "/cc-assets/images/background-embed.png",
        }
    };
}
