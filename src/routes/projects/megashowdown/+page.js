/** @returns {{ metadata:PageMetaTypes.Metadata }} */
export async function load({ parent }) {
    const data = await parent();
    return {
        metadata: {
            ...(data.metadata || {}),
            title: "JeremyGamer13 - Mega Showdown",
            hrefImageCard: "/cc-assets/images/projects/thumbnails/megashowdown.png",
            description: "Mega Showdown was an animated web-series inspired by BFDI, and had marshmellow characters compete for Orlomination, an island with an actual place to live.",
        }
    };
}
