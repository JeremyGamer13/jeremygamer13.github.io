/** @returns {{ metadata:PageMetaTypes.Metadata }} */
export async function load({ parent }) {
    const data = await parent();
    return {
        metadata: {
            ...(data.metadata || {}),
            title: "JeremyGamer13 - About Me",
            description: "Learn about JeremyGamer13 and what my favorite color is (its orange) and also like some other cool stuff too like mm idk if i like sleeeping and ohh ohh if i like video games and umm whta games i like yea",
            hrefImageCard: "/cc-assets/images/background-embed.png",
        }
    };
}
