/** @returns {{ metadata:PageMetaTypes.Metadata }} */
export async function load({ parent }) {
    const data = await parent();
    return {
        metadata: {
            ...(data.metadata || {}),
            title: "The Prism",
            description: "What?",
            colorTheme: "#1C2929",
            hrefImageFavicon: "/assets/images/achievements/the_prism_holder.png",
        }
    };
}
