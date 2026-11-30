/** @returns {{ metadata:PageMetaTypes.Metadata }} */
export async function load({ parent }) {
    const data = await parent();
    return {
        metadata: {
            ...(data.metadata || {}),
            title: "The Oracle",
            description: "The one who knows the information that you want.",
            colorTheme: "#000000",
            hrefImageFavicon: "/assets/images/black.png",
        }
    };
}
