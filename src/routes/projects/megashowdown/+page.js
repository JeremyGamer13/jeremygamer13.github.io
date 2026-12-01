/** @returns {{ metadata:PageMetaTypes.Metadata }} */
export async function load({ parent }) {
    const data = await parent();
    return {
        metadata: {
            ...(data.metadata || {}),
            title: "JeremyGamer13 - Mega Showdown",
            hrefImageCard: "/cc-assets/images/projects/thumbnails/megashowdown.png",
            description: "Mega Showdown was an animated web-series inspired by BFDI, and had marshmellow characters compete for Orlomination, an island with an actual place to live.",
        },
        card: {
            ...(data.card || {}),
            text: "Watch on YouTube",
            href: "https://www.youtube.com/playlist?list=PL3_XYf07JdZmR__Ed6h2EK0FlDQsOYVyD",
        },
    };
}
