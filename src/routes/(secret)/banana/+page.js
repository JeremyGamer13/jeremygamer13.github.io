/** @returns {{ metadata:PageMetaTypes.Metadata }} */
export async function load({ parent }) {
    const data = await parent();
    return {
        metadata: {
            ...(data.metadata || {}),
            title: "not what i meant",
            description: "hey theres a little guy here i think",
            colorTheme: "#FFD800",
            hrefImageCard: "/assets/images/secret/guardians/lumby.png",
        }
    };
}
