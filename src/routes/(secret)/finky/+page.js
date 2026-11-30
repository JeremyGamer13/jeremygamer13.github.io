/** @returns {{ metadata:PageMetaTypes.Metadata }} */
export async function load({ parent }) {
    const data = await parent();
    return {
        metadata: {
            ...(data.metadata || {}),
            title: "hmmm",
            description: "Is that a finky",
            colorTheme: "#00FF21",
            hrefImageCard: "/assets/images/secret/guardians/finky.png",
        }
    };
}
