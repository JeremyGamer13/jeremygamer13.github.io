/** @returns {{ metadata:PageMetaTypes.Metadata }} */
export async function load({ parent }) {
    const data = await parent();
    return {
        metadata: {
            ...(data.metadata || {}),
            title: "The Puzzle",
            description: "The smartest will solve it, and the others will fall",
            colorTheme: "#330000",
            hrefImageFavicon: "/assets/images/black.png",
        }
    };
}
